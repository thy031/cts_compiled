#!/usr/bin/env python3
"""
Generate timed TTS audio, concatenated narration track, and exact slide timings
from latency_skew_script.txt (with [M:SS.ss] timestamps) or WebVTT (.vtt).

Dependencies:
  pip install edge-tts
  ffmpeg / ffprobe installed on PATH
"""

import asyncio
import json
import math
import os
import re
import subprocess
from pathlib import Path
import edge_tts

SCRIPT_PATH = Path("latency_skew_script.txt")  # Falls back to latency_skew.en.vtt / transcript.md
OUT_DIR = Path("out")
AUDIO_DIR = OUT_DIR / "lines_audio"
VOICE = os.getenv("TTS_VOICE", "en-US-AvaMultilingualNeural")
RATE = "+4%"
PITCH = "+2Hz"
TAIL_PAD_SECONDS = 0.6
FPS = 30

# Map each timed line's start timestamp (seconds) to the lesson's visual slides
SLIDE_DEFS = [
    (1, "Latency and skew", 0.00),
    (2, "The 12x8 chip grid", 11.50),
    (3, "Manhattan distance", 25.50),
    (4, "Latency", 39.50),
    (5, "All sink latencies", 61.50),
    (6, "Global clock skew", 81.50),
    (7, "Shrinking skew (hub move)", 101.50),
    (8, "Pitfalls", 123.50),
    (9, "Your turn & H-tree", 139.00),
]

EMBEDDED_SCRIPT = """[0:00.80]  Welcome! Today's question: does the clock reach every flip-flop at the same time?
[0:05.73]  Think of a relay race. Every runner starts together, but each one runs a different distance.
[0:11.50]  Here is our chip: a grid 12 wide and 8 tall. The yellow pentagon is the clock source, CLK, at 6, 4.
[0:18.30]  The six blue dots A to F are sinks, the flip-flops that need the clock. Each wire step costs 1 unit of delay.
[0:25.50]  Wires run along the grid, so we measure with Manhattan distance, not a straight line.
[0:31.30]  From CLK to A: 5 across plus 3 up equals 8. The straight-line shortcut of about 5.8 is a trap.
[0:39.50]  Latency is the time the clock needs to reach one sink. Add up every wire length on the way.
[0:45.30]  Watch: drag a wire from CLK to the hub. That is 3. Then drag from the hub to A. That is 5.
[0:51.80]  So the latency of A is 3 plus 5 equals 8. Now you try the same drag!
[1:01.50]  Do the same for every sink: C is 6, B is 5, D is 3, E is 2, and F is 1.
[1:07.30]  Look at the bars: the longer the path, the later the clock arrives.
[1:13.80]  Drag each latency number onto its sink. Your turn!
[1:21.50]  Skew is the gap between the last and the first arrival: skew equals max latency minus min latency.
[1:27.80]  The tallest bar is A with 8. The shortest is F with 1. So skew is 8 minus 1 equals 7.
[1:34.80]  Our target is a skew of 2 or less. Drag the flags to find max and min yourself!
[1:41.50]  How do we shrink skew? Move a hub. Slide the hub down from 3,4 to 3,3.
[1:48.30]  Now A and C are both exactly 8 wires away. Their clocks arrive together.
[1:55.80]  Try dragging the hub yourself and watch the two bars.
[2:03.50]  Three pitfalls to remember.
[2:07.80]  One: don't use straight-line distance. Use Manhattan.
[2:11.80]  Two: never compare sinks without a tree.
[2:15.20]  Three: buffers add delay too, so count them.
[2:19.00]  Great work! You can now walk a tree, add up latency, and find skew.
[2:25.30]  Up next: grow a classic H-tree to balance every sink.
"""


def parse_timestamp(ts: str) -> float:
    """Convert 'M:SS.ss' or 'HH:MM:SS.sss' into seconds."""
    parts = ts.strip().split(":")
    if len(parts) == 2:
        return int(parts[0]) * 60 + float(parts[1])
    if len(parts) == 3:
        return int(parts[0]) * 3600 + int(parts[1]) * 60 + float(parts[2])
    raise ValueError(f"Unsupported timestamp format: {ts}")


def clean_speech_text(raw: str) -> str:
    text = re.sub(r"<!--.*?-->", " ", raw, flags=re.DOTALL)
    text = re.sub(r"!\[[^\]]*\]\([^)]+\)", " ", text)
    text = text.replace("≈", " is approximately ")
    text = text.replace("≤", " is less than or equal to ")
    text = text.replace("→", " to ")
    text = text.replace("·", ", ")
    text = text.replace("_", " ")
    text = text.replace("`", "")
    text = text.replace("**", "")
    return re.sub(r"\s+", " ", text).strip()


def parse_timed_lines(path: Path) -> list[dict]:
    """Parse [M:SS.ss] lines from script.txt, a .vtt file, or the built-in script."""
    content = None
    if path.exists():
        content = path.read_text(encoding="utf-8")
    else:
        for alt in (Path("latency_skew.en.vtt"), Path("captions.vtt"), Path("transcript.md"), Path("transcript.txt")):
            if alt.exists():
                content = alt.read_text(encoding="utf-8")
                break
    if content is None:
        content = EMBEDDED_SCRIPT

    lines = []

    # Format 1: [0:00.80] Welcome! ...
    bracket_matches = re.findall(r"^\[(\d+:\d+(?:\.\d+)?)\]\s*(.+)$", content, flags=re.MULTILINE)
    if bracket_matches:
        for idx, (ts, raw_text) in enumerate(bracket_matches, start=1):
            text = clean_speech_text(raw_text)
            if text:
                lines.append({"index": idx, "start": round(parse_timestamp(ts), 3), "text": text})
        return lines

    # Format 2: WebVTT cues (00:00:00.800 --> 00:00:05.730)
    vtt_blocks = re.split(r"\n\s*\n", content.strip())
    idx = 0
    for block in vtt_blocks:
        m = re.search(r"(\d+:\d+:\d+(?:\.\d+)?)\s*-->\s*(\d+:\d+:\d+(?:\.\d+)?)\s*\n(.+)", block, flags=re.DOTALL)
        if m:
            idx += 1
            text = clean_speech_text(m.group(3))
            if text:
                lines.append({
                    "index": idx,
                    "start": round(parse_timestamp(m.group(1)), 3),
                    "vtt_end": round(parse_timestamp(m.group(2)), 3),
                    "text": text,
                })
    return lines


def get_duration(media_path: Path) -> float:
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(media_path),
    ]
    return float(subprocess.check_output(cmd, text=True).strip())


async def synth_line(text: str, mp3_path: Path) -> None:
    communicate = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
    await communicate.save(str(mp3_path))


def build_slide_timings(lines: list[dict], total_duration: float) -> list[dict]:
    """Group timed script lines into visual slides using exact script start times."""
    slides = []
    for i, (slide_num, title, start_t) in enumerate(SLIDE_DEFS):
        end_t = SLIDE_DEFS[i + 1][2] if i + 1 < len(SLIDE_DEFS) else total_duration
        slide_lines = [
            ln for ln in lines
            if (ln["start"] >= start_t - 0.05) and (i + 1 == len(SLIDE_DEFS) or ln["start"] < end_t - 0.05)
        ]
        speech_end = max((ln["end"] for ln in slide_lines), default=end_t)
        slides.append({
            "slide": slide_num,
            "title": title,
            "text": " ".join(ln["text"] for ln in slide_lines),
            "start": round(start_t, 3),
            "speech_end": round(min(speech_end, end_t), 3),
            "end": round(end_t, 3),
            "duration": round(end_t - start_t, 3),
        })
    return slides


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    lines = parse_timed_lines(SCRIPT_PATH)
    if not lines:
        raise RuntimeError("No timed lines found.")

    # Synthesize each line and fit cleanly before the next line's start timestamp
    for i, item in enumerate(lines):
        idx = item["index"]
        raw_mp3 = AUDIO_DIR / f"line_{idx:02d}_raw.mp3"
        fit_wav = AUDIO_DIR / f"line_{idx:02d}.wav"

        await synth_line(item["text"], raw_mp3)
        raw_dur = get_duration(raw_mp3)

        next_start = lines[i + 1]["start"] if i + 1 < len(lines) else None
        max_slot = (next_start - item["start"] - 0.08) if next_start is not None else None

        # Only apply subtle speedup if TTS runs longer than the gap to the next timestamp
        if max_slot and max_slot > 0.4 and raw_dur > max_slot:
            tempo = min(raw_dur / max_slot, 1.35)
            af = f"aresample=24000,atempo={tempo:.4f}"
        else:
            af = "aresample=24000"

        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", str(raw_mp3), "-af", af, "-ac", "1", str(fit_wav)],
            check=True,
        )
        actual_dur = get_duration(fit_wav)
        item["wav"] = fit_wav
        item["end"] = round(item["start"] + actual_dur, 3)

    total_duration = round(lines[-1]["end"] + TAIL_PAD_SECONDS, 3)

    # Place every line at its exact millisecond offset and mix into out/narration.wav
    narration_wav = OUT_DIR / "narration.wav"
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for item in lines:
        cmd.extend(["-i", str(item["wav"])])

    filter_parts = []
    mix_labels = []
    for i, item in enumerate(lines):
        delay_ms = int(round(item["start"] * 1000))
        filter_parts.append(f"[{i}:a]adelay={delay_ms}|{delay_ms}[a{i}]")
        mix_labels.append(f"[a{i}]")

    filter_parts.append(
        f"{''.join(mix_labels)}amix=inputs={len(lines)}:normalize=0:dropout_transition=0,"
        f"apad=whole_dur={total_duration}[out]"
    )

    cmd.extend([
        "-filter_complex", ";".join(filter_parts),
        "-map", "[out]",
        "-ar", "24000", "-ac", "1",
        str(narration_wav),
    ])
    subprocess.run(cmd, check=True)

    slides = build_slide_timings(lines, total_duration)
    total_frames = math.ceil(total_duration * FPS)
    manifest = {
        "fps": FPS,
        "total_duration": total_duration,
        "total_frames": total_frames,
        "slides": slides,
        "lines": [
            {"index": ln["index"], "start": ln["start"], "end": ln["end"], "text": ln["text"]}
            for ln in lines
        ],
    }
    (OUT_DIR / "timings.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"Generated {len(lines)} timed lines across {len(slides)} slides | Duration: {total_duration}s | Frames: {total_frames}")


if __name__ == "__main__":
    asyncio.run(main())