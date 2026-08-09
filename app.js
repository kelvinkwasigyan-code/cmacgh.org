/**
 * Centre for Medical and Agro Computing (C-MAC)
 * Core Application JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroCarousel();
  initNavigation();
  initPillarTabs();
  initMetricCounters();
  initResearchFilter();
  initSimulator();
  initContactForm();
  initMobileMenu();
  initMentorshipForm();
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
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scrollspy for active navigation item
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

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
    const isOpen = drawer.classList.contains('open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
    toggleBtn.innerHTML = isOpen 
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  });

  // Close drawer when clicking a link
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    });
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
      const targetId = btn.dataset.tab;

      tabButtons.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const activePane = document.getElementById(targetId);
      if (activePane) {
        activePane.classList.add('active');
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
          const target = parseFloat(counter.dataset.target);
          const prefix = counter.dataset.prefix || '';
          const suffix = counter.dataset.suffix || '';
          const isDecimal = target % 1 !== 0;
          const duration = 2000;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic function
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

  const metricsSection = document.getElementById('impact-metrics');
  if (metricsSection) {
    observer.observe(metricsSection);
  }
}

/* ==========================================================================
   Research Projects Filter
   ========================================================================== */
function initResearchFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const researchCards = document.querySelectorAll('.research-card-wrapper');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      researchCards.forEach(card => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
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

  if (!runBtn) return;

  if (computeCores && coresDisplay) {
    computeCores.addEventListener('input', (e) => {
      coresDisplay.textContent = `${e.target.value} HPC Nodes`;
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

    terminal.innerHTML = `<div class="log-line"><span class="log-timestamp">[00:00.00]</span> Initializing C-MAC Distributed Cluster...</div>`;

    preset.steps.forEach((stepText, index) => {
      setTimeout(() => {
        const timeSec = ((index + 1) * 0.45).toFixed(2);
        const logLine = document.createElement('div');
        logLine.className = 'log-line';
        logLine.innerHTML = `<span class="log-timestamp">[00:0${timeSec}]</span> ${stepText}`;
        terminal.appendChild(logLine);
        terminal.scrollTop = terminal.scrollHeight;

        if (index === preset.steps.length - 1) {
          // Simulation complete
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
          finishLine.innerHTML = `<span class="log-timestamp">[SUCCESS]</span> Pipeline Execution Complete. Artifacts stored to C-MAC Data Lake.`;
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
  const contactForm = document.querySelector('#contact form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show immediate confirmation message
      alert('Thank you for reaching out to C-MAC Ghana! Your message has been received.');
      
      // Reset form fields
      contactForm.reset();
    });
  }
}

/* ==========================================================================
   Mentorship Sign-Up Form Logic
   ========================================================================== */
function initMentorshipForm() {
  // WHATSAPP MENTORSHIP SUBMISSION HANDLER
  const mentorshipForm = document.getElementById('mentorship-form');

  if (mentorshipForm) {
    mentorshipForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // 1. Enter client's phone number in international format without '+' or spaces (e.g., 233241234567)
      const phoneNumber = "233246782166"; 

      // 2. Capture form input values
      const fullName = mentorshipForm.querySelector('input[type="text"]').value.trim();
      const email = mentorshipForm.querySelector('input[type="email"]').value.trim();
      const institution = mentorshipForm.querySelectorAll('input[type="text"]')[1].value.trim();
      const trackSelect = mentorshipForm.querySelector('select');
      const selectedTrack = trackSelect.options[trackSelect.selectedIndex].text;
      const statement = mentorshipForm.querySelector('textarea').value.trim();

      // 3. Build formatted message
      const message = 
        `🎓 *NEW MENTORSHIP APPLICATION - C-MAC GHANA*\n\n` +
        `👤 *Name:* ${fullName}\n` +
        `📧 *Email:* ${email}\n` +
        `🏫 *Institution:* ${institution}\n` +
        `📚 *Track:* ${selectedTrack}\n\n` +
        `📝 *Statement of Interest:*\n${statement}`;

      // 4. Encode text and open WhatsApp link
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      
      window.open(whatsappUrl, '_blank');
      
      // Reset form fields
      mentorshipForm.reset();
    });
  }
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

  function showSlide(index) {
    slides.forEach((slide, idx) => {
      if (idx === index) {
        slide.classList.remove('opacity-0', 'pointer-events-none', 'z-0');
        slide.classList.add('opacity-100', 'z-10');
      } else {
        slide.classList.remove('opacity-100', 'z-10');
        slide.classList.add('opacity-0', 'pointer-events-none', 'z-0');
      }
    });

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
  }

  // Initialize
  showSlide(0);
  startAutoPlay();
}

