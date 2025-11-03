// compress-images.js
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const projectRoot = path.resolve(process.cwd(), '../..'); // adjust if needed
const inputDir = path.join(projectRoot, 'src/assets/carousel_photos');
const outputDir = path.join(projectRoot, 'src/assets/carousel_photos/compressed');
const quality = 70;

// Make sure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

(async () => {
  try {
    const files = fs.readdirSync(inputDir).filter((file) => file.endsWith('.jpg'));

    for (const file of files) {
      const inputPath = path.join(inputDir, file);
      const outputPath = path.join(outputDir, file);

      console.log(`Compressing ${file}...`);

      await sharp(inputPath)
        .jpeg({ quality }) // Compress JPEG quality
        .toFile(outputPath);

      console.log(`✅ Saved: ${outputPath}`);
    }

    console.log('\n🎉 All images have been compressed successfully!');
  } catch (err) {
    console.error('❌ Error while compressing images:', err);
  }
})();
