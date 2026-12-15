Clock Tree Synthesis (CTS) — Latency & Skew Interactive Lesson

An interactive web-based EDA (Electronic Design Automation) lesson teaching Clock Tree Synthesis (CTS) fundamentals—specifically how to compute per-sink Manhattan path latency, measure global clock skew (max − min), and equalize arrival times by repositioning Steiner hubs.

Key Features

Synchronized Interactive Video Player: Plays the narrated lesson (latency_skew_lesson_narrated.mp4) with external bilingual WebVTT subtitles (English and 中文) and compulsory on-video pop-up checkpoints.

In-Video Mouse Dragging (01:55 Checkpoint): Pauses playback at "Now you drag it!" and overlays a live interactive 12 × 8 SVG grid directly over the video frame so learners can slide the yellow Steiner HUB vertically and watch Sink A and Sink C latencies equalize (|A − C| = 0.0).

Standalone 12×8 CTS Skew Lab: Allows learners to drag the Steiner hub or any sink (A–F), test wire-snaking detours, inspect per-sink routing paths, and explore preset clock tree topologies.

Module Assessment Quiz (module01-03-latency-skew): 5-question multiple-choice check with timestamp jump links (▶ MM:SS) that seek directly to the relevant explanation in the video.

Project Structure

latency_skew_drag_lesson/
├── README.md                              # Project documentation
├── index.html                             # Full standalone lesson page (Video + Drag Lab + Quiz + Pitfalls)
├── build/                                 # Deterministic video & audio generation pipeline
│   ├── lat.html                           # Headless animation source rendered into video frames
│   ├── drag_player.html                   # Interactive video player template
│   ├── part_data.js                       # 12x8 grid coordinates, sink locations, and checkpoint states
│   ├── part_furn.js                       # Reusable UI chrome, grid lines, and Pip mascot graphics
│   ├── part_scenes.js                     # Scene timeline (01/09 through 09/09)
│   ├── render.py                          # Headless browser capture script (HTML -> MP4)
│   ├── tts.py                             # Text-to-speech narration generator
│   ├── vtt.py                             # Synchronized WebVTT caption generator
│   ├── mix.py                             # FFmpeg audio/video muxer
│   └── ptest.py                           # Automated Playwright test for drag checkpoints
└── lesson/                                # Deployed lesson assets
    ├── index.html                         # Lesson player entry point
    ├── latency_skew_lesson_narrated.mp4   # Final narrated lesson video (02:32)
    ├── latency_skew_narration_en.mp3      # English voiceover audio track
    ├── latency_skew_script.txt            # Narration script
    ├── latency_skew.en.vtt                # English WebVTT subtitles
    ├── latency_skew.zh.vtt                # Chinese WebVTT subtitles
    └── serve.py                           # Local HTTP development server


Quick Start (Local Preview)

Because browsers block external .vtt subtitle tracks and <video> frame interactions over file:// URLs, serve the lesson using a local HTTP server:

Navigate to the project root (or lesson/ directory):

cd lesson
python serve.py


Open the local address printed in your terminal (typically http://localhost:8000) in a modern web browser.

Rebuilding Audio, Subtitles, or Video

If you modify the narration script or animation scenes, regenerate the lesson media using the scripts in build/:

Update Narration Audio & Subtitles:

Edit lesson/latency_skew_script.txt.

Run python build/tts.py to generate a new lesson/latency_skew_narration_en.mp3.

Run python build/vtt.py to update lesson/latency_skew.en.vtt and lesson/latency_skew.zh.vtt.

Re-render Visuals (Optional):

Edit build/part_scenes.js or build/part_data.js, then run python build/render.py to capture updated video frames.

Mux Final Video:

Run python build/mix.py to combine the video stream and updated .mp3 track into lesson/latency_skew_lesson_narrated.mp4.

(Note: If scene timings change, update the CHECKPOINTS timestamps in index.html to match.)

Curriculum Context

Course Spine: learn_cts (module01-03-latency-skew)

Browser Lab ID: latency-skew

Next Module: learn_buffering (Van Ginneken & slew-driven buffer insertion)