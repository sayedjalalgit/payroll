// fix-paths.js - Run this after Next.js build to fix file paths
const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing paths in HTML files...');

function fixHtmlPaths(filePath) {
  let html = fs.readFileSync(filePath, 'utf8');
  
  // Replace all /_next/ paths with relative paths
  html = html.replace(/href="\/_next\//g, 'href="./_next/');
  html = html.replace(/src="\/_next\//g, 'src="./_next/');
  
  // Also fix any remaining absolute paths
  html = html.replace(/href="\/"/g, 'href="."');
  html = html.replace(/src="\/"/g, 'src="."');
  
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`  ✅ Fixed: ${path.basename(filePath)}`);
}

function fixAllHtmlFiles(dir) {
  if (!fs.existsSync(dir)) {
    console.error(`❌ Directory not found: ${dir}`);
    return;
  }
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      fixAllHtmlFiles(filePath);
    } else if (file.endsWith('.html')) {
      fixHtmlPaths(filePath);
    }
  });
}

// Fix all HTML files in out directory
const outDir = path.join(__dirname, 'out');
fixAllHtmlFiles(outDir);

console.log('✅ All paths fixed! Build complete.');
