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
      
      // Reduce boldness on desktop navbar links from font-black to font-semibold
      content = content.replace(/nav-link font-black text-blue-600 hover:text-blue-700/g, 'nav-link font-semibold text-slate-700 hover:text-blue-600');
      content = content.replace(/nav-link font-black text-slate-700/g, 'nav-link font-semibold text-slate-700');
      content = content.replace(/nav-link font-black/g, 'nav-link font-semibold');
      content = content.replace(/font-black text-blue-600 hover:text-blue-700 transition-colors/g, 'font-semibold text-slate-700 hover:text-blue-600 transition-colors');
      
      // Mobile drawer links
      content = content.replace(/font-bold text-slate-800 dark:text-slate-100 flex-1/g, 'font-semibold text-slate-700 dark:text-slate-200 flex-1');

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Refined navbar font weight in ${file}`);
      }
    }
  }
}

console.log("Refining navbar boldness across all pages...");
processDir(process.cwd());
console.log("Done!");
