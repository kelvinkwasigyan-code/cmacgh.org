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
      
      const footerRegex = /<footer[\s\S]*?<\/footer>/;
      
      const newContent = content.replace(footerRegex, (footer) => {
        return footer
          .replace(/py-6 sm:py-8/g, 'py-3 sm:py-8')
          .replace(/gap-6 sm:gap-8/g, 'gap-4 sm:gap-8')
          .replace(/mb-6/g, 'mb-3 sm:mb-6')
          .replace(/gap-3/g, 'gap-2 sm:gap-3')
          .replace(/mb-4 sm:mb-6/g, 'mb-2 sm:mb-6')
          .replace(/space-y-2\.5/g, 'space-y-1.5 sm:space-y-2.5')
          .replace(/mb-2\.5/g, 'mb-1.5 sm:mb-2.5')
          .replace(/w-8 h-8/g, 'w-6 h-6 sm:w-8 sm:h-8');
      });
      
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log(`Compacted footer in ${file}`);
      }
    }
  }
}

console.log("Compacting footer spacing on mobile...");
processDir(process.cwd());
console.log("Done!");
