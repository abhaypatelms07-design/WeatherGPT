"""
Generate icon-192.png and icon-512.png from the existing WeatherGPT logo.
Places each icon on a #1A1A2E background (matching manifest background_color)
with the logo centered and proportionally scaled.
"""
from pathlib import Path
try:
    from PIL import Image
except ImportError:
    import subprocess, sys
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'pillow', '-q'])
    from PIL import Image

ASSETS = Path(__file__).parent / 'frontend' / 'assets'
SRC    = ASSETS / 'weathergpt_logo.png'
BG     = (26, 26, 46)       # #1A1A2E
PADDING_RATIO = 0.15        # 15% padding on each side

def make_icon(src: Path, size: int, dest: Path):
    logo = Image.open(src).convert('RGBA')

    # Scale logo to fit inside the padded area, preserving aspect ratio
    pad    = int(size * PADDING_RATIO)
    inner  = size - 2 * pad
    ratio  = min(inner / logo.width, inner / logo.height)
    new_w  = int(logo.width  * ratio)
    new_h  = int(logo.height * ratio)
    logo   = logo.resize((new_w, new_h), Image.LANCZOS)

    # Composite onto solid background
    canvas = Image.new('RGBA', (size, size), BG + (255,))
    x = (size - new_w) // 2
    y = (size - new_h) // 2
    canvas.paste(logo, (x, y), logo)

    canvas.convert('RGB').save(dest, 'PNG', optimize=True)
    print(f'  Created {dest.name}  ({size}x{size}px)')

print('Generating WeatherGPT icons...')
make_icon(SRC, 192, ASSETS / 'icon-192.png')
make_icon(SRC, 512, ASSETS / 'icon-512.png')
print('Done.')
