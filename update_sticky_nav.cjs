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
      
      // Replace the header opening and the wrapper opening
      const headerRegex = /<header id="siteNav"[\s\S]*?>\s*<div class="[^"]*flex items-center justify-between">/;
      const newHeader = `<header id="siteNav" class="sticky top-0 z-50 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all shadow-sm">
    <nav class="py-4 px-4 sm:px-8 flex items-center justify-between max-w-7xl mx-auto">`;
      content = content.replace(headerRegex, newHeader);
      
      // Replace the wrapper closing tag
      const closingRegex = /<\/div>\s*<\/header>/;
      content = content.replace(closingRegex, '</nav>\n  </header>');
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated sticky header in ${file}`);
      }
    }
  }
}

console.log("Applying the sticky navbar container layout...");
processDir(process.cwd());
console.log("Done!");
