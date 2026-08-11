const fs = require('fs');
const path = require('path');

const adminHtmlPath = 'c:\\Users\\isaac\\Desktop\\cmacgh.org\\admin.html';
const adminJsPath = 'c:\\Users\\isaac\\Desktop\\cmacgh.org\\src\\admin.js';

function processFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove the <style> block from admin.html
  content = content.replace(/<style>[\s\S]*?<\/style>/g, '');

  // Update body class
  content = content.replace(/class="light-mesh-bg[^"]*"/g, 'class="bg-slate-50 text-slate-800 min-h-screen antialiased flex flex-col font-sans selection:bg-emerald-500 selection:text-white relative"');

  // Remove ambient light blobs
  content = content.replace(/<!-- AMBIENT LIGHT BLOBS -->[\s\S]*?<\/div>/g, '');

  // Global replacements for glass CSS
  content = content.replace(/\blight-glass-modal\b/g, 'bg-white border border-slate-200 shadow-sm');
  content = content.replace(/\blight-glass-panel\b/g, 'bg-white border border-slate-200 shadow-sm');
  content = content.replace(/\blight-glass-panel-hover\b/g, 'hover:border-emerald-300 hover:shadow-md');
  content = content.replace(/\blight-glass-input\b/g, 'bg-white border border-slate-200 shadow-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20');

  // Replace rounded-3xl with rounded-xl
  content = content.replace(/\brounded-3xl\b/g, 'rounded-xl');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Processed ${path.basename(filePath)}`);
}

processFile(adminHtmlPath);
processFile(adminJsPath);
