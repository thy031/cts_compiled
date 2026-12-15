#!/usr/bin/env python3
"""
compile_all_slides.py
Compiles slides from all lesson videos (Lessons 2–7) built with `eda-lesson-video-builder`.
Supports two inputs per lesson:
  1) An `eda-lesson-video-builder` project dir (reads `timeline.js` + `build/lesson.html` via Playwright)
  2) A rendered `_narrated.mp4` + `.en.vtt` (extracts slide frames via ffmpeg at cue timestamps)
Outputs:
  - Per-lesson slide decks: `dist/lesson02_slides.pdf` ... `dist/lesson07_slides.pdf`
  - Master compiled deck:   `dist/compiled_cts_l2_l7_slides.pdf`
"""
import json, os, re, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

LESSONS = [
    {"id": "L02", "slug": "cts_sinks_placement",   "title": "Lesson 2: Clock Sinks from Placement",       "repo": "module01-02-sinks"},
    {"id": "L03", "slug": "cts_latency_skew",      "title": "Lesson 3: Latency & Skew (Steiner Hub)",     "repo": "https://github.com/thy031/cts_latency"},
    {"id": "L04", "slug": "cts_recursive_htree",   "title": "Lesson 4: Recursive H-Tree Topology",        "repo": "https://github.com/fanqinzeng/eda-cts-lesson04"},
    {"id": "L05", "slug": "cts_mmm_algorithm",     "title": "Lesson 5: Method of Means & Medians (MMM)",  "repo": "https://github.com/xingguangyaoyu/eda-CTS-lesson05"},
    {"id": "L06", "slug": "cts_zero_skew_merge",   "title": "Lesson 6: Zero-Skew Pairwise Merge",         "repo": "https://github.com/GateUltra/cts-lesson6"},
    {"id": "L07", "slug": "cts_branch_extraction", "title": "Lesson 7: Graph Branch-Point Extraction",    "repo": "https://github.com/Su3037/cts-lesson07-tapping-points"},
]

OUT_DIR = Path("dist/compiled_slides")
OUT_DIR.mkdir(parents=True, exist_ok=True)


def parse_timeline_scenes(timeline_js_path: Path):
    """Parse SL=[{s:0, e:12, title:'...'}, ...] from eda-lesson-video-builder timeline.js."""
    text = timeline_js_path.read_text(encoding="utf-8")
    scenes = []
    for m in re.finditer(r"\{[^{}]*?s\s*:\s*([\d.]+)[^{}]*?e\s*:\s*([\d.]+)[^{}]*?\}", text):
        block = m.group(0)
        s, e = float(m.group(1)), float(m.group(2))
        tm = re.search(r"(?:title|id|name)\s*:\s*['\"]([^'\"]+)['\"]", block)
        label = tm.group(1) if tm else f"scene_{len(scenes)+1:02d}"
        scenes.append({"start": s, "end": e, "mid": round((s + e) / 2.0, 2), "label": label})
    return scenes


def parse_vtt_cues(vtt_path: Path):
    """Fallback: group WebVTT subtitle cues into slide timestamps."""
    cues, cur_start, buf = [], None, []
    for line in vtt_path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"(\d{2}):(\d{2}):(\d{2}\.\d+)\s*-->\s*(\d{2}):(\d{2}):(\d{2}\.\d+)", line)
        if m:
            if cur_start is not None and buf:
                cues.append({"mid": cur_start + 0.8, "label": " ".join(buf)[:64]})
            h, mn, sc = int(m.group(1)), int(m.group(2)), float(m.group(3))
            cur_start, buf = h * 3600 + mn * 60 + sc, []
        elif line.strip() and not line.startswith("WEBVTT") and not line.strip().isdigit():
            buf.append(line.strip())
    if cur_start is not None and buf:
        cues.append({"mid": cur_start + 0.8, "label": " ".join(buf)[:64]})
    return cues[::3]  # sample 1 slide every 3 caption beats


def render_from_builder_project(proj_dir: Path, lesson_meta: dict):
    """Use toolkit/build.py html + Playwright to capture crisp 1920x1080 slides."""
    from playwright.sync_api import sync_playwright
    subprocess.run(["python3", "toolkit/build.py", str(proj_dir), "html"], check=True)
    html_file = (proj_dir / "build/lesson.html").resolve()
    scenes = parse_timeline_scenes(proj_dir / "timeline.js")
    slide_imgs = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.goto(html_file.as_uri())
        page.wait_for_timeout(400)
        for idx, sc in enumerate(scenes, 1):
            page.evaluate(f"window.renderAt && window.renderAt({sc['mid']})")
            page.wait_for_timeout(80)
            png_path = OUT_DIR / f"{lesson_meta['id']}_slide_{idx:02d}.png"
            page.screenshot(path=str(png_path))
            slide_imgs.append(png_path)
        browser.close()
    return slide_imgs


def render_from_mp4(mp4_path: Path, vtt_path: Path, lesson_meta: dict):
    """Extract slide frames directly from rendered lesson MP4 at VTT cue timestamps."""
    cues = parse_vtt_cues(vtt_path) if vtt_path.exists() else [{"mid": t, "label": f"t={t}s"} for t in range(2, 180, 12)]
    slide_imgs = []
    for idx, cue in enumerate(cues, 1):
        png_path = OUT_DIR / f"{lesson_meta['id']}_slide_{idx:02d}.png"
        subprocess.run([
            "ffmpeg", "-y", "-ss", str(cue["mid"]), "-i", str(mp4_path),
            "-frames:v", "1", "-q:v", "2", str(png_path)
        ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        if png_path.exists():
            slide_imgs.append(png_path)
    return slide_imgs


def make_section_divider(lesson_meta: dict) -> Path:
    """Create a 1920x1080 navy/yellow title divider card matching eda-lesson-video-builder."""
    img = Image.new("RGB", (1920, 1080), "#0A2A66")
    draw = ImageDraw.Draw(img)
    draw.rectangle([120, 420, 1800, 434], fill="#FFC400")
    draw.text((120, 320), lesson_meta["title"], fill="#FFFFFF")
    draw.text((120, 470), f"Repository: {lesson_meta['repo']}", fill="#CFE0FF")
    out = OUT_DIR / f"{lesson_meta['id']}_00_divider.png"
    img.save(out)
    return out


def compile_all(base_dir: Path = Path("lessons")):
    master_pages = []
    for meta in LESSONS:
        proj = base_dir / meta["slug"]
        mp4 = base_dir / f"{meta['slug']}_narrated.mp4"
        vtt = base_dir / f"{meta['slug']}.en.vtt"

        if (proj / "timeline.js").exists():
            slides = render_from_builder_project(proj, meta)
        elif mp4.exists():
            slides = render_from_mp4(mp4, vtt, meta)
        else:
            slides = []

        divider = make_section_divider(meta)
        lesson_imgs = [Image.open(p).convert("RGB") for p in [divider, *slides]]
        lesson_pdf = OUT_DIR / f"{meta['id']}_{meta['slug']}_slides.pdf"
        lesson_imgs[0].save(lesson_pdf, save_all=True, append_images=lesson_imgs[1:], resolution=150.0)
        master_pages.extend(lesson_imgs)
        print(f"[OK] {meta['id']}: compiled {len(lesson_imgs)} slides -> {lesson_pdf}")

    master_pdf = OUT_DIR / "compiled_cts_l2_l7_slides.pdf"
    master_pages[0].save(master_pdf, save_all=True, append_images=master_pages[1:], resolution=150.0)
    print(f"\n[DONE] Master deck ({len(master_pages)} total slides) saved to {master_pdf}")


if __name__ == "__main__":
    compile_all()
