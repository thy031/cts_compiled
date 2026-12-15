#!/usr/bin/env python3
"""
Generate timed Chinese TTS audio, concatenated narration track (narration_zh.wav / narration_zh.mp3),
and exact slide timings from latency_skew_script.zh.txt, latency_skew.zh.vtt, or the built-in Chinese script.

Dependencies:
  pip install edge-tts
  ffmpeg / ffprobe installed on PATH

Usage:
  python tts_zh.py
  # Or override voice via env var:
  TTS_VOICE=zh-CN-YunxiNeural python tts_zh.py
"""

import asyncio
import json
import math
import os
import re
import subprocess
from pathlib import Path
import edge_tts

SCRIPT_PATH = Path("latency_skew_script.zh.vtt")  # Falls back to latency_skew.zh.vtt or EMBEDDED_SCRIPT_ZH
OUT_DIR = Path("out_zh")
AUDIO_DIR = OUT_DIR / "lines_audio"

# Popular natural Mandarin voices in edge-tts:
#   zh-CN-XiaoxiaoNeural (warm female)
#   zh-CN-YunxiNeural    (clear male)
#   zh-CN-YunjianNeural  (energetic male)
VOICE = os.getenv("TTS_VOICE", "zh-CN-XiaoxiaoNeural")
RATE = "+0%"
PITCH = "+0Hz"
TAIL_PAD_SECONDS = 0.6
FPS = 30

# Map each timed line's start timestamp (seconds) to the lesson's visual slides
SLIDE_DEFS = [
    (1, "延迟与偏斜 (Latency and skew)", 0.00),
    (2, "12×8 芯片网格 (The 12x8 chip grid)", 11.50),
    (3, "曼哈顿距离 (Manhattan distance)", 25.50),
    (4, "路径延迟 (Latency)", 39.50),
    (5, "所有接收端延迟 (All sink latencies)", 61.50),
    (6, "全局时钟偏斜 (Global clock skew)", 81.50),
    (7, "减小偏斜：移动枢纽 (Shrinking skew)", 101.50),
    (8, "常见陷阱 (Pitfalls)", 123.50),
    (9, "动手实践与 H 树 (Your turn & H-tree)", 139.00),
]

EMBEDDED_SCRIPT_ZH = """[0:00.80]  欢迎！今天的问题是：时钟信号会同时到达每一个触发器吗？
[0:05.73]  把它想成接力赛。大家同时出发，但每位选手跑的距离不一样。
[0:11.50]  这是我们的芯片：一个 12 格宽、8 格高的网格。黄色五边形是时钟源 CLK，位于 6, 4。
[0:18.30]  六个蓝点 A 到 F 是接收端，也就是需要时钟的触发器。每走一格导线，延迟增加 1 个单位。
[0:25.50]  导线沿着网格走，所以我们用曼哈顿距离来测量，而不是直线距离。
[0:31.30]  从 CLK 到 A：横向 5 格加纵向 3 格等于 8。约 5.8 的直线“捷径”是个陷阱。
[0:39.50]  延迟是时钟到达某个接收端所需的时间。把路径上每段导线的长度加起来。
[0:45.30]  看好：把一条线从 CLK 拖到枢纽，长度是 3。再从枢纽拖到 A，长度是 5。
[0:51.80]  所以 A 的延迟是 3 加 5 等于 8。现在轮到你来拖一拖！
[1:01.50]  对每个接收端都这样做：C 是 6，B 是 5，D 是 3，E 是 2，F 是 1。
[1:07.30]  看看柱状图：路径越长，时钟到得越晚。
[1:13.80]  把每个延迟数字拖到对应的接收端上。轮到你了！
[1:21.50]  偏斜是最晚和最早到达时间之差：skew 等于最大延迟减最小延迟。
[1:27.80]  最高的柱子是 A，为 8；最矮的是 F，为 1。所以偏斜是 8 减 1 等于 7。
[1:34.80]  我们的目标是偏斜不超过 2。请自己拖动标记，找出最大值和最小值！
[1:41.50]  怎样减小偏斜？移动枢纽。把枢纽从 3,4 往下滑到 3,3。
[1:48.30]  现在 A 和 C 到时钟源的线长都正好是 8，它们会同时收到时钟。
[1:55.80]  试着自己拖动枢纽，观察两根柱子的变化。
[2:03.50]  要记住三个陷阱。
[2:07.80]  一：不要用直线距离，要用曼哈顿距离。
[2:11.80]  二：没有时钟树，就不能比较接收端。
[2:15.20]  三：缓冲器也会增加延迟，要算进去。
[2:19.00]  做得好！你现在会沿着时钟树走一遍、累加延迟并求出偏斜。
[2:25.30]  下一课：构建经典的 H 树，让所有接收端保持平衡。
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
    """Clean markdown/symbols and strip inline English parentheticals like （sink） for natural Chinese TTS."""
    text = re.sub(r"<!--.*?-->", " ", raw, flags=re.DOTALL)
    text = re.sub(r"!\[[^\]]*\]\([^)]+\)", " ", text)
    # Strip parenthetical English glosses such as （sink）, （latency）, （hub）, （skew）, （buffer）
    text = re.sub(r"[（(]\s*[A-Za-z][A-Za-z0-9\s\-]*\s*[）)]", "", text)
    # Make coordinate pairs like (6, 4) read cleanly as 6, 4
    text = re.sub(r"[（(]\s*(\d+)\s*,\s*(\d+)\s*[）)]", r" \1, \2 ", text)
    text = text.replace("≈", "约等于")
    text = text.replace("≤", "小于等于")
    text = text.replace("→", "到")
    text = text.replace("·", "，")
    text = text.replace("_", " ")
    text = text.replace("`", "")
    text = text.replace("**", "")
    return re.sub(r"\s+", " ", text).strip()


def parse_timed_lines(path: Path) -> list[dict]:
    """Parse [M:SS.ss] lines from Chinese script.txt, a .zh.vtt file, or the built-in Chinese script."""
    content = None
    if path.exists():
        content = path.read_text(encoding="utf-8")
    else:
        for alt in (
            Path("latency_skew.zh.vtt"),
            Path("lesson/latency_skew.zh.vtt"),
            Path("captions.zh.vtt"),
            Path("transcript.zh.md"),
            Path("transcript.zh.txt"),
        ):
            if alt.exists():
                content = alt.read_text(encoding="utf-8")
                break
    if content is None:
        content = EMBEDDED_SCRIPT_ZH

    lines = []

    # Format 1: [0:00.80] 欢迎！...
    bracket_matches = re.findall(r"^\[(\d+:\d+(?:\.\d+)?)\]\s*(.+)$", content, flags=re.MULTILINE)
    if bracket_matches:
        for idx, (ts, raw_text) in enumerate(bracket_matches, start=1):
            text = clean_speech_text(raw_text)
            if text:
                lines.append({"index": idx, "start": round(parse_timestamp(ts), 3), "text": text})
        return lines

    # Format 2: WebVTT cues (00:00:00.800 --> 00:00:05.480)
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

    # Synthesize each Chinese line and fit cleanly before the next line's start timestamp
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

    # Place every line at its exact millisecond offset and mix into out_zh/narration.wav & narration.mp3
    narration_wav = OUT_DIR / "narration.wav"
    narration_mp3 = OUT_DIR / "narration.mp3"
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

    # Also export a full concatenated MP3 for easy muxing into final.zh.mp4
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", str(narration_wav), "-b:a", "128k", str(narration_mp3)],
        check=True,
    )

    slides = build_slide_timings(lines, total_duration)
    total_frames = math.ceil(total_duration * FPS)
    manifest = {
        "lang": "zh-CN",
        "voice": VOICE,
        "fps": FPS,
        "total_duration": total_duration,
        "total_frames": total_frames,
        "slides": slides,
        "lines": [
            {"index": ln["index"], "start": ln["start"], "end": ln["end"], "text": ln["text"]}
            for ln in lines
        ],
    }
    (OUT_DIR / "timings.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(
        f"Generated {len(lines)} Chinese timed lines ({VOICE}) across {len(slides)} slides | "
        f"Duration: {total_duration}s | Frames: {total_frames}"
    )


if __name__ == "__main__":
    asyncio.run(main())