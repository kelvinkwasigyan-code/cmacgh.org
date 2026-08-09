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
      
      // Fix "text-4xl font-extrabold" (or font-bold)
      content = content.replace(/"text-4xl font-(extrabold|bold|black)/g, '"text-2xl sm:text-3xl md:text-4xl font-$1');
      
      // Fix "text-4xl sm:text-5xl" 
      content = content.replace(/"text-4xl sm:text-5xl font-(extrabold|bold|black)/g, '"text-2xl sm:text-4xl md:text-5xl font-$1');
      
      // Fix "text-4xl md:text-5xl"
      content = content.replace(/"text-4xl md:text-5xl font-(extrabold|bold|black)/g, '"text-2xl sm:text-4xl md:text-5xl font-$1');
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Responsive headings updated in ${file}`);
      }
    }
  }
}

console.log("Making large headings responsive for mobile...");
processDir(process.cwd());
console.log("Done!");
