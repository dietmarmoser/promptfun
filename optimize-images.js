const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function optimizeImages() {
  const carouselDir = path.join(__dirname, 'public/carousel');
  const files = fs.readdirSync(carouselDir).filter(f => f.endsWith('.png'));
  
  for (const file of files) {
    const inputPath = path.join(carouselDir, file);
    const outputPath = path.join(carouselDir, file);
    
    console.log(`Optimizing ${file}...`);
    
    await sharp(inputPath)
      .resize(800, 800, { fit: 'cover' })
      .webp({ quality: 85 })
      .toFile(outputPath.replace('.png', '.webp'));
    
    const stats = fs.statSync(inputPath);
    const statsNew = fs.statSync(outputPath.replace('.png', '.webp'));
    console.log(`  Original: ${(stats.size / 1024 / 1024).toFixed(2)}MB`);
    console.log(`  Optimized: ${(statsNew.size / 1024).toFixed(2)}KB`);
  }
  
  console.log('✓ All images optimized!');
}

optimizeImages().catch(console.error);
