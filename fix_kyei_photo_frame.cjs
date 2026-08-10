const fs = require('fs');
const path = require('path');

const leadershipPath = path.join(process.cwd(), 'leadership.html');
let content = fs.readFileSync(leadershipPath, 'utf8');

// Update top grid photo frames for all 3 cards for uniform high-res framing
content = content.replace(
  /<a href="#director-profile" class="w-40 h-48 mb-6 rounded-xl overflow-hidden shadow-sm border border-slate-200 block group-hover:opacity-95 transition-opacity">/g,
  '<a href="#director-profile" class="w-44 h-52 mb-6 rounded-2xl overflow-hidden shadow-sm border border-slate-200 block group-hover:opacity-95 transition-opacity bg-slate-100">'
);

content = content.replace(
  /<a href="#deputy-director-profile" class="w-40 h-48 mb-6 rounded-xl overflow-hidden shadow-sm border border-slate-200 block group-hover:opacity-95 transition-opacity">/g,
  '<a href="#deputy-director-profile" class="w-44 h-52 mb-6 rounded-2xl overflow-hidden shadow-sm border border-slate-200 block group-hover:opacity-95 transition-opacity bg-slate-100">'
);

content = content.replace(
  /<a href="#kyei-profile" class="w-40 h-48 mb-6 rounded-xl overflow-hidden shadow-sm border border-slate-200 block group-hover:opacity-95 transition-opacity">[\s\S]*?<img src="\/emmanuel-kyei\.jpeg" alt="Mr\. Emmanuel Akwah Kyei"[\s\S]*?<\/a>/,
  `<a href="#kyei-profile" class="w-44 h-52 mb-6 rounded-2xl overflow-hidden shadow-sm border border-slate-200 block group-hover:opacity-95 transition-opacity bg-slate-100">
              <img src="/emmanuel-kyei.jpeg" alt="Mr. Emmanuel Akwah Kyei"
                class="w-full h-full object-cover object-[center_55%] scale-110" />
            </a>`
);

// Update detailed profile image for Emmanuel Kyei
content = content.replace(
  /<div\s+class="w-full max-w-xs rounded-2xl overflow-hidden shadow-md border border-emerald-200 bg-slate-900 mb-4">\s*<img src="\/emmanuel-kyei\.jpeg" alt="Mr\. Emmanuel Akwah Kyei"\s*class="w-full h-auto object-cover object-top" \/>\s*<\/div>/,
  `<div class="w-full max-w-xs aspect-[4/5] rounded-2xl overflow-hidden shadow-md border border-emerald-200 bg-slate-900 mb-4">
                <img src="/emmanuel-kyei.jpeg" alt="Mr. Emmanuel Akwah Kyei"
                  class="w-full h-full object-cover object-[center_55%] scale-110" />
              </div>`
);

fs.writeFileSync(leadershipPath, content, 'utf8');
console.log("Successfully adjusted Mr. Emmanuel Akwah Kyei's photo framing!");
