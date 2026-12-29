"""Render the complex polar grid used in the Why Math hero (requires Pillow)."""

import cmath
import math
from pathlib import Path

from PIL import Image, ImageDraw

WIDTH, HEIGHT = 1440, 950
SCALE = 151
OUTPUT = Path(__file__).resolve().parents[1] / "src/planner/why-math/joukowsky-grid.webp"


def project(radius, angle):
    """Map z = r e^(iθ) by w = z + 1/z, then place w on the image."""
    z = cmath.rect(radius, angle)
    w = z + 1 / z
    return WIDTH / 2 + w.real * SCALE, HEIGHT / 2 - w.imag * SCALE


def render():
    # Draw at twice the delivery size so fine curves hold up when scaled down.
    size = WIDTH * 2, HEIGHT * 2
    ellipses = Image.new("RGBA", size)
    rays = Image.new("RGBA", size)

    def ellipse(radius):
        return [
            tuple(2 * coordinate for coordinate in project(radius, math.tau * i / 900))
            for i in range(901)
        ]

    draw = ImageDraw.Draw(ellipses)
    for radius in (4.4, 3.5, 2.75, 2.15, 1.65, 1.24):
        draw.polygon(ellipse(radius), fill=(104, 151, 169, 12 + round(32 / radius)))
    for index, radius in enumerate(
        (1.07, 1.15, 1.26, 1.39, 1.54, 1.72, 1.93, 2.17, 2.45, 2.76, 3.11, 3.5, 3.94, 4.43, 4.98, 5.6)
    ):
        emphasis = index % 3 == 1
        draw.line(
            ellipse(radius),
            fill=(40, 86, 114, 180 if emphasis else 115),
            width=3 if emphasis else 2,
        )

    draw = ImageDraw.Draw(rays)
    # The radial rays become hyperbolic arcs. At θ = 0 and π they lie on the real axis.
    for index in range(48):
        angle = math.tau * index / 48
        path = [
            tuple(2 * coordinate for coordinate in project(1 + 6 * i / 420, angle))
            for i in range(421)
        ]
        emphasis = index % 6 == 0
        draw.line(
            path,
            fill=(154, 98, 67, 142 if emphasis else 72),
            width=3 if emphasis else 2,
        )

    # The focal points are the images of z = ±1.
    for angle in (0, math.pi):
        x, y = (2 * coordinate for coordinate in project(1, angle))
        draw.ellipse((x - 6, y - 6, x + 6, y + 6), fill=(106, 64, 41, 220))

    image = Image.alpha_composite(ellipses, rays).resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS)
    image.save(OUTPUT, "WEBP", quality=84, method=6)


if __name__ == "__main__":
    render()
