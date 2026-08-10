const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist' && file !== '.gemini') {
        processDir(fullPath);
      }
    } else if (fullPath.endsWith('.html')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;
      
      // Fix navbar shake by removing transition-all which animates height/padding wrongly on scroll
      content = content.replace(/transition-all shadow-sm/g, 'shadow-sm');

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Removed buggy navbar transition in ${file}`);
      }
    }
  }
}

console.log("Fixing shaking navbar...");
processDir(process.cwd());
console.log("Done!");
