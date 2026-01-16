---
name: media-to-webp
description: Converts images to WebP format for optimization.
---

# Media to WebP Conversion Skill

This skill guides the agent in converting images (PNG, JPG, JPEG) to the optimized WebP format.

## Prerequisites
- Ensure `cwebp` is installed or use a Node.js script with `sharp`.
- Target directory: `public/` or specified asset folder.

## Instructions
1.  **Identify Images**: Find all image files with extensions `.png`, `.jpg`, `.jpeg`.
    - Command: `find public -type f \( -iname \*.jpg -o -iname \*.jpeg -o -iname \*.png \)`
2.  **Convert to WebP**:
    - Use `cwebp`: `cwebp -q 80 "image.png" -o "image.webp"`
    - Or use `sharp` (if available in project scripts).
3.  **Verification**: Ensure the `.webp` file exists and is smaller than the original.
4.  **Cleanup**: Ask before deleting original files, or move them to a `_archive` folder.

## Example
```bash
for file in $(find public -name "*.png"); do
  cwebp -q 80 "$file" -o "${file%.*}.webp"
done
```
