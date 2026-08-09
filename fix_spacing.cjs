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
      
      // Use negative lookbehind to avoid replacing already responsive classes
      // e.g., avoids replacing `lg:px-12` or `sm:py-24`
      const regex = /(?<!(sm:|md:|lg:|xl:|2xl:))(py-24|py-16|px-12|p-12|gap-16|gap-12)\b/g;
      
      content = content.replace(regex, (match) => {
          switch(match) {
              case 'py-24': return 'py-12 sm:py-24';
              case 'py-16': return 'py-8 sm:py-16';
              case 'px-12': return 'px-4 sm:px-12';
              case 'p-12': return 'p-6 sm:p-12';
              case 'gap-16': return 'gap-8 sm:gap-16';
              case 'gap-12': return 'gap-6 sm:gap-12';
              default: return match;
          }
      });
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated spacing in ${file}`);
      }
    }
  }
}

console.log("Making padding and gaps responsive for mobile...");
processDir(process.cwd());
console.log("Done!");
