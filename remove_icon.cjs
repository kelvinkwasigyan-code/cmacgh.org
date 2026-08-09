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
      
      // Remove the flex gap classes added for the icon
      content = content.replace(/ inline-flex items-center gap-1\.5/g, '');
      
      // Remove the SVG icon block entirely
      const svgBlock = /\s*<svg class="w-4 h-4 text-blue-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2\.5" d="M19\.428 15\.428a2 2 0 00-1\.022-\.547l-2\.387-\.477a6 6 0 00-3\.86\.517l-\.318\.158a6 6 0 01-3\.86\.517L6\.05 15\.21a2 2 0 00-1\.806\.547M8 4h8l-1 1v5\.172a2 2 0 00\.586 1\.414l5 5c1\.26 1\.26\.367 3\.414-1\.415 3\.414H4\.828c-1\.782 0-2\.674-2\.154-1\.414-3\.414l5-5A2 2 0 009 10\.172V5L8 4z"><\/path><\/svg>\s*/g;
      
      content = content.replace(svgBlock, ' ');
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Removed icon from Research Hub link in ${file}`);
      }
    }
  }
}

console.log("Removing flask icon from Research Hub links...");
processDir(process.cwd());
console.log("Done!");
