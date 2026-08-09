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
      
      // Inject Back to Top button before </body> if it doesn't already exist
      if (!content.includes('id="backToTopBtn"')) {
        const btnHtml = `
  <!-- Back to Top Button -->
  <button id="backToTopBtn" aria-label="Back to top"
    class="fixed bottom-6 right-6 p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl opacity-0 pointer-events-none transform translate-y-8 transition-all duration-300 z-[60] flex items-center justify-center">
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
    </svg>
  </button>
</body>`;
        content = content.replace(/<\/body>/, btnHtml);
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Added Back to Top button in ${file}`);
      }
    }
  }
}

// 1. Modify JS
const jsPath = path.join(process.cwd(), 'src', 'main.js');
if (fs.existsSync(jsPath)) {
  let js = fs.readFileSync(jsPath, 'utf8');
  if (!js.includes('initBackToTop()')) {
    const bttLogic = `\n
/* ==========================================================================
   Back to Top Button Logic
   ========================================================================== */
function initBackToTop() {
  const bttBtn = document.getElementById('backToTopBtn');
  if (!bttBtn) return;

  // Show or hide button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      bttBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-8');
      bttBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
    } else {
      bttBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-8');
      bttBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    }
  });

  // Scroll to top smoothly when clicked
  bttBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}\n`;

    // Add function definition
    js += bttLogic;
    
    // Call it inside DOMContentLoaded
    if (js.includes("document.addEventListener('DOMContentLoaded', () => {")) {
      js = js.replace("document.addEventListener('DOMContentLoaded', () => {", "document.addEventListener('DOMContentLoaded', () => {\n  initBackToTop();");
    } else {
       js += `\ndocument.addEventListener('DOMContentLoaded', initBackToTop);\n`;
    }

    fs.writeFileSync(jsPath, js, 'utf8');
    console.log("Added JS logic for Back to Top Button");
  }
}

// Execute
processDir(process.cwd());
console.log("Back to Top feature injected successfully!");
