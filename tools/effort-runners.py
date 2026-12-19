#!/usr/bin/env python3
"""Regenerate the nine family runner sprite modules (task_14).

Pipeline per family (deepseek reuses whale-mascot.ts and is NOT generated):
  1. Read HanaAyane/dsh-reasoning-effort@1.0.1 assets/runners/<id>.png
     (1280x110: 16 frames of 80x110, MIT licensed).
  2. LANCZOS downscale the whole strip to 16 frames of 67x92 asset pixels
     (2x the 33.5x46 CSS display footprint shared with the whale strip).
  3. Quantize to a 256-color palette and save as palette PNG (optimized);
     assert the payload stays within the 45 KB per-runner budget.
  4. Emit src/client/effort-slider/runners/<id>.ts with the data URL and
     the frame geometry. The client bundle purity gate forbids external
     assets, so everything inlines as a data URL.

Usage: python tools/effort-runners.py [--source DIR]
Source defaults to the extracted Hana trial package under
`.tmp/tl-radar-20261219/tgz/hana_trial/package/assets/runners`.
"""

from __future__ import annotations

import argparse
import base64
import io
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "client" / "effort-slider" / "runners"
DEFAULT_SOURCE = (
    ROOT.parent.parent / ".tmp" / "tl-radar-20261219" / "tgz"
    / "hana_trial" / "package" / "assets" / "runners"
)
FRAMES = 16
FRAME_W = 67
FRAME_H = 92
COLORS = 256
MAX_BYTES = 45 * 1024
# Generator ids in stable order; `deepseek` deliberately absent — it reuses
# src/client/whale-mascot.ts (8 frames) via runners/index.ts.
RUNNER_IDS = [
    "deepseek-winter", "openai", "claude", "gemini", "grok",
    "kimi", "glm", "qwen", "minimax",
]


def render_module(runner_id: str, source: Path) -> tuple[str, int]:
    image = Image.open(source).convert("RGBA")
    if image.width % FRAMES != 0:
        raise SystemExit(f"{source.name}: width {image.width} is not a multiple of {FRAMES}")
    resized = image.resize((FRAME_W * FRAMES, FRAME_H), Image.LANCZOS)
    quantized = resized.quantize(colors=COLORS, method=Image.FASTOCTREE)
    buffer = io.BytesIO()
    quantized.save(buffer, format="PNG", optimize=True)
    payload = buffer.getvalue()
    if len(payload) > MAX_BYTES:
        raise SystemExit(f"{runner_id}: {len(payload)} B exceeds the {MAX_BYTES} B budget")
    data_url = "data:image/png;base64," + base64.b64encode(payload).decode("ascii")
    prefix = runner_id.upper().replace("-", "_")
    text = (
        "/**\n"
        f" * {runner_id} runner strip (16 frames, {FRAME_W}x{FRAME_H} px per frame) for the effort\n"
        " * slider's family thumb, inlined as a palette PNG data URL — the\n"
        f" * client bundle purity gate forbids non-inline assets. Source:\n"
        f" * HanaAyane/dsh-reasoning-effort assets/runners/{runner_id}.png (MIT);\n"
        " * regenerate via `python tools/effort-runners.py`.\n"
        " */\n"
        f"export const {prefix}_RUNNER_SRC = {data_url!r}\n\n"
        "/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */\n"
        f"export const {prefix}_RUNNER = {{\n"
        f"  frames: {FRAMES},\n"
        f"  frameW: {FRAME_W},\n"
        f"  frameH: {FRAME_H},\n"
        "} as const\n"
    )
    return text, len(payload)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE,
                        help="directory holding the Hana assets/runners/*.png strips")
    args = parser.parse_args()
    source_dir: Path = args.source
    if not source_dir.is_dir():
        raise SystemExit(f"source directory not found: {source_dir} (pass --source DIR)")
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for runner_id in RUNNER_IDS:
        source = source_dir / f"{runner_id}.png"
        if not source.is_file():
            raise SystemExit(f"missing source strip: {source}")
        text, size = render_module(runner_id, source)
        target = OUT / f"{runner_id}.ts"
        target.write_text(text, encoding="utf-8")
        total += size
        print(f"wrote {target.relative_to(ROOT)}: png {size} B")
    print(f"{len(RUNNER_IDS)} runner modules, png total {total} B")


if __name__ == "__main__":
    main()
