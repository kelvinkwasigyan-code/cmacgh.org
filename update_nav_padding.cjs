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
      
      const oldClass = 'class="max-w-[88rem] mx-auto px-4 lg:px-12 py-2.5 flex items-center justify-between"';
      const newClass = 'class="max-w-[88rem] mx-auto py-4 px-4 sm:px-8 flex items-center justify-between"';
      
      const newContent = content.split(oldClass).join(newClass);
      
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log(`Updated navbar wrapper padding in ${file}`);
      }
    }
  }
}

console.log("Updating navbar layout with new padding...");
processDir(process.cwd());
console.log("Done!");
