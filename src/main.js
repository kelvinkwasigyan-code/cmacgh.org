/**
 * CMAC Ghana - Centre for Medical and Agro Computing
 * Main Application Logic (Vite Module)
 */

import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initPillarTabs();
  initMetricCounters();
  initSimulator();
  initContactForm();
  initMobileMenu();
  initResearchHub();
});

/* ==========================================================================
   Navigation & Sticky Header
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('siteNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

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
  });
}

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileToggleBtn');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('mobileDrawerOverlay');
  const closeBtn = document.getElementById('mobileCloseBtn');

  if (!toggleBtn || !drawer) return;

  function toggleMenu(forceState) {
    const isOpening = forceState !== undefined ? forceState : drawer.classList.contains('translate-x-full');
    
    if (isOpening) {
      drawer.classList.remove('translate-x-full');
      drawer.classList.add('translate-x-0');
      if (overlay) {
        overlay.classList.remove('opacity-0', 'pointer-events-none');
        overlay.classList.add('opacity-100', 'pointer-events-auto');
      }
      toggleBtn.setAttribute('aria-expanded', 'true');
    } else {
      drawer.classList.remove('translate-x-0');
      drawer.classList.add('translate-x-full');
      if (overlay) {
        overlay.classList.remove('opacity-100', 'pointer-events-auto');
        overlay.classList.add('opacity-0', 'pointer-events-none');
      }
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  }

  toggleBtn.addEventListener('click', () => toggleMenu());
  if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));
  if (overlay) overlay.addEventListener('click', () => toggleMenu(false));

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

    terminal.innerHTML = `<div class="log-line"><span class="log-timestamp">[00:00.00]</span> Initializing CMAC Ghana Distributed Cluster...</div>`;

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
          finishLine.innerHTML = `<span class="log-timestamp">[SUCCESS]</span> Pipeline Execution Complete. Artifacts indexed to CMAC Data Lake.`;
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

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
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

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
      form.reset();

      showToast(`Thank you, ${nameInput.value.trim()}! Your inquiry has been routed to the CMAC Academic & Research Advisory team in Ghana.`);
    }, 1200);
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
