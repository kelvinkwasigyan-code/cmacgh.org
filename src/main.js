// Global helper for top utility bar dropdowns (Email & Call Us)
window.toggleTopDropdown = function (menuId) {
  const targetMenu = document.getElementById(menuId);
  if (!targetMenu) return;
  const isHidden = targetMenu.classList.contains('hidden');
  document.querySelectorAll('.top-dropdown-menu').forEach(d => d.classList.add('hidden'));
  if (isHidden) {
    targetMenu.classList.remove('hidden');
  }
};

/**
 * C-MAC Ghana - Centre for Medical and Agro Computing
 * Main Application Logic (Vite Module)
 */

import './style.css';
import { inject } from '@vercel/analytics';
import { supabase } from './supabase.js';

// Initialize Vercel Analytics
inject();

// PWA Install Logic
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent the mini-infobar from appearing on mobile
  e.preventDefault();
  // Stash the event so it can be triggered later.
  deferredPrompt = e;
  
  // If user is on the admin page, trigger it automatically or make the button available
  if (window.location.pathname.includes('/admin.html')) {
    // Optionally trigger immediately on admin page for mobile users
    // deferredPrompt.prompt();
  }

  // Bind to any install buttons (e.g. in footer)
  const installButtons = document.querySelectorAll('.pwa-install-btn');
  installButtons.forEach(btn => {
    btn.style.display = 'block'; // Show button if it was hidden
    btn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          console.log('User accepted the A2HS prompt');
        } else {
          console.log('User dismissed the A2HS prompt');
        }
        deferredPrompt = null;
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  initBackToTop();
  initScrollReveal();
  initHeroCarousel();
  initNavigation();
  initPillarTabs();
  initMetricCounters();
  initSimulator();
  initContactForm();
  initMobileMenu();
  initMentorshipForm();
  initResearchHub();
  initCitationModal();
  initActiveNav();
  initVideoAutoplay();
  initCardSlideshow();
  loadAnnouncements();
});

/* ==========================================================================
   Marquee Announcements (Dynamic from Supabase)
   ========================================================================== */
async function loadAnnouncements() {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  // Fallback items if Supabase is unavailable
  const fallbackItems = [
    {
      text: '🚀 C-MAC Ghana Mentorship Programme 2026 is now open — apply today!',
      link_text: 'Apply Now',
      link_url: '/mentorship.html'
    },
    {
      text: '🌱 New: AI-driven soil moisture telemetry research for Ghanaian smallholder farms.',
      link_text: 'Read More',
      link_url: '/#research'
    },
    {
      text: '🏥 Breakthrough: Deep learning screening for pediatric anemia using conjunctival imaging.',
      link_text: 'Learn More',
      link_url: '/#research'
    },
    {
      text: '📢 C-MAC Ghana is accepting collaboration proposals for the 2026 research cycle.',
      link_text: 'Contact Us',
      link_url: '/#contact'
    }
  ];

  function renderMarqueeItems(items) {
    function buildItem(item) {
      const sep = `<span class="inline-block mx-6 text-emerald-600/50 select-none">●</span>`;
      const linkHtml = item.link_text && item.link_url
        ? `<a href="${item.link_url}"
              class="ml-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700/60 hover:bg-emerald-600 text-emerald-100 text-[10px] font-bold uppercase tracking-wide transition-colors"
              >${item.link_text} →</a>`
        : '';
      return `<span class="inline-flex items-center text-emerald-100 text-[11px] font-medium">${item.text}${linkHtml}</span>${sep}`;
    }

    const singlePass = items.map(buildItem).join('');
    track.innerHTML = singlePass + singlePass;
  }

  // 1. Immediate static rendering shell/fallback (instant UI paint)
  renderMarqueeItems(fallbackItems);

  // 2. Non-blocking asynchronous remote data fetch
  const scheduleTask = window.requestIdleCallback || ((cb) => setTimeout(cb, 0));
  scheduleTask(async () => {
    try {
      const { data, error } = await supabase
        .from('marquee_announcements')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        renderMarqueeItems(data);
      }
    } catch (err) {
      console.warn('loadAnnouncements: using fallback items', err);
    }
  });
}


/* ==========================================================================
   Navigation & Sticky Header
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('siteNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      // Scrollspy
      let currentSectionId = '';
      const scrollPos = window.scrollY + 120;

      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentSectionId = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
      scrollTicking = false;
    });
  }, { passive: true });
}

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileToggleBtn');
  const closeBtn = document.getElementById('mobileCloseBtn');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('mobileDrawerOverlay');

  if (!toggleBtn || !drawer) return;

  function toggleMenu(forceState) {
    const isOpening = forceState !== undefined ? forceState : drawer.classList.contains('translate-x-full');

    if (isOpening) {
      drawer.scrollTop = 0;
      drawer.classList.remove('translate-x-full');
      drawer.classList.add('translate-x-0');
      if (overlay) {
        overlay.classList.remove('opacity-0', 'pointer-events-none');
        overlay.classList.add('opacity-100', 'pointer-events-auto');
      }
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      drawer.classList.remove('translate-x-0');
      drawer.classList.add('translate-x-full');
      if (overlay) {
        overlay.classList.remove('opacity-100', 'pointer-events-auto');
        overlay.classList.add('opacity-0', 'pointer-events-none');
      }
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  }

  toggleBtn.addEventListener('click', () => toggleMenu());
  if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));
  if (overlay) {
    overlay.addEventListener('click', () => toggleMenu(false));
    overlay.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  }

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });
}

/* ==========================================================================
   Pillars of Excellence Tabs (Medical vs Agro)
   ========================================================================== */
function initPillarTabs() {
  const tabButtons = document.querySelectorAll('.pillar-tab-btn');
  const panes = document.querySelectorAll('.pillar-content-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabButtons.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      if (targetId) {
        const activePane = document.getElementById(targetId);
        if (activePane) {
          activePane.classList.add('active');
        }
      }
    });
  });
}

/* ==========================================================================
   Animated Numeric Counters
   ========================================================================== */
function initMetricCounters() {
  const counters = document.querySelectorAll('.counter-val');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = parseFloat(counter.getAttribute('data-target') || '0');
          const prefix = counter.getAttribute('data-prefix') || '';
          const suffix = counter.getAttribute('data-suffix') || '';
          const isDecimal = target % 1 !== 0;
          const duration = 2000;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = (target * easeProgress);

            counter.textContent = prefix + (isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal)) + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
            }
          }

          requestAnimationFrame(updateCounter);
        });
      }
    });
  }, { threshold: 0.25 });

  const metricsSection = document.getElementById('impact');
  if (metricsSection) {
    observer.observe(metricsSection);
  }
}

/* ==========================================================================
   Interactive Computational Simulator (Pipeline Sandbox)
   ========================================================================== */
function initSimulator() {
  const modeSelect = document.getElementById('simPipelineMode');
  const computeCores = document.getElementById('simCores');
  const coresDisplay = document.getElementById('coresValDisplay');
  const runBtn = document.getElementById('simRunBtn');
  const terminal = document.getElementById('simTerminalLogs');
  const metricLatency = document.getElementById('simMetricLatency');
  const metricThroughput = document.getElementById('simMetricThroughput');
  const metricAccuracy = document.getElementById('simMetricAccuracy');

  if (!runBtn || !terminal) return;

  if (computeCores && coresDisplay) {
    computeCores.addEventListener('input', (e) => {
      const target = e.target;
      coresDisplay.textContent = `${target.value} HPC Nodes`;
    });
  }

  const simulationPresets = {
    genomic: {
      name: "DeepVariant 100k Pathogen Genomic Screening",
      steps: [
        "Ingesting FASTQ paired-end reads (12.8 GB)...",
        "Aligning reads to GRCh38 / Pan-genome reference via BWA-MEM2...",
        "Executing GPU-accelerated GATK HaplotypeCaller variant calling...",
        "Applying Convolutional Neural Filter for Indel & SNP validation...",
        "Calculated 3,412 high-confidence pathogenic biomarkers across cohorts."
      ],
      latency: "42 ms",
      throughput: "14.2k seq/s",
      accuracy: "99.8%"
    },
    satellite: {
      name: "Sentinel-2 Multi-Spectral Crop Stress Classifier",
      steps: [
        "Acquiring Sentinel-2 Level-2A surface reflectance tiles (10m res)...",
        "Computing NDVI, NDRE, and Chlorophyll Red Edge indices...",
        "Feeding spatio-temporal Vision Transformer (ViT-H/16)...",
        "Segmenting early-stage cassava mosaic disease & moisture stress...",
        "Generated geo-tagged stress heatmap with 94.6% field validation."
      ],
      latency: "68 ms",
      throughput: "3,850 ha/s",
      accuracy: "97.4%"
    },
    epidemic: {
      name: "Stochastic Spatial Epidemic Transmission Forecaster",
      steps: [
        "Pulling real-time clinical syndromic surveillance telemetry...",
        "Calibrating Bayesian SEIR compartment differential equations...",
        "Simulating 10,000 Monte Carlo vector mobility pathways...",
        "Estimating basic reproduction number R0 = 1.34 (95% CI: 1.21-1.48)...",
        "Generated 30-day intervention mitigation containment scenarios."
      ],
      latency: "115 ms",
      throughput: "8.9k iter/s",
      accuracy: "98.1%"
    }
  };

  runBtn.addEventListener('click', () => {
    const selectedMode = modeSelect ? modeSelect.value : 'genomic';
    const preset = simulationPresets[selectedMode] || simulationPresets.genomic;

    runBtn.disabled = true;
    runBtn.innerHTML = `
      <svg class="spin-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="10"/>
      </svg>
      Processing HPC Pipeline...
    `;

    terminal.innerHTML = `<div class="log-line"><span class="log-timestamp">[00:00.00]</span> Initializing C-MAC Ghana Distributed Cluster...</div>`;

    preset.steps.forEach((stepText, index) => {
      setTimeout(() => {
        const timeSec = ((index + 1) * 0.45).toFixed(2);
        const logLine = document.createElement('div');
        logLine.className = 'log-line';
        logLine.innerHTML = `<span class="log-timestamp">[00:0${timeSec}]</span> ${stepText}`;
        terminal.appendChild(logLine);
        terminal.scrollTop = terminal.scrollHeight;

        if (index === preset.steps.length - 1) {
          runBtn.disabled = false;
          runBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            Execute Computational Pipeline
          `;

          if (metricLatency) metricLatency.textContent = preset.latency;
          if (metricThroughput) metricThroughput.textContent = preset.throughput;
          if (metricAccuracy) metricAccuracy.textContent = preset.accuracy;

          const finishLine = document.createElement('div');
          finishLine.className = 'log-line';
          finishLine.style.color = '#34d399';
          finishLine.innerHTML = `<span class="log-timestamp">[SUCCESS]</span> Pipeline Execution Complete. Artifacts indexed to C-MAC Data Lake.`;
          terminal.appendChild(finishLine);
          terminal.scrollTop = terminal.scrollHeight;
        }
      }, (index + 1) * 550);
    });
  });
}

/* ==========================================================================
   Contact & Collaboration Form Submission & Toast Alert
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('cmacContactForm');
  const toast = document.getElementById('toastNotification');
  const toastText = document.getElementById('toastMessageText');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const categoryInput = document.getElementById('contactCategory');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');
    const submitBtn = form.querySelector('button[type="submit"]');

    if (!nameInput?.value.trim() || !emailInput?.value.trim() || !messageInput?.value.trim()) {
      showToast('Please complete all required fields.', false);
      return;
    }

    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="spin-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="10"/>
        </svg>
        Transmitting Inquiry...
      `;
    }

    try {
      const payload = {
        form_type: 'support',
        sender_name: nameInput.value.trim(),
        sender_email: emailInput.value.trim(),
        subject_or_program: (categoryInput?.value || '') + (subjectInput?.value ? ` - ${subjectInput.value}` : ''),
        message: messageInput.value.trim()
      };

      const { error } = await supabase.from('form_submissions').insert([payload]);

      if (error) throw error;

      // Trigger email notification
      await fetch('/api/send-form-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(e => console.warn('Notification error:', e));

      form.reset();
      showToast(`Thank you, ${payload.sender_name}! Your message has been sent.`);
    } catch (err) {
      console.error(err);
      showToast('Error sending inquiry. Please try again or email us directly.', false);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  });

  function showToast(message, isSuccess = true) {
    if (!toast) return;
    if (toastText) toastText.textContent = message;
    toast.style.borderColor = isSuccess ? 'var(--agro-primary)' : '#ef4444';
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 5000);
  }
}

/* ==========================================================================
   Mentorship Form Submission
   ========================================================================== */
function initMentorshipForm() {
  const form = document.getElementById('mentorship-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('mentorshipName');
    const emailInput = document.getElementById('mentorshipEmail');
    const institutionInput = document.getElementById('mentorshipInstitution');
    const trackInput = document.getElementById('mentorshipTrack');
    const statementInput = document.getElementById('mentorshipStatement');
    const submitBtn = form.querySelector('button[type="submit"]');

    if (!nameInput || !emailInput || !institutionInput || !trackInput || !statementInput) return;

    const originalBtnHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `Submitting...`;

    try {
      const payload = {
        form_type: 'mentorship',
        sender_name: nameInput.value.trim(),
        sender_email: emailInput.value.trim(),
        subject_or_program: (trackInput?.value || '') + (institutionInput?.value ? ` - ${institutionInput.value}` : ''),
        message: statementInput.value.trim()
      };

      const { error } = await supabase.from('form_submissions').insert([payload]);

      if (error) throw error;

      // Trigger email notification
      await fetch('/api/send-form-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(e => console.warn('Notification error:', e));

      form.innerHTML = `
        <div class="text-center py-8">
          <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          </div>
          <h4 class="text-xl font-bold text-slate-900 mb-2">Application Received!</h4>
          <p class="text-slate-600 text-sm">Thank you, ${nameInput.value.trim()}! We will review your application and contact you soon.</p>
        </div>
      `;
    } catch (err) {
      console.error(err);
      alert('Error submitting application. Please try again.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }
  });
}

/* ==========================================================================
   Research Hub (Search & Filter)
   ========================================================================== */
function initResearchHub() {
  const searchInput = document.getElementById('research-search');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const researchCards = document.querySelectorAll('.research-card');
  const noResults = document.getElementById('no-results');

  if (!searchInput || !filterButtons.length || !researchCards.length) return;

  let currentCategory = 'all';
  let currentSearchQuery = '';

  function filterCards() {
    let visibleCount = 0;

    researchCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const title = (card.getAttribute('data-title') || '').toLowerCase();
      const desc = (card.getAttribute('data-desc') || '').toLowerCase();

      const categoryMatch = currentCategory === 'all' || category === currentCategory;
      const searchMatch = currentSearchQuery === '' || title.includes(currentSearchQuery) || desc.includes(currentSearchQuery);

      if (categoryMatch && searchMatch) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (noResults) {
      if (visibleCount === 0) {
        noResults.classList.remove('hidden');
      } else {
        noResults.classList.add('hidden');
      }
    }
  }

  // Filter Buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active styling
      filterButtons.forEach(b => {
        b.classList.remove('active-filter', 'bg-emerald-600', 'text-white');
        b.classList.add('bg-white', 'text-slate-700');
      });

      btn.classList.remove('bg-white', 'text-slate-700');
      btn.classList.add('active-filter', 'bg-emerald-600', 'text-white');

      currentCategory = btn.getAttribute('data-category');
      filterCards();
    });
  });

  // Search Input
  searchInput.addEventListener('input', (e) => {
    currentSearchQuery = e.target.value.toLowerCase().trim();
    filterCards();
  });
}

/* ==========================================================================
   Hero Carousel Logic
   ========================================================================== */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');

  if (slides.length === 0) return;

  let currentSlide = 0;
  let autoSlideTimer = null;

  /**
   * Lazy-load a slide's background image from its data-bg attribute.
   * Only fires once per slide (sets the inline style, removes the marker class).
   */
  function loadSlideBg(slide) {
    const bgEl = slide.querySelector('.hero-lazy-bg');
    if (!bgEl) return;
    const url = bgEl.getAttribute('data-bg');
    if (url && !bgEl.style.backgroundImage) {
      bgEl.style.backgroundImage = `url('${url}')`;
    }
  }

  function showSlide(index) {
    slides.forEach((slide, idx) => {
      if (idx === index) {
        // Load this slide's bg image on first display
        loadSlideBg(slide);
        slide.classList.remove('opacity-0', 'pointer-events-none', 'z-0');
        slide.classList.add('opacity-100', 'z-10');
      } else {
        slide.classList.remove('opacity-100', 'z-10');
        slide.classList.add('opacity-0', 'pointer-events-none', 'z-0');
      }
    });

    // Prefetch the NEXT slide's image so it's ready when the carousel advances
    const nextIndex = (index + 1) % slides.length;
    loadSlideBg(slides[nextIndex]);

    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.remove('bg-white/30');
        dot.classList.add('bg-white', 'w-6');
      } else {
        dot.classList.remove('bg-white', 'w-6');
        dot.classList.add('bg-white/30');
      }
    });

    currentSlide = index;
  }

  function nextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
  }

  function prevSlide() {
    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoSlideTimer = setInterval(nextSlide, 6000); // Transitions every 6 seconds
  }

  function stopAutoPlay() {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
  }

  // Event Listeners
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoPlay();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      startAutoPlay();
    });
  });

  // Pause auto-play when hovering over carousel
  const heroSection = document.getElementById('home');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopAutoPlay);
    heroSection.addEventListener('mouseleave', startAutoPlay);

    // Mobile Touch Swipe Support (ignores vertical scrolling)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    heroSection.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    heroSection.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].clientX;
      touchEndY = e.changedTouches[0].clientY;
      handleSwipe();
    }, { passive: true });

    function handleSwipe() {
      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      // Ensure horizontal swipe intent (must be >50px horizontal and 1.5x more than vertical distance)
      if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
        if (deltaX < 0) {
          nextSlide(); // Swipe Left
        } else {
          prevSlide(); // Swipe Right
        }
        startAutoPlay();
      }
    }
  }

  // Initialize — slide 0 bg is already set via inline style in HTML
  showSlide(0);
  startAutoPlay();
}

/* ==========================================================================
   Citation Modal Controller (BibTeX, APA, IEEE)
   ========================================================================== */
function initCitationModal() {
  const modal = document.getElementById('citation-modal');
  const modalCard = document.getElementById('citation-modal-card');
  const closeBtn = document.getElementById('close-citation-btn');
  const copyBtn = document.getElementById('copy-citation-btn');
  const copyStatus = document.getElementById('copy-status');
  const citationContent = document.getElementById('citation-content');
  const citeTabs = document.querySelectorAll('.cite-tab-btn');
  const citeTriggerBtns = document.querySelectorAll('.cite-paper-btn');

  if (!modal || !citationContent) return;

  let currentPaperData = {
    title: "Application of machine learning approach for iron deficiency anaemia detection in children using conjunctiva images",
    author: "Asare, J. W. et al.",
    journal: "Informatics in Medicine Unlocked",
    year: "2024",
    volume: "45",
    pages: "101452"
  };

  let activeFormat = 'bibtex';

  function getCitations() {
    return {
      bibtex: `@article{asare${currentPaperData.year}anemia,
  title={${currentPaperData.title}},
  author={${currentPaperData.author}},
  journal={${currentPaperData.journal}},
  year={${currentPaperData.year}},
  publisher={Elsevier}
}`,
      apa: `${currentPaperData.author} (${currentPaperData.year}). ${currentPaperData.title}. ${currentPaperData.journal}.`,
      ieee: `${currentPaperData.author}, "${currentPaperData.title}," ${currentPaperData.journal}, ${currentPaperData.year}.`
    };
  }

  function updateCitationText() {
    const citations = getCitations();
    citationContent.textContent = citations[activeFormat] || citations.bibtex;
  }

  function openModal(data) {
    if (data) {
      currentPaperData = { ...currentPaperData, ...data };
    }
    updateCitationText();
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100');
    if (modalCard) {
      modalCard.classList.remove('scale-95');
      modalCard.classList.add('scale-100');
    }
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('opacity-100');
    modal.classList.add('opacity-0', 'pointer-events-none');
    if (modalCard) {
      modalCard.classList.remove('scale-100');
      modalCard.classList.add('scale-95');
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.cite-trigger-btn');
    if (btn) {
      e.preventDefault();
      const title = btn.getAttribute('data-title') || "Application of machine learning approach for iron deficiency anaemia detection";
      const author = btn.getAttribute('data-author') || "Asare, J. W., et al.";
      const journal = btn.getAttribute('data-journal') || "C-MAC Ghana Research Publications";
      const year = btn.getAttribute('data-year') || "2026";
      openModal({ title, author, journal, year });
    }
  });

  citeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      citeTabs.forEach(t => {
        t.classList.remove('bg-white', 'text-blue-700', 'shadow-2xs');
        t.classList.add('hover:text-slate-900');
      });
      tab.classList.remove('hover:text-slate-900');
      tab.classList.add('bg-white', 'text-blue-700', 'shadow-2xs');
      activeFormat = tab.getAttribute('data-format') || 'bibtex';
      updateCitationText();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const textToCopy = citationContent.textContent;
      navigator.clipboard.writeText(textToCopy).then(() => {
        if (copyStatus) {
          copyStatus.classList.remove('opacity-0');
          setTimeout(() => {
            copyStatus.classList.add('opacity-0');
          }, 3000);
        }
      });
    });
  }
}

/* ==========================================================================
   Research Papers Dataset & Open Details Drawer Handler
   ========================================================================== */
const researchPapers = [
  {
    id: 'anemia-cnn',
    title: 'A Hybrid Three-Layer Convolutional Neural Network Architecture for Detecting Anemia Using Clinical Images',
    categoryLabel: 'Medical Computing',
    status: 'VERIFIED',
    date: 'JULY 2026',
    doi: '10.1007/s44196-026-00123-x',
    description: 'Proposing a novel, highly accurate CNN architecture designed for the rapid classification and non-invasive detection of anemia using standard clinical imaging.',
    metrics: [
      { label: 'Accuracy', value: '96.4%' },
      { label: 'Citations', value: '48+' },
      { label: 'Peer Rev.', value: 'Verified' }
    ]
  },
  {
    id: 'predictive-analytics',
    title: 'Predictive Analytics for Health & Disease Progression',
    categoryLabel: 'Medical Analytics',
    status: 'PUBLISHED',
    date: 'JUNE 2026',
    doi: '10.1016/j.jbi.2026.104521',
    description: 'Creating machine learning models to predict disease progression and treatment outcomes in resource-constrained clinics.',
    metrics: [
      { label: 'Model', value: 'XGBoost' },
      { label: 'ROC-AUC', value: '0.94' },
      { label: 'Deploy', value: 'Clinic Cloud' }
    ]
  },
  {
    id: 'health-db',
    title: 'Secure Health Data Infrastructure',
    categoryLabel: 'Systems',
    status: 'DEPLOYED',
    date: 'MAY 2026',
    doi: '10.1109/TCSC.2026.331204',
    description: 'Designing compliant, offline-first database systems for rural health centers.',
    metrics: [
      { label: 'Uptime', value: '99.9%' },
      { label: 'Sync', value: 'Offline 1st' },
      { label: 'Security', value: 'AES-256' }
    ]
  },
  {
    id: 'soil-telemetry',
    title: 'Edge Computing Soil Telemetry Nodes',
    categoryLabel: 'Agro IoT',
    status: 'ACTIVE',
    date: 'APRIL 2026',
    doi: '10.1016/j.compag.2025.108920',
    description: 'Low-power micro-controller hardware nodes deployed for continuous soil moisture and nutrient telemetry.',
    metrics: [
      { label: 'Battery', value: '3+ Years' },
      { label: 'Range', value: '15 km' },
      { label: 'Sensors', value: 'NPK + Moisture' }
    ]
  },
  {
    id: 'cocoa-yield',
    title: 'Satellite Remote Sensing Cocoa Yield Model',
    categoryLabel: 'Agro Vision',
    status: 'VERIFIED',
    date: 'MARCH 2026',
    doi: '10.1080/01431161.2025.210453',
    description: 'Integrating GIS satellite multispectral imagery with ground soil telemetry across Ashanti cocoa belts.',
    metrics: [
      { label: 'Resolution', value: '10m GIS' },
      { label: 'Yield Est.', value: '92% Acc.' },
      { label: 'Region', value: 'Ashanti' }
    ]
  },
  {
    id: 'climate-ai',
    title: 'Micro-Climate Crop Advisory AI Engine',
    categoryLabel: 'Agro AI',
    status: 'LIVE',
    date: 'FEBRUARY 2026',
    doi: '10.1016/j.agsy.2026.103982',
    description: 'AI predictive system translating localized weather patterns into actionable planting schedules for smallholder farmers.',
    metrics: [
      { label: 'Farmers', value: '12,000+' },
      { label: 'Latency', value: '< 200ms' },
      { label: 'Advisory', value: 'SMS / App' }
    ]
  }
];

// Global Citation Modal Trigger
window.openCitationModal = function (paperId) {
  const paper = researchPapers.find(p => p.id === paperId) || researchPapers[0];
  const citeModal = document.getElementById('citation-modal');
  const citationContent = document.getElementById('citation-content');
  if (citeModal && citationContent) {
    citationContent.textContent = `@article{asare2026${paper.id},
  title={${paper.title}},
  author={Asare, J. W., et al.},
  journal={C-MAC Ghana Research Hub},
  year={2026},
  doi={${paper.doi}}
}`;
    citeModal.classList.remove('opacity-0', 'pointer-events-none');
    citeModal.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }
};

// OPEN SLIDE-OUT DRAWER
window.openDetailsDrawer = function (paperId) {
  const paper = researchPapers.find(p => p.id === paperId);
  if (!paper) return;

  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('details-drawer');
  if (!drawer || !backdrop) return;

  // Bind Data
  const catEl = document.getElementById('drawer-category');
  const idEl = document.getElementById('drawer-id');
  const titleEl = document.getElementById('drawer-title');
  const statusEl = document.getElementById('drawer-status');
  const dateEl = document.getElementById('drawer-date');
  const descEl = document.getElementById('drawer-description');
  const doiEl = document.getElementById('drawer-doi');
  const metricsContainer = document.getElementById('drawer-metrics');
  const downloadLink = document.getElementById('drawer-download-link');

  if (catEl) catEl.textContent = paper.categoryLabel;
  if (idEl) idEl.textContent = `ID // ${paper.id.toUpperCase()}`;
  if (titleEl) titleEl.textContent = paper.title;
  if (statusEl) statusEl.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> ${paper.status}`;
  if (dateEl) dateEl.textContent = paper.date || 'AUGUST 2026';
  if (descEl) descEl.textContent = paper.description;
  if (doiEl) doiEl.textContent = `DOI: ${paper.doi}`;
  if (downloadLink) downloadLink.href = 'https://www.researchgate.net/profile/Justice-Williams-Asare';

  // Bind Metrics
  if (metricsContainer && paper.metrics) {
    metricsContainer.innerHTML = paper.metrics.map(m => `
      <div class="flex flex-col bg-white p-2.5 rounded-xl border border-slate-200/60 text-center">
        <span class="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">${m.label}</span>
        <span class="font-bold text-slate-900 text-xs mt-0.5">${m.value}</span>
      </div>
    `).join('');
  }

  // Bind Cite Button inside Drawer
  const citeBtn = document.getElementById('drawer-cite-btn');
  if (citeBtn) {
    citeBtn.onclick = () => {
      closeDetailsDrawer();
      if (window.openCitationModal) {
        window.openCitationModal(paper.id);
      }
    };
  }

  // Slide Drawer In & Darken Backdrop
  backdrop.classList.remove('opacity-0', 'pointer-events-none');
  backdrop.classList.add('opacity-100', 'pointer-events-auto');

  drawer.classList.remove('translate-x-full');
  drawer.classList.add('translate-x-0');

  // Prevent background scrolling while drawer is open
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';
};

// Aliased alias for compatibility
window.openDetailsModal = window.openDetailsDrawer;

// CLOSE SLIDE-OUT DRAWER
function closeDetailsDrawer() {
  const backdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('details-drawer');

  if (!drawer || !backdrop) return;

  backdrop.classList.remove('opacity-100', 'pointer-events-auto');
  backdrop.classList.add('opacity-0', 'pointer-events-none');

  drawer.classList.remove('translate-x-0');
  drawer.classList.add('translate-x-full');

  // Re-enable background scrolling
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
}

// Drawer Event Listeners Setup
document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.getElementById('close-drawer-btn');
  const backdrop = document.getElementById('drawer-backdrop');

  if (closeBtn) closeBtn.addEventListener('click', closeDetailsDrawer);
  if (backdrop) {
    backdrop.addEventListener('click', closeDetailsDrawer);
    backdrop.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  }

  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDetailsDrawer();
  });
});



// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
});

/* ==========================================================================
   Active Navigation Tab Highlight
   ========================================================================== */
function initActiveNav() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('nav a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    let isActive = false;

    // Check if we are on the root/home page
    if (currentPath === '/' || currentPath.endsWith('index.html')) {
      if (href === '/' || href.endsWith('index.html') || href === '#top') {
        isActive = true;
      }
    } else if (href.includes(currentPath)) {
      isActive = true;
    }

    if (isActive) {
      // Desktop link highlighting (and mobile matching)
      link.classList.remove('text-slate-900', 'text-slate-700', 'dark:text-white', 'dark:text-slate-300');
      // Adding text-emerald-600 and a subtle bottom border or bold weight makes it clear
      link.classList.add('text-emerald-600', 'dark:text-emerald-400', 'font-black');

      // If it's a dropdown item, also highlight the parent "More" button
      const dropdown = link.closest('#more-menu-dropdown');
      if (dropdown) {
        const moreBtn = document.getElementById('more-menu-btn');
        if (moreBtn) {
          moreBtn.classList.remove('text-amber-500', 'dark:text-amber-400');
          moreBtn.classList.add('text-emerald-600', 'dark:text-emerald-400', 'font-black');
        }
      }
    }
  });
}

/* ==========================================================================
   Video Autoplay Feature (Disabled per user preference)
   ========================================================================== */
function initVideoAutoplay() {
  // Autoplay feature is intentionally disabled. Videos play on explicit user action ("Watch Video").
}

/* ==========================================================================
   Fullscreen Video Player
   ========================================================================== */
const watchVideoBtn = document.getElementById('medical-video-btn');
const medicalVideo = document.getElementById('medical-card-video');

if (watchVideoBtn && medicalVideo) {
  watchVideoBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // Unmute and show controls for fullscreen viewing
    medicalVideo.muted = false;
    medicalVideo.controls = true;

    // Request fullscreen
    if (medicalVideo.requestFullscreen) {
      medicalVideo.requestFullscreen();
    } else if (medicalVideo.webkitRequestFullscreen) { /* Safari */
      medicalVideo.webkitRequestFullscreen();
    } else if (medicalVideo.msRequestFullscreen) { /* IE11 */
      medicalVideo.msRequestFullscreen();
    }

    // Attempt to play if paused
    medicalVideo.play().catch(err => console.warn('Video playback error:', err));
  });

  // Re-mute and hide controls when exiting fullscreen (optional, but good UX)
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
      medicalVideo.muted = true;
      medicalVideo.controls = false;
    }
  });
}

/* ==========================================================================
   Card Background Slideshow
   ========================================================================== */
function initCardSlideshow() {
  const slideshows = document.querySelectorAll('.card-slideshow');

  slideshows.forEach(show => {
    const slides = show.querySelectorAll('.slide-item');
    if (slides.length < 2) return;

    let currentIndex = 0;

    setInterval(() => {
      // Fade out current slide
      slides[currentIndex].classList.remove('opacity-100');
      slides[currentIndex].classList.add('opacity-0');

      // Move to next slide
      currentIndex = (currentIndex + 1) % slides.length;

      // Fade in next slide
      slides[currentIndex].classList.remove('opacity-0');
      slides[currentIndex].classList.add('opacity-100');
    }, 4000); // Crossfade every 4 seconds
  });
}


/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve to only animate once per page load for better performance
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  reveals.forEach(el => observer.observe(el));
}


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
}


// Dismiss top-bar contact dropdowns when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('#topEmailContainer') && !e.target.closest('#topCallContainer')) {
    document.querySelectorAll('.top-dropdown-menu').forEach(m => m.classList.add('hidden'));
  }
});

/* ==========================================================================
   Dynamic Research & Publication Hydration from Admin Portal & Supabase
   ========================================================================== */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderPublicPublications(items, container) {
  if (!container || !Array.isArray(items) || items.length === 0) return;

  container.innerHTML = items
    .map((pub) => {
      const hasDoi = Boolean(pub.doi_url && pub.doi_url.trim());
      const hasPdf = Boolean(pub.pdf_url && pub.pdf_url.trim());
      const safeTitle = escapeHtml(pub.title || 'Untitled Publication');
      const safeAuthors = escapeHtml(pub.authors || 'C-MAC Ghana Research Team');
      const safeJournal = escapeHtml(pub.journal || 'C-MAC Research Report');
      const safeCategory = escapeHtml(pub.category || 'Medical AI');
      const year = pub.year || new Date().getFullYear();
      const tags = Array.isArray(pub.tags) ? pub.tags : [];

      return `
        <div data-pub-id="${pub.id || ''}" class="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-xl hover:border-emerald-500 dark:hover:border-emerald-400 transition-all group flex flex-col md:flex-row gap-6 items-start">
          <div class="w-14 h-14 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0 border border-emerald-100 dark:border-emerald-800">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
          </div>
          <div class="flex-1 space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">${year} • ${safeJournal}</span>
              ${pub.category ? `<span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 uppercase tracking-wider">${safeCategory}</span>` : ''}
            </div>
            <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">${safeTitle}</h2>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">${safeAuthors}</p>
            ${pub.abstract ? `<p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">${escapeHtml(pub.abstract)}</p>` : ''}
            ${tags.length > 0 ? `
              <div class="flex flex-wrap gap-1.5 pt-2">
                ${tags.map((t) => `<span class="px-2 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">${escapeHtml(t)}</span>`).join('')}
              </div>
            ` : ''}
            <div class="flex flex-wrap gap-2 pt-3">
              ${hasDoi ? `<a href="${pub.doi_url}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white text-xs font-bold rounded-xl transition-all border border-blue-200/60 shadow-2xs">View DOI ↗</a>` : ''}
              ${hasPdf ? `<a href="${pub.pdf_url}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white text-xs font-bold rounded-xl transition-all border border-emerald-200/60 shadow-2xs">Full Paper ↗</a>` : ''}
              <button type="button" class="cite-trigger-btn px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl transition-all border border-slate-200 dark:border-slate-700 cursor-pointer" data-title="${safeTitle}" data-author="${safeAuthors}" data-journal="${safeJournal}" data-year="${year}">Cite ❞</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

async function initDynamicResearchHydration() {
  const pubContainer = document.querySelector('#publicationsList, .publications-list-container, #publicationsListContainer');

  if (pubContainer) {
    // 1. Instantly render from local cache if available to prevent layout shifts
    const cachedPubs = localStorage.getItem('cmac_publications');
    if (cachedPubs) {
      try {
        const parsed = JSON.parse(cachedPubs);
        if (Array.isArray(parsed) && parsed.length > 0) {
          renderPublicPublications(parsed, pubContainer);
        }
      } catch (e) {}
    }

    // 2. Fetch live updated publications directly from Supabase
    const scheduleTask = window.requestIdleCallback || ((cb) => setTimeout(cb, 0));
    scheduleTask(async () => {
      try {
        const { supabase } = await import('./supabase.js');
        const { data, error } = await supabase
          .from('publications')
          .select('*')
          .order('year', { ascending: false });

        if (!error && Array.isArray(data) && data.length > 0) {
          localStorage.setItem('cmac_publications', JSON.stringify(data));
          renderPublicPublications(data, pubContainer);
        }
      } catch (err) {
        console.warn('Live publications fetch fallback to cache', err);
      }
    });
  }

  // Also hydrate project cards from Supabase — filter out archived
  hydratePublicProjectCards();
}

/**
 * Fetch active (non-archived) project cards from Supabase and inject them
 * into the public Research Projects section (id="research-grid" on research-hub.html).
 * Falls back silently if the container or Supabase is unavailable.
 */
async function hydratePublicProjectCards() {
  const container = document.getElementById('research-grid');
  if (!container) return; // no dynamic container on this page — skip

  const scheduleTask = window.requestIdleCallback || ((cb) => setTimeout(cb, 0));
  scheduleTask(async () => {
    try {
      const { supabase } = await import('./supabase.js');
      const { data, error } = await supabase
        .from('research_projects')
        .select('*')
        .eq('is_archived', false)
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) return;

      data.forEach(proj => {
        // Prevent duplicates if already hydrated
        if (container.querySelector(`[data-proj-id="${proj.id}"]`)) return;

        const card = document.createElement('div');
        // Adding research-card class for the page's category filter
        card.className = 'research-card bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden hover:border-emerald-400 transition-all hover:-translate-y-1 group';
        card.setAttribute('data-proj-id', proj.id);
        card.setAttribute('data-category', proj.category || 'medical');
        card.setAttribute('data-title', proj.title);
        card.innerHTML = `
          <div class="h-48 overflow-hidden relative">
            <img src="${proj.image_url}" alt="${proj.title}"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 border-b border-slate-100"
              onerror="this.src='/real-precision-agriculture.png'" loading="lazy" decoding="async" width="400" height="250" />
          </div>
          <div class="p-6 flex flex-col flex-1 justify-between">
            <div>
              <div class="flex items-center justify-between text-xs mb-3">
                <span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold rounded-md uppercase tracking-wider text-[10px]">
                  ${proj.badge_label || proj.category}
                </span>
              </div>
              <h4 class="font-bold text-slate-900 dark:text-white text-lg mb-2 leading-snug">${proj.title}</h4>
              <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4">${proj.description}</p>
              <div class="mb-4">
                <span class="block text-[11px] font-bold text-emerald-700 dark:text-emerald-300 mb-2">Technologies:</span>
                <div class="flex flex-wrap gap-1.5">
                  ${(proj.technologies || []).map(t =>
                    `<span class="px-2.5 py-1 bg-slate-800 text-white text-[10px] font-bold rounded-md shadow-sm">${t}</span>`
                  ).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
        // Prepend so dynamic ones show first
        container.prepend(card);
      });
    } catch (e) {
      // Supabase unavailable or no container — silent fallback
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initDynamicResearchHydration();
  initWorkInActionHydration();

});

async function initWorkInActionHydration() {
  try {
    const container = document.querySelector('#client-impact .grid');
    if (!container) return;

    // 1. Static default works
    const defaultWorks = [
      {
        id: 'w1',
        title: 'AI-Powered Farm Diagnostics',
        category: 'Agro Computing',
        badge: 'Active Pilot Farm',
        location: 'Eastern Region, Ghana',
        description: 'Deploying C-MAC mobile edge nodes to perform early leaf pathology screening and soil moisture analysis directly in the field with local farmers.',
        image_url: '/client-Agrotech.jpeg',
        video_url: '/Workfield-Video.webm',
        testimonial_quote: 'Having real-time AI diagnostics right here on the farm helps us detect early fungal infestation before it spreads.'
      },
      {
        id: 'w2',
        title: 'Clinical Point-of-Care Diagnostics',
        category: 'Medical AI',
        badge: 'Regional Health Center Pilot',
        location: 'Ashanti Region, Ghana',
        description: 'Edge-computed automated screening models running on offline clinical tablets to aid community health workers in triage and rapid medical evaluation.',
        image_url: '/medical-computin(2).jpeg',
        gallery: ['/medical-computin(2).jpeg', '/medical-computing.jpeg'],
        video_url: '',
        testimonial_quote: 'Fast offline diagnostic inference enables our rural health centers to triage high-risk patients efficiently.'
      },
      {
        id: 'w3',
        title: 'Research & Fieldwork Collaboration',
        category: 'Data Systems',
        badge: 'Active Collaboration',
        location: 'Greater Accra & Eastern Region, Ghana',
        description: 'Direct field engagements with clinical research partners, local farming cooperatives, and universities across Ghana to deploy and validate edge computing models.',
        image_url: '/Client-Fieldwork.png',
        video_url: '/workfield-collab.mp4',
        testimonial_quote: 'Collaborating on the ground ensures our computational solutions address real-world community constraints.'
      }
    ];

    let works = defaultWorks;
    const rawWorks = localStorage.getItem('cmac_work_in_action');
    if (rawWorks) {
      try {
        works = JSON.parse(rawWorks);
        // Clean any stale reference to deleted mp4
        if (Array.isArray(works)) {
          works.forEach(w => {
            if (w.video_url && w.video_url.toLowerCase().includes('workfield-video')) {
              w.video_url = '/Workfield-Video.webm';
            }
          });
        }
      } catch (e) {}
    }

    function renderWorks(workItems) {
      container.innerHTML = workItems.map((w, idx) => {
        const hasVideo = Boolean(w.video_url && w.video_url.trim() !== '');
        const isCarousel = w.id === 'w2' || w.title === 'Clinical Point-of-Care Diagnostics' || (w.image_url || '').includes('medical-computin(2)') || (Array.isArray(w.gallery) && w.gallery.length > 1);
        const isCyan = w.badge?.toLowerCase().includes('collab') || w.category?.toLowerCase().includes('system');
        const isBlue = w.badge?.toLowerCase().includes('clinic') || w.category?.toLowerCase().includes('med');
        
        let badgeBg = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
        let locColor = 'text-emerald-400';
        let quoteBorder = 'border-emerald-500';
        let pingBg = 'bg-emerald-500';
        let iconColor = 'text-emerald-600';

        if (isCyan) {
          badgeBg = 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
          locColor = 'text-cyan-400';
          quoteBorder = 'border-cyan-500';
          pingBg = 'bg-cyan-500';
          iconColor = 'text-cyan-600';
        } else if (isBlue) {
          badgeBg = 'bg-blue-500/20 text-blue-300 border-blue-500/30';
          locColor = 'text-blue-400';
          quoteBorder = 'border-blue-500';
          pingBg = 'bg-blue-500';
          iconColor = 'text-blue-600';
        }

        return `
        <div class="relative bg-slate-900 rounded-3xl overflow-hidden shadow-xl flex flex-col group min-h-[380px] sm:min-h-[460px]">
          ${hasVideo ? `
            <video loop muted playsinline preload="none" class="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" poster="${w.image_url || '/client-Agrotech.jpeg'}">
              <source src="${w.video_url}" type="${(w.video_url && w.video_url.endsWith('.webm')) ? 'video/webm' : 'video/mp4'}" />
            </video>
          ` : isCarousel ? `
            <div class="absolute inset-0 w-full h-full">
              <img id="clinicalSlide1" src="/medical-computin(2).jpeg" alt="${w.title}" class="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 opacity-100 group-hover:scale-105" loading="lazy" decoding="async" width="600" height="400" />
              <img id="clinicalSlide2" src="/medical-computing.jpeg" alt="Grad-CAM Clinical AI Heatmaps" class="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 opacity-0 group-hover:scale-105" loading="lazy" decoding="async" width="600" height="400" />
            </div>
          ` : `
            <img src="${w.image_url}" alt="${w.title}" class="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" onerror="this.src='/real-healthcare-impact.png'" loading="lazy" decoding="async" width="600" height="400" />
          `}
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-slate-950/20"></div>
          
          <div class="relative z-10 p-6 sm:p-8 flex flex-col flex-grow justify-between">
            <div class="flex items-center justify-between">
              <span class="inline-block px-3 py-1 ${badgeBg} font-mono text-xs font-bold rounded-xl border backdrop-blur-sm">
                ${w.badge || 'Active Deployment'}
              </span>
              ${hasVideo ? `
                <button type="button" onclick="openFieldVideoModal('${w.video_url}', '${(w.title || 'Field Video').replace(/'/g, "\\'")}')"
                  class="px-3.5 py-1.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 font-bold text-xs shadow-lg backdrop-blur-md transition-all transform hover:scale-105 cursor-pointer inline-flex items-center gap-2 border border-white/50">
                  <span class="w-2 h-2 rounded-full ${pingBg} animate-ping"></span>
                  <svg class="w-3.5 h-3.5 ${iconColor} fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  <span>Watch Video</span>
                </button>
              ` : isCarousel ? `
                <div class="flex items-center gap-1.5 px-2.5 py-1 bg-slate-900/80 backdrop-blur-md rounded-full border border-slate-700/80">
                  <span id="dot1" class="w-2 h-2 rounded-full bg-teal-400 transition-all"></span>
                  <span id="dot2" class="w-2 h-2 rounded-full bg-slate-600 transition-all"></span>
                  <span class="text-[10px] font-mono text-slate-300 font-bold ml-1">Gallery</span>
                </div>
              ` : ''}
            </div>

            <div class="mt-6">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900/80 backdrop-blur-md ${locColor} text-[10px] font-mono font-bold rounded-lg border border-slate-700 mb-3">
                <svg class="w-3 h-3 ${locColor}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>${(w.location || 'Ghana').replace(/^📍\s*/, '')}</span>
              </span>

              <h3 class="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">${w.title}</h3>
              <p class="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">${w.description}</p>

              ${w.testimonial_quote ? `
                <blockquote class="border-l-2 ${quoteBorder} pl-4 italic text-xs text-slate-300">
                  "${w.testimonial_quote}"
                </blockquote>
              ` : ''}
            </div>
          </div>
        </div>
      `;
      }).join('');
      startClinicalCarousel();
    }

    // 2. Immediate rendering shell/cache (0ms delay)
    renderWorks(works);

    // 3. Non-blocking async fetch from Supabase in background
    const scheduleTask = window.requestIdleCallback || ((cb) => setTimeout(cb, 0));
    scheduleTask(async () => {
      try {
        const { supabase } = await import('./supabase.js');
        const { data, error } = await supabase
          .from('work_in_action')
          .select('*')
          .order('created_at', { ascending: true });

        if (!error && data && data.length > 0) {
          localStorage.setItem('cmac_work_in_action', JSON.stringify(data));
          renderWorks(data);
        }
      } catch (dbErr) {
        console.warn('Failed to fetch work in action from Supabase, using cache', dbErr);
      }
    });
  } catch (e) {
    console.warn('Work in action hydration skipped', e);
  }
}

// Auto cross-fade carousel for Clinical Diagnostics card
let carouselInterval = null;
function startClinicalCarousel() {
  if (carouselInterval) clearInterval(carouselInterval);
  let showFirst = true;

  carouselInterval = setInterval(() => {
    const slide1 = document.getElementById('clinicalSlide1');
    const slide2 = document.getElementById('clinicalSlide2');
    const dot1 = document.getElementById('dot1');
    const dot2 = document.getElementById('dot2');

    if (slide1 && slide2) {
      showFirst = !showFirst;
      if (showFirst) {
        slide1.classList.remove('opacity-0');
        slide1.classList.add('opacity-100');
        slide2.classList.remove('opacity-100');
        slide2.classList.add('opacity-0');
        if (dot1 && dot2) {
          dot1.className = 'w-2 h-2 rounded-full bg-teal-400 transition-all';
          dot2.className = 'w-2 h-2 rounded-full bg-slate-600 transition-all';
        }
      } else {
        slide1.classList.remove('opacity-100');
        slide1.classList.add('opacity-0');
        slide2.classList.remove('opacity-0');
        slide2.classList.add('opacity-100');
        if (dot1 && dot2) {
          dot1.className = 'w-2 h-2 rounded-full bg-slate-600 transition-all';
          dot2.className = 'w-2 h-2 rounded-full bg-teal-400 transition-all';
        }
      }
    }
  }, 3500);
}

// Global Lightbox Video Modal Controller
window.openFieldVideoModal = function (videoUrl, title) {
  const modal = document.getElementById('fieldVideoModal');
  const player = document.getElementById('fieldVideoPlayer');
  const titleEl = document.getElementById('fieldVideoModalTitle');

  if (modal && player) {
    if (titleEl) titleEl.textContent = title || 'Field Deployment Video';

    // Normalize any reference to legacy mp4 to the active WebM file
    let resolvedUrl = videoUrl;
    if (!resolvedUrl || resolvedUrl.toLowerCase().includes('workfield-video')) {
      resolvedUrl = '/Workfield-Video.webm';
    }

    // Show modal cleanly
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    // Only update source and reload if URL has changed
    const currentSrc = player.getAttribute('src') || '';
    if (currentSrc !== resolvedUrl) {
      player.src = resolvedUrl;
      player.load();
    } else {
      player.currentTime = 0;
    }

    // Try playing unmuted; if browser policy blocks it, retry muted
    const playPromise = player.play();
    if (playPromise !== undefined) {
      playPromise.catch((e) => {
        console.warn('Direct playback blocked, retrying muted:', e);
        player.muted = true;
        player.play().catch((err) => console.log('Requires user gesture to play:', err));
      });
    }
  }
};

window.closeFieldVideoModal = function () {
  const modal = document.getElementById('fieldVideoModal');
  const player = document.getElementById('fieldVideoPlayer');

  if (modal && player) {
    player.pause();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
};

// Close modal on Escape key and backdrop click
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('fieldVideoModal');
    if (modal && !modal.classList.contains('hidden')) {
      window.closeFieldVideoModal();
    }
  }
});

const fieldModalEl = document.getElementById('fieldVideoModal');
if (fieldModalEl) {
  fieldModalEl.addEventListener('click', (e) => {
    if (e.target === fieldModalEl) {
      window.closeFieldVideoModal();
    }
  });
}


