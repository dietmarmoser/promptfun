const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function optimizeImages() {
  const carouselDir = path.join(__dirname, 'public/carousel');
  const files = fs.readdirSync(carouselDir).filter(f => f.match(/\.(jpg|png)$/));
  
  console.log(`Found ${files.length} images to optimize...`);
  
  for (const file of files) {
    const inputPath = path.join(carouselDir, file);
    const outputPath = path.join(carouselDir, file.replace(/\.(jpg|png)$/, '.webp'));
    
    console.log(`Optimizing ${file}...`);
    
    try {
      await sharp(inputPath)
        .resize(800, 800, { fit: 'cover' })
        .webp({ quality: 85 })
        .toFile(outputPath);
      
      const stats = fs.statSync(inputPath);
      const statsNew = fs.statSync(outputPath);
      console.log(`  Original: ${(stats.size / 1024).toFixed(0)}KB -> Optimized: ${(statsNew.size / 1024).toFixed(0)}KB`);
    } catch (error) {
      console.error(`  Error: ${error.message}`);
    }
  }
  
  console.log('✓ All images optimized!');
}

optimizeImages().catch(console.error);
