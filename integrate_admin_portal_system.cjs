const fs = require('fs');
const path = require('path');

const workspaceDir = process.cwd();

// 1. Add Dynamic Research Hydration to src/main.js
const mainJsPath = path.join(workspaceDir, 'src', 'main.js');
if (fs.existsSync(mainJsPath)) {
  let mainJs = fs.readFileSync(mainJsPath, 'utf8');

  const hydrationCode = `
/* ==========================================================================
   Dynamic Research & Publication Hydration from Admin Portal
   ========================================================================== */
function initDynamicResearchHydration() {
  try {
    const rawPubs = localStorage.getItem('cmac_publications');
    if (rawPubs) {
      const pubs = JSON.parse(rawPubs);
      const pubContainer = document.querySelector('.publications-list-container, #publications .space-y-6, main .space-y-6');
      
      // If on publications or research-hub page and custom publications exist
      if (pubContainer && Array.isArray(pubs) && pubs.length > 3) {
        // Prepend custom added publications to the top
        const newPubs = pubs.slice(3); // extra publications added via admin
        newPubs.forEach(pub => {
          const card = document.createElement('div');
          card.className = 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-emerald-400 transition-all';
          card.innerHTML = \`
            <div class="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div class="space-y-2">
                <span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 uppercase tracking-wider">\${pub.category || 'Medical AI'}</span>
                <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">\${pub.title}</h3>
                <p class="text-xs text-slate-600 dark:text-slate-300 font-medium">\${pub.authors}</p>
                <p class="text-xs text-slate-500 italic">\${pub.journal} (\${pub.year})</p>
                <div class="flex flex-wrap gap-1.5 pt-2">
                  \${(pub.tags || []).map(t => \`<span class="px-2 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">\${t}</span>\`).join('')}
                </div>
              </div>
              <div class="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                \${pub.doi_url ? \`<a href="\${pub.doi_url}" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-none text-center px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white text-xs font-bold rounded-xl transition-all border border-blue-200/60 shadow-2xs">View DOI ↗</a>\` : ''}
                \${pub.pdf_url ? \`<a href="\${pub.pdf_url}" target="_blank" rel="noopener noreferrer" class="flex-1 sm:flex-none text-center px-4 py-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white text-xs font-bold rounded-xl transition-all border border-emerald-200/60 shadow-2xs">Full Paper ↗</a>\` : ''}
              </div>
            </div>
          \`;
          if (!pubContainer.querySelector(\`[data-pub-id="\${pub.id}"]\`)) {
            card.setAttribute('data-pub-id', pub.id);
            pubContainer.prepend(card);
          }
        });
      }
    }
  } catch (e) {
    console.warn('Hydration skipped', e);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initDynamicResearchHydration();
});
`;

  if (!mainJs.includes('initDynamicResearchHydration')) {
    mainJs += hydrationCode;
    fs.writeFileSync(mainJsPath, mainJs, 'utf8');
    console.log("Added dynamic research hydration to src/main.js");
  }
}

// 2. Add Admin Portal link in footers under Support & Legal across HTML files
function processHtmlFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  if (!content.includes('href="/admin.html"')) {
    content = content.replace(
      /(<li><a href="\/mentorship\.html" class="hover:text-emerald-400 transition-colors">Mentorship<\/a><\/li>)/g,
      `$1\n              <li><a href="/admin.html" class="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1"><span class="text-[10px]">🔒</span> Admin Portal</a></li>`
    );
  }

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Added Admin Portal footer link in ${path.basename(filePath)}`);
  }
}

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist' && file !== '.gemini') {
        processDir(fullPath);
      }
    } else if (fullPath.endsWith('.html')) {
      processHtmlFile(fullPath);
    }
  }
}

processDir(workspaceDir);
console.log("Successfully integrated Admin Portal suite!");
