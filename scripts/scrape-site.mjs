import * as cheerio from 'cheerio';
import fetch from 'node-fetch';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { pipeline } from 'stream/promises';
import { createWriteStream } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IMPORT_DIR = path.join(__dirname, '../public/assets/imported');
const CONTENT_FILE = path.join(__dirname, '../content.json');

async function downloadImage(url, filename) {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to fetch ${url}`);
        const dest = path.join(IMPORT_DIR, filename);
        await pipeline(res.body, createWriteStream(dest));
        return `/assets/imported/${filename}`;
    } catch (err) {
        console.error(`Failed to download image: ${url}`, err.message);
        return null;
    }
}

async function scrapeSite(url) {
    console.log(`🕵️‍♀️ Scraping ${url}...`);

    try {
        // Ensure import directory exists
        await fs.mkdir(IMPORT_DIR, { recursive: true });

        const res = await fetch(url);
        const html = await res.text();
        const $ = cheerio.load(html);

        const title = $('title').text() || $('meta[property="og:title"]').attr('content') || '';
        const description = $('meta[name="description"]').attr('content') || $('meta[property="og:description"]').attr('content') || '';
        const h1 = $('h1').first().text().trim();

        // Naively grab the first few paragraphs for content
        const paragraphs = [];
        $('p').each((i, el) => {
            const text = $(el).text().trim();
            if (text.length > 50 && paragraphs.length < 3) {
                paragraphs.push(text);
            }
        });

        // Extract Images
        const images = [];
        const imgTags = $('img').slice(0, 10); // Limit to first 10

        for (let i = 0; i < imgTags.length; i++) {
            let src = $(imgTags[i]).attr('src');
            if (src) {
                // Handle relative URLs
                if (!src.startsWith('http')) {
                    const u = new URL(url);
                    src = new URL(src, u.origin).href;
                }

                const ext = path.extname(src).split('?')[0] || '.jpg';
                const filename = `imported_${i}${ext}`;
                const localPath = await downloadImage(src, filename);
                if (localPath) images.push(localPath);
            }
        }

        const content = {
            source_url: url,
            scraped_at: new Date().toISOString(),
            title,
            tagline: description,
            hero: {
                title: h1 || title,
                subtitle: paragraphs[0] || description,
            },
            features: paragraphs.slice(1).map((p, i) => ({
                title: `Feature ${i + 1}`,
                description: p
            })),
            images
        };

        // Save to content.json
        await fs.writeFile(CONTENT_FILE, JSON.stringify(content, null, 2));
        console.log(`✅ Scrape complete! Saved to content.json`);
        console.log(`📸 Downloaded ${images.length} images.`);

    } catch (err) {
        console.error('❌ Scrape failed:', err);
        process.exit(1);
    }
}

const url = process.argv[2];
if (!url) {
    console.error('Usage: node scripts/scrape-site.mjs <url>');
    process.exit(1);
}

scrapeSite(url);
