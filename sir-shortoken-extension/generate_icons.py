#!/usr/bin/env python3
"""
Generate extension icons for Sir Shortoken.
Requires: pip install Pillow
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, output_path):
    """Create a circular icon with gradient background and emoji"""
    
    # Create image with purple gradient background
    img = Image.new('RGBA', (size, size), (102, 126, 234, 255))
    
    # Create a circular mask
    mask = Image.new('L', (size, size), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.ellipse((0, 0, size-1, size-1), fill=255)
    
    # Add some shading/gradient effect with overlays
    overlay = Image.new('RGBA', (size, size), (118, 75, 162, 30))
    img.paste(overlay, (0, 0), overlay)
    
    # Apply circular mask
    img.putalpha(mask)
    
    # Add emoji (✨)
    draw = ImageDraw.Draw(img)
    
    # Try to use a system font, fallback to default
    try:
        # Use a larger size for emoji rendering
        font_size = int(size * 0.6)
        font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", font_size)
    except:
        try:
            font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", int(size * 0.5))
        except:
            font = ImageFont.load_default()
    
    # Draw emoji centered
    emoji = "✨"
    bbox = draw.textbbox((0, 0), emoji, font=font)
    emoji_width = bbox[2] - bbox[0]
    emoji_height = bbox[3] - bbox[1]
    x = (size - emoji_width) // 2
    y = (size - emoji_height) // 2 - (size * 0.1)
    
    draw.text((x, y), emoji, fill=(255, 255, 255, 255), font=font)
    
    # Save
    img.save(output_path)
    print(f"✓ Created {output_path} ({size}x{size})")

# Create icons directory if it doesn't exist
os.makedirs('icons', exist_ok=True)

# Generate icons in different sizes
sizes = [16, 48, 128]
for size in sizes:
    create_icon(size, f'icons/icon{size}.png')

print("\n✨ All icons generated successfully!")
print("Icons are ready for the extension.")
