"""Render the canonical SVG blueprints to PNG at 1800 px width."""
from pathlib import Path
import cairosvg

root = Path(__file__).resolve().parents[1]
out = root / "png"
out.mkdir(exist_ok=True)
for source in sorted((root / "blueprints").glob("*.svg")):
    target = out / (source.stem + ".png")
    cairosvg.svg2png(url=str(source), write_to=str(target), output_width=1800)
    print(target.relative_to(root))
