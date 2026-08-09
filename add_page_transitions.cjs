const fs = require('fs');
const path = require('path');

const cssPath = path.join(process.cwd(), 'src', 'style.css');
if (fs.existsSync(cssPath)) {
  let css = fs.readFileSync(cssPath, 'utf8');
  if (!css.includes('pageFadeIn')) {
    css += `\n
/* SMOOTH PAGE TRANSITIONS */
body {
  animation: pageFadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes pageFadeIn {
  0% { 
    opacity: 0; 
    transform: translateY(15px); 
  }
  100% { 
    opacity: 1; 
    transform: translateY(0); 
  }
}
`;
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log("Added smooth page transition CSS!");
  }
}
