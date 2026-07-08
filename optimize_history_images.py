#!/usr/bin/env python3
from PIL import Image
import os

images_to_optimize = [
    ('uab-the-hack-mundos-v1.png', 'history-gnome-world.jpg', 1200),
    ('mundo-pirata-barco-detalle.png', 'history-ship-journey.jpg', 1200),
    ('mundo-pirates-v3_HD.png', 'history-pirate-island.jpg', 1400),
    ('mundo-pirata-isla-detalle.png', 'history-treasure-island.jpg', 1200)
]

base_path = '/home/Usuario/uab-the-hack-website/uab-vue-project/public/images/players/2025/'
output_path = '/home/Usuario/uab-the-hack-website/uab-vue-project/public/images/history/'

# Create output directory if it doesn't exist
os.makedirs(output_path, exist_ok=True)

for original, new_name, max_width in images_to_optimize:
    input_file = os.path.join(base_path, original)
    output_file = os.path.join(output_path, new_name)

    print(f"Processing {original}...")

    with Image.open(input_file) as img:
        # Convert RGBA to RGB if necessary
        if img.mode == 'RGBA':
            background = Image.new('RGB', img.size, (255, 255, 255))
            background.paste(img, mask=img.split()[3] if len(img.split()) > 3 else None)
            img = background

        # Resize if wider than max_width
        if img.width > max_width:
            ratio = max_width / img.width
            new_height = int(img.height * ratio)
            img = img.resize((max_width, new_height), Image.Resampling.LANCZOS)

        # Save as optimized JPEG
        img.save(output_file, 'JPEG', quality=85, optimize=True)

        # Get file sizes
        original_size = os.path.getsize(input_file) / (1024 * 1024)
        new_size = os.path.getsize(output_file) / (1024 * 1024)

        print(f"  ✓ {original}: {original_size:.2f}MB -> {new_name}: {new_size:.2f}MB")
        print(f"    Reduction: {(1 - new_size/original_size) * 100:.1f}%")

print("\nAll images optimized successfully!")