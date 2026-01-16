---
name: update-image-references
description: Updates code references to point to WebP images.
---

# Update Image References Skill

This skill ensures that after converting images to WebP, the codebase references the new file format.

## Instructions
1.  **Search for References**:
    - Use `grep` to find references to the old file extensions (`.png`, `.jpg`, `.jpeg`).
    - Command: `grep -r "image-name" .`
2.  **Update References**:
    - Replace the file extension in `src/` (components, pages, styles).
    - Example: `hero.png` -> `hero.webp`
3.  **Handle CSS Modules**:
    - Check for `background-image` or `url()` usage in `.module.css` files.
4.  **Handle Next.js Image Component**:
    - Update `src` prop in `<Image />` components.

## Verification
- Scan the project for broken links or 404s (manual or via build check).
