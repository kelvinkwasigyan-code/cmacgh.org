const fs = require('fs');
const path = require('path');

const aboutSectionFullHTML = `          <!-- OUR STORY TEXT (Right side) -->
          <div class="order-1 lg:order-2">
            <span class="inline-block mb-2 text-sm sm:text-base font-black text-emerald-700 uppercase tracking-widest bg-emerald-50/50 px-4 py-1.5 rounded-full border border-emerald-100/50">Our Story</span>
            <h2 class="text-4xl font-extrabold text-slate-900 mt-2 mb-6 leading-tight">Why C-MAC Ghana Exists</h2>
            <p class="text-slate-600 text-lg leading-relaxed mb-5">
              We founded C-MAC because we saw Africa being left behind in the global AI race. While artificial
              intelligence is moving at light speed in other parts of the world, the specific needs of our continent are
              being ignored and its data is being underutilized. We decided to change that narrative from within.
            </p>
            <p class="text-slate-600 text-lg leading-relaxed mb-5">
              C-MAC was established to ensure that the AI revolution is powered by African data and engineered by
              African minds. We recognized that if we did not build our own systems, we would remain consumers of
              technology that was not designed for us.
            </p>
            <p class="text-slate-600 text-lg leading-relaxed mb-8">
              We are moving Africa from the sidelines to the centre of the AI era, creating tools that directly improve
              the lives of farmers and healthcare providers while ensuring our students are the ones writing the code
              for tomorrow.
            </p>

            <blockquote class="border-l-4 border-emerald-500 pl-5 italic text-slate-800 font-semibold text-xl">
              "Building African solutions with African intelligence"
            </blockquote>
          </div>
        </div>

        <!-- BLOCK 3: OUR PURPOSE (Aim, Mission & Vision) -->
        <div class="mt-16 relative">
          <!-- Glassmorphism underlying blob -->
          <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/15 via-blue-500/15 to-indigo-500/15 blur-3xl rounded-3xl -z-10">
          </div>

          <div class="text-center max-w-3xl mx-auto mb-8 relative z-10">
            <span class="text-xs font-bold text-blue-700 uppercase tracking-widest block mb-1.5">Institutional Framework</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Our Aim, Mission &amp; Vision
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
            <!-- Aim -->
            <div
              class="bg-gradient-to-br from-slate-900/85 via-slate-900/65 to-emerald-950/75 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-emerald-500/30 shadow-xl hover:shadow-emerald-500/20 hover:border-emerald-400/60 hover:-translate-y-1 transition-all group flex flex-col relative overflow-hidden">
              <!-- Decorative glow -->
              <div
                class="absolute -top-12 -right-12 w-28 h-28 bg-emerald-500/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              </div>

              <div
                class="relative w-10 h-10 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center text-lg mb-3 border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:border-emerald-500 group-hover:text-white transition-all shadow-sm shrink-0">
                🎯
              </div>
              <h3 class="relative font-bold text-lg text-white mb-2">Our Aim</h3>
              <p class="relative text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 flex-grow">
                To build the technological backbone for Ghana and Africa by deploying intelligent systems that maximize medical accuracy and agricultural output. Turning complex research into practical, scalable products that save lives and secure food sources.
              </p>
              <ul class="relative space-y-2">
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Create self-sustaining innovation ecosystem</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Democratize access to advanced computing tools</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Translate lab innovation to real-world impact</span>
                </li>
              </ul>
            </div>

            <!-- Mission -->
            <div
              class="bg-gradient-to-br from-slate-900/85 via-slate-900/65 to-blue-950/75 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-sky-400/30 shadow-xl hover:shadow-sky-500/20 hover:border-sky-400/60 hover:-translate-y-1 transition-all group flex flex-col relative overflow-hidden">
              <!-- Decorative glow -->
              <div
                class="absolute -top-12 -right-12 w-28 h-28 bg-sky-500/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              </div>

              <div
                class="relative w-10 h-10 bg-sky-500/20 text-sky-400 rounded-xl flex items-center justify-center text-lg mb-3 border border-sky-500/30 group-hover:bg-sky-500 group-hover:border-sky-500 group-hover:text-white transition-all shadow-sm shrink-0">
                🚀
              </div>
              <h3 class="relative font-bold text-lg text-white mb-2">Our Mission</h3>
              <p class="relative text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 flex-grow">
                To ship cutting-edge AI solutions built for the African context and provide direct mentorship to university students, scaling a workforce equipped to sustain African medical and agro computing.
              </p>
              <ul class="relative space-y-2">
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-sky-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Build robust software and hardware solutions</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-sky-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Foster community of thinkers and builders</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-sky-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Transition students to professional excellence</span>
                </li>
              </ul>
            </div>

            <!-- Vision -->
            <div
              class="bg-gradient-to-br from-slate-900/85 via-slate-900/65 to-indigo-950/75 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-indigo-400/30 shadow-xl hover:shadow-indigo-500/20 hover:border-indigo-400/60 hover:-translate-y-1 transition-all group flex flex-col relative overflow-hidden">
              <!-- Decorative glow -->
              <div
                class="absolute -top-12 -right-12 w-28 h-28 bg-indigo-500/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              </div>

              <div
                class="relative w-10 h-10 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center text-lg mb-3 border border-indigo-500/30 group-hover:bg-indigo-500 group-hover:border-indigo-500 group-hover:text-white transition-all shadow-sm shrink-0">
                👁️
              </div>
              <h3 class="relative font-bold text-lg text-white mb-2">Our Vision</h3>
              <p class="relative text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 flex-grow">
                To be the primary engine of AI innovation in Africa, recognized for transforming the continent through bold technology, ethical computing, and local empowerment.
              </p>
              <ul class="relative space-y-2">
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-indigo-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Power healthcare and agriculture with AI</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-indigo-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Make Africa a global leader in ethical computing</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <div
                    class="w-4 h-4 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-indigo-500/40 transition-colors">
                    <svg class="w-2.5 h-2.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-xs sm:text-sm text-slate-200 font-medium">Cultivate world-class talent locally</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CORE STRATEGIC MANDATES SECTION -->
    <section id="mandate" class="py-12 sm:py-24 relative border-y border-slate-200 bg-[url('/hero-image2.jpg')] bg-cover bg-center bg-fixed z-10 reveal">
      
      <!-- Overlay -->
      <div class="absolute inset-0 bg-slate-50/20 backdrop-blur-[1px]"></div>`;

const indexPath = path.join(process.cwd(), 'index.html');
let content = fs.readFileSync(indexPath, 'utf8');

const targetRegex = /<!-- OUR STORY TEXT \(Right side\) -->[\s\S]*?<!-- Overlay -->\s*<div class="absolute inset-0 bg-slate-50\/20 backdrop-blur-\[1px\]"><\/div>/;

if (targetRegex.test(content)) {
  content = content.replace(targetRegex, aboutSectionFullHTML);
  fs.writeFileSync(indexPath, content, 'utf8');
  console.log("Successfully inserted compact, transparent gradient Aim/Mission/Vision cards!");
} else {
  console.error("Target regex did not match in index.html");
}
