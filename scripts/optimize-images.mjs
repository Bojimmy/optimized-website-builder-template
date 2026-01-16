import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');
const TARGET_EXTS = ['.png', '.jpg', '.jpeg'];

async function getFiles(dir) {
    const subdirs = await fs.readdir(dir);
    const files = await Promise.all(
        subdirs.map(async (subdir) => {
            const res = path.resolve(dir, subdir);
            return (await fs.stat(res)).isDirectory() ? getFiles(res) : res;
        })
    );
    return files.flat();
}

async function optimizeImages() {
    console.log('🔍 Scanning for images to optimize...');

    try {
        const allFiles = await getFiles(PUBLIC_DIR);
        const images = allFiles.filter(file => TARGET_EXTS.includes(path.extname(file).toLowerCase()));

        if (images.length === 0) {
            console.log('✨ No images found to optimize.');
            return;
        }

        console.log(`📸 Found ${images.length} images.`);

        for (const imagePath of images) {
            const ext = path.extname(imagePath);
            const outputName = imagePath.replace(ext, '.webp');

            // Check if webp version already exists and is newer
            try {
                const imageStats = await fs.stat(imagePath);
                try {
                    const webpStats = await fs.stat(outputName);
                    if (webpStats.mtime > imageStats.mtime) {
                        // console.log(`⏩ Skipping ${path.basename(imagePath)} (WebP exists and is newer)`);
                        continue;
                    }
                } catch (e) {
                    // WebP doesn't exist, proceed
                }

                console.log(`⚙️  Optimizing: ${path.basename(imagePath)} -> .webp`);

                await sharp(imagePath)
                    .webp({ quality: 80 })
                    .toFile(outputName);

            } catch (err) {
                console.error(`❌ Error converting ${path.basename(imagePath)}:`, err);
            }
        }

        console.log('✅ Optimization complete!');

    } catch (err) {
        console.error('❌ Error scanning directory:', err);
    }
}

optimizeImages();
