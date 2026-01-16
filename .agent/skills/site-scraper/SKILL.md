---
name: site-scraper
description: Scrapes a target URL for text content, images, and brand colors.
---

# Site Scraper Skill

This skill allows the agent to extract the "DNA" of a target website to repurpose it for a redesign pitch.

## Prerequisites
- `cheerio` (for HTML parsing)
- `node-fetch` or `axios` (for HTTP requests)
- Target directory: `temp/scrape_data/` (intermediate storage)

## Instructions
1.  **Fetch HTML**: 
    - GET request to the user-provided URL.
    - Handle timeouts and redirects.
2.  **Extract Content**:
    - **Hero**: Find `h1`, first `p` after `h1`, or `meta[name="description"]`.
    - **Sections**: Identify distinct sections (e.g., "About", "Services") using semantic tags or class names.
    - **Contact**: Look for email (mailto), phone (tel), and social links.
3.  **Extract Brand**:
    - **Colors**: Analyze CSS or style attributes to find dominant colors (backgrounds, buttons).
    - **Fonts**: (Optional) Identify font-family names.
4.  **Download Assets**:
    - Find `<img>` tags. Filter small icons.
    - Download high-res images to `public/assets/imported/`.
    - **Logo**: specifically look for header images or `alt="logo"`.

## Output
A JSON file (`content.json`) containing:
```json
{
  "title": "Shop Name",
  "tagline": "Best shop in town",
  "colors": {
    "primary": "#ff0000",
    "background": "#ffffff"
  },
  "images": [
    "public/assets/imported/hero.jpg",
    "public/assets/imported/product1.jpg"
  ],
  "features": [
    { "title": "Service 1", "desc": "..." }
  ]
}
```

## Example Command
```bash
node scripts/scrape-site.mjs --url "https://target-shop.com"
```
