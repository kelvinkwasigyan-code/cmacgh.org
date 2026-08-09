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
      
      const oldTag = '<meta name="viewport" content="width=device-width, initial-scale=1.0" />';
      const newTag = '<!-- ESSENTIAL FOR MOBILE SCALING -->\n  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />';
      
      // Global replace
      const newContent = content.split(oldTag).join(newTag);
      
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log(`Updated viewport tag in ${file}`);
      }
    }
  }
}

console.log("Updating viewport tags to lock mobile scaling...");
processDir(process.cwd());
console.log("Done!");
