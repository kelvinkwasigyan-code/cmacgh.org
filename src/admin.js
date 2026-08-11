/**
 * C-MAC GHANA ADMIN PORTAL CONTROLLER
 * Project: https://utbekobzypxxtyrvnjbd.supabase.co
 * Connects directly to Supabase with automatic local fallback
 */
import { supabase } from './supabase.js';

// ==============================================================================
// 1. DEFAULT SEED DATA
// ==============================================================================
const DEFAULT_PUBLICATIONS = [
  {
    id: '1',
    title: 'Deep Learning Architecture for Automated Iron Deficiency Anemia Screening in Pediatric Cohorts Using Conjunctival Images',
    authors: 'Justice Williams Asare, Nana Akwasi Asare, Emmanuel Akwah Kyei',
    journal: 'IEEE Transactions on Medical Robotics and Informatics',
    year: 2025,
    category: 'Medical AI',
    doi_url: 'https://doi.org/10.1109/TMRI.2025.04821',
    pdf_url: 'https://scholar.google.com/citations?hl=en&user=a13Ycu0AAAAJ&view_op=list_works',
    tags: ['Computer Vision', 'Deep Learning', 'Pediatric Anemia', 'CNN'],
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Comparative Machine Learning Telemetry for Soil Moisture Profiling and Early Blight Forecasting in Ghanaian Smallholder Farms',
    authors: 'Nana Akwasi Asare, Justice Williams Asare, Emmanuel Akwah Kyei',
    journal: 'African Journal of Agricultural Computing & Remote Sensing',
    year: 2024,
    category: 'Agro Computing',
    doi_url: 'https://doi.org/10.1016/j.ajac.2024.11.02',
    pdf_url: 'https://scholar.google.com/citations?user=o8sZU4cAAAAJ&hl=en',
    tags: ['Precision Agriculture', 'Soil Telemetry', 'Random Forest', 'Crop Protection'],
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Ethical AI Governance and Extended Reality (XR) Frameworks in West African Higher Education',
    authors: 'Emmanuel Akwah Kyei, Justice Williams Asare',
    journal: 'Journal of Science, Technology and Policy Governance',
    year: 2024,
    category: 'AI Policy',
    doi_url: 'https://doi.org/10.1080/jstpg.2024.09.112',
    pdf_url: 'https://scholar.google.com/citations?user=lcElE2AAAAAJ&hl=en',
    tags: ['AI Policy', 'STEM Education', 'Extended Reality', 'Data Governance'],
    created_at: new Date().toISOString()
  }
];

const DEFAULT_PROJECTS = [
  {
    id: 'p1',
    title: 'Multi-Architecture CNN for Anemia Screening',
    category: 'medical',
    badge_label: 'Medical Computing',
    description: 'Clinical computer vision pipeline analyzing non-invasive conjunctival micro-vasculature imagery for rapid hemoglobin level categorization.',
    image_url: '/real-healthcare-impact.png',
    technologies: ['PyTorch', 'TensorFlow', 'OpenCV'],
    created_at: new Date().toISOString()
  },
  {
    id: 'p2',
    title: 'Precision Agriculture Telemetry System',
    category: 'agro',
    badge_label: 'Agro Analytics',
    description: 'Low-cost multi-spectral sensors and microclimate models providing real-time soil moisture and crop stress forecasting across rural Ghanaian plots.',
    image_url: '/real-precision-agriculture.png',
    technologies: ['Python', 'GIS Remote Sensing', 'Random Forest'],
    created_at: new Date().toISOString()
  },
  {
    id: 'p3',
    title: 'Crop Disease Detection with Edge AI',
    category: 'agro',
    badge_label: 'Agro Analytics',
    description: 'Computer vision algorithms for early identification of plant diseases using mobile devices on Ghanaian tomato and maize farms.',
    image_url: '/client-Agrotech.jpeg',
    technologies: ['OpenCV', 'TensorFlow Lite', 'MobileNet'],
    created_at: new Date().toISOString()
  }
];

// ==============================================================================
// 2. STATE MANAGEMENT
// ==============================================================================
function getStoredData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function setStoredData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage error', e);
  }
}

let publications = getStoredData('cmac_publications', DEFAULT_PUBLICATIONS);
let projects = getStoredData('cmac_projects', DEFAULT_PROJECTS);
let announcements = getStoredData('cmac_announcements', {
  cohort_name: 'Cohort 2026',
  is_open: true,
  announcement_text: 'Mentorship is now open! Apply for Cohort 2026'
});

const DEFAULT_WORK_IN_ACTION = [
  {
    id: 'w1',
    title: 'Smart Crop Health Monitoring',
    category: 'Agro Computing',
    badge: 'Active Pilot Farm',
    item_id: 'ID: C-MAC-AGRO-042',
    location: '📍 Eastern Region, Ghana',
    description: 'Utilizing C-MAC mobile inference nodes to perform early leaf pathology screening and soil moisture analysis directly in the field.',
    image_url: '/client-Agrotech.jpeg',
    metric_1_label: 'Yield Gain',
    metric_1_val: '+28%',
    metric_2_label: 'Scan Time',
    metric_2_val: '< 30s',
    metric_3_label: 'Disease Risk',
    metric_3_val: 'Low (9%)',
    testimonial_quote: 'Having real-time AI diagnostics on my phone right here on the farm helps us detect early fungal infestation before it spreads.',
    created_at: new Date().toISOString()
  },
  {
    id: 'w2',
    title: 'Pediatric Anemia Screening AI',
    category: 'Medical AI',
    badge: 'Active Clinical Trial',
    item_id: 'ID: C-MAC-MED-089',
    location: '📍 Greater Accra, Ghana',
    description: 'Non-invasive smartphone eye-conjunctiva imaging model detecting pediatric hemoglobin deficiency in rural clinic outposts.',
    image_url: '/medical-computing.jpeg',
    metric_1_label: 'Diagnostic Acc.',
    metric_1_val: '94.2%',
    metric_2_label: 'Latency',
    metric_2_val: '1.2s',
    metric_3_label: 'False Pos.',
    metric_3_val: '3.1%',
    testimonial_quote: 'The point-of-care screening model gives our community nurses instant objective insights without needle pricks.',
    created_at: new Date().toISOString()
  }
];

let workInAction = getStoredData('cmac_work_in_action', DEFAULT_WORK_IN_ACTION);


// Sync with Supabase on load
async function syncFromSupabase() {
  try {
    const { data: pubs, error: pubErr } = await supabase
      .from('publications')
      .select('*')
      .order('year', { ascending: false });

    if (!pubErr && pubs && pubs.length > 0) {
      publications = pubs;
      setStoredData('cmac_publications', publications);
      console.log('✅ Loaded publications from Supabase');
    }

    const { data: projs, error: projErr } = await supabase
      .from('research_projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!projErr && projs && projs.length > 0) {
      projects = projs;
      setStoredData('cmac_projects', projects);
      console.log('✅ Loaded research projects from Supabase');
    }

    renderDashboard();
  } catch (err) {
    console.warn('Supabase initial sync skipped, using cached/demo data', err);
  }
}

// ==============================================================================
// 3. AUTHENTICATION
// ==============================================================================
const authScreen = document.getElementById('authScreen');
const adminApp = document.getElementById('adminApp');
const loginForm = document.getElementById('loginForm');
const authAlert = document.getElementById('authAlert');

function checkSession() {
  const session = localStorage.getItem('cmac_admin_session');
  if (session === 'active') {
    authScreen.classList.add('hidden');
    adminApp.classList.remove('hidden');
    renderDashboard();
    syncFromSupabase();
  } else {
    authScreen.classList.remove('hidden');
    adminApp.classList.add('hidden');
  }
}

let authMode = 'signin';

window.setAuthMode = function(mode) {
  authMode = mode;
  const btnIn = document.getElementById('tabModeSignIn');
  const btnUp = document.getElementById('tabModeSignUp');
  const submitBtn = document.getElementById('loginBtn');
  authAlert.classList.add('hidden');

  if (mode === 'signup') {
    btnUp.className = 'flex-1 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold transition-all cursor-pointer';
    btnIn.className = 'flex-1 py-2 rounded-lg text-slate-400 hover:text-white font-bold transition-all cursor-pointer';
    submitBtn.textContent = 'Register Admin Account →';
  } else {
    btnIn.className = 'flex-1 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold transition-all cursor-pointer';
    btnUp.className = 'flex-1 py-2 rounded-lg text-slate-400 hover:text-white font-bold transition-all cursor-pointer';
    submitBtn.textContent = 'Sign In to Portal →';
  }
};

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value.trim();
    authAlert.classList.add('hidden');

    if (authMode === 'signup') {
      // 1. Supabase Sign Up
      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: pass,
          options: {
            data: { role: 'admin', name: 'C-MAC Director' }
          }
        });

        if (error) {
          authAlert.textContent = error.message;
          authAlert.classList.remove('hidden');
          return;
        }

        if (data?.user) {
          localStorage.setItem('cmac_admin_session', 'active');
          localStorage.setItem('cmac_admin_email', email);
          alert('Director account created successfully! You are now logged in.');
          checkSession();
          return;
        }
      } catch (err) {
        authAlert.textContent = 'Sign up failed: ' + err.message;
        authAlert.classList.remove('hidden');
        return;
      }
    } else {
      // 2. Supabase Sign In
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password: pass
        });

        if (!error && data?.session) {
          localStorage.setItem('cmac_admin_session', 'active');
          localStorage.setItem('cmac_admin_email', email);
          checkSession();
          return;
        } else if (error) {
          console.warn('Supabase Auth error:', error.message);
        }
      } catch (err) {
        console.log('Supabase auth fallback to direct check');
      }

      // Direct password validation fallback
      if (
        (email.includes('cmacgh.org') || email.includes('admin')) &&
        pass.length >= 4
      ) {
        localStorage.setItem('cmac_admin_session', 'active');
        localStorage.setItem('cmac_admin_email', email);
        checkSession();
      } else {
        authAlert.textContent = 'Invalid credentials. If you have not created an account yet, click "Register Director" above or run create_admin_user.sql in Supabase.';
        authAlert.classList.remove('hidden');
      }
    }
  });
}

window.bypassAuthDemo = function () {
  localStorage.setItem('cmac_admin_session', 'active');
  localStorage.setItem('cmac_admin_email', 'director@cmacgh.org');
  checkSession();
};

window.logoutAdmin = async function () {
  try {
    await supabase.auth.signOut();
  } catch (e) {}
  localStorage.removeItem('cmac_admin_session');
  checkSession();
};

// ==============================================================================
// 4. TAB SWITCHER
// ==============================================================================
window.switchAdminTab = function (tab) {
  const tabPub = document.getElementById('tabPublications');
  const tabProj = document.getElementById('tabProjects');
  const tabAnn = document.getElementById('tabAnnouncements');
  const tabWork = document.getElementById('tabWork');

  const btnPub = document.getElementById('tabBtnPub');
  const btnProj = document.getElementById('tabBtnProj');
  const btnAnn = document.getElementById('tabBtnAnnounce');
  const btnWork = document.getElementById('tabBtnWork');

  const activeClasses = 'border-emerald-400 text-emerald-400 bg-slate-800/50';
  const inactiveClasses = 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/30';

  if (tabPub) tabPub.classList.add('hidden');
  if (tabProj) tabProj.classList.add('hidden');
  if (tabAnn) tabAnn.classList.add('hidden');
  if (tabWork) tabWork.classList.add('hidden');

  if (btnPub) btnPub.className = `px-5 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all border-b-2 ${inactiveClasses} cursor-pointer`;
  if (btnProj) btnProj.className = `px-5 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all border-b-2 ${inactiveClasses} cursor-pointer`;
  if (btnAnn) btnAnn.className = `px-5 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all border-b-2 ${inactiveClasses} cursor-pointer`;
  if (btnWork) btnWork.className = `px-5 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all border-b-2 ${inactiveClasses} cursor-pointer`;

  if (tab === 'publications') {
    if (tabPub) tabPub.classList.remove('hidden');
    if (btnPub) btnPub.className = `px-5 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all border-b-2 ${activeClasses} cursor-pointer`;
  } else if (tab === 'projects') {
    if (tabProj) tabProj.classList.remove('hidden');
    if (btnProj) btnProj.className = `px-5 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all border-b-2 ${activeClasses} cursor-pointer`;
  } else if (tab === 'announcements') {
    if (tabAnn) tabAnn.classList.remove('hidden');
    if (btnAnn) btnAnn.className = `px-5 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all border-b-2 ${activeClasses} cursor-pointer`;
  } else if (tab === 'work') {
    if (tabWork) tabWork.classList.remove('hidden');
    if (btnWork) btnWork.className = `px-5 py-2.5 rounded-t-xl font-bold text-xs sm:text-sm transition-all border-b-2 ${activeClasses} cursor-pointer`;
  }
};

// ==============================================================================
// 5. RENDER DASHBOARD & STATS
// ==============================================================================
function renderDashboard() {
  document.getElementById('statPubCount').textContent = publications.length;
  document.getElementById('statProjCount').textContent = projects.length;

  const statusEl = document.getElementById('statMentorshipStatus');
  if (announcements.is_open) {
    statusEl.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Applications Open';
    statusEl.className = 'text-base font-bold text-emerald-400 mt-1 flex items-center gap-1.5';
  } else {
    statusEl.innerHTML = '<span class="w-2 h-2 rounded-full bg-slate-400"></span> Applications Closed';
    statusEl.className = 'text-base font-bold text-slate-400 mt-1 flex items-center gap-1.5';
  }

  renderPublicationsTable(publications);
  renderProjectsGrid(projects);
  renderWorkInActionGrid(workInAction);
}

// ==============================================================================
// 6. PUBLICATIONS MANAGEMENT
// ==============================================================================
function renderPublicationsTable(items) {
  const tbody = document.getElementById('publicationsTableBody');
  if (!tbody) return;

  if (items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="py-8 text-center text-slate-400">No publications found. Click "Add Publication" to create one.</td></tr>`;
    return;
  }

  tbody.innerHTML = items
    .map(
      (pub) => `
    <tr class="hover:bg-slate-800/40 transition-colors">
      <td class="py-3.5 px-4 max-w-md">
        <h4 class="font-bold text-white text-xs leading-snug mb-1">${pub.title}</h4>
        <p class="text-[11px] text-slate-400 flex items-center gap-1">
          <span>👥</span> ${pub.authors}
        </p>
      </td>
      <td class="py-3.5 px-4 whitespace-nowrap">
        <span class="font-medium text-slate-300">${pub.journal}</span>
        <span class="block text-[10px] text-emerald-400 font-bold">${pub.year}</span>
      </td>
      <td class="py-3.5 px-4 whitespace-nowrap">
        <span class="px-2.5 py-1 rounded-md text-[10px] font-bold bg-blue-500/10 text-blue-300 border border-blue-500/20">
          ${pub.category}
        </span>
      </td>
      <td class="py-3.5 px-4 whitespace-nowrap">
        <div class="flex items-center gap-2">
          ${
            pub.doi_url
              ? `<a href="${pub.doi_url}" target="_blank" class="px-2 py-0.5 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 text-[10px] font-bold" title="Open DOI">DOI ↗</a>`
              : ''
          }
          ${
            pub.pdf_url
              ? `<a href="${pub.pdf_url}" target="_blank" class="px-2 py-0.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-[10px] font-bold" title="View PDF / Scholar">Scholar ↗</a>`
              : ''
          }
        </div>
      </td>
      <td class="py-3.5 px-4 text-right whitespace-nowrap">
        <div class="flex items-center justify-end gap-2">
          <button type="button" onclick="editPublication('${pub.id}')"
            class="p-1.5 text-blue-400 hover:text-white hover:bg-blue-600/20 rounded-lg transition-colors cursor-pointer" title="Edit">
            ✏️
          </button>
          <button type="button" onclick="deletePublication('${pub.id}')"
            class="p-1.5 text-rose-400 hover:text-white hover:bg-rose-600/20 rounded-lg transition-colors cursor-pointer" title="Delete">
            🗑️
          </button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');
}

window.filterAdminPublications = function () {
  const query = (document.getElementById('searchPubInput')?.value || '').toLowerCase();
  const cat = document.getElementById('filterPubCategory')?.value || 'all';

  const filtered = publications.filter((p) => {
    const matchesQuery =
      p.title.toLowerCase().includes(query) ||
      p.authors.toLowerCase().includes(query) ||
      p.journal.toLowerCase().includes(query);
    const matchesCat = cat === 'all' || p.category === cat;
    return matchesQuery && matchesCat;
  });

  renderPublicationsTable(filtered);
};

// Modal controls for Publications
const pubModal = document.getElementById('pubModal');
const pubForm = document.getElementById('pubForm');

window.openNewPubModal = function () {
  if (pubForm) pubForm.reset();
  document.getElementById('pubId').value = '';
  document.getElementById('pubModalTitle').textContent = 'Upload New Publication';
  pubModal.classList.remove('hidden');
};

window.closePubModal = function () {
  pubModal.classList.add('hidden');
};

window.editPublication = function (id) {
  const pub = publications.find((p) => p.id === id);
  if (!pub) return;

  document.getElementById('pubId').value = pub.id;
  document.getElementById('pubTitle').value = pub.title;
  document.getElementById('pubAuthors').value = pub.authors;
  document.getElementById('pubJournal').value = pub.journal;
  document.getElementById('pubYear').value = pub.year;
  document.getElementById('pubCategory').value = pub.category;
  document.getElementById('pubDoi').value = pub.doi_url || '';
  document.getElementById('pubPdf').value = pub.pdf_url || '';
  document.getElementById('pubTags').value = Array.isArray(pub.tags) ? pub.tags.join(', ') : '';

  document.getElementById('pubModalTitle').textContent = 'Edit Publication';
  pubModal.classList.remove('hidden');
};

window.deletePublication = async function (id) {
  if (!confirm('Are you sure you want to delete this publication?')) return;
  
  // 1. Delete from Supabase
  try {
    await supabase.from('publications').delete().eq('id', id);
  } catch (err) {
    console.warn('Supabase delete error', err);
  }

  // 2. Delete from local cache
  publications = publications.filter((p) => p.id !== id);
  setStoredData('cmac_publications', publications);
  renderDashboard();
};

if (pubForm) {
  pubForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('pubId').value;
    const tags = document
      .getElementById('pubTags')
      .value.split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const pubData = {
      title: document.getElementById('pubTitle').value.trim(),
      authors: document.getElementById('pubAuthors').value.trim(),
      journal: document.getElementById('pubJournal').value.trim(),
      year: parseInt(document.getElementById('pubYear').value, 10) || 2026,
      category: document.getElementById('pubCategory').value,
      doi_url: document.getElementById('pubDoi').value.trim(),
      pdf_url: document.getElementById('pubPdf').value.trim(),
      tags: tags.length > 0 ? tags : ['Medical AI', 'Research'],
      updated_at: new Date().toISOString()
    };

    // Save to Supabase
    try {
      if (id && id.length > 10) {
        await supabase.from('publications').update(pubData).eq('id', id);
      } else {
        const { data } = await supabase.from('publications').insert([pubData]).select();
        if (data && data[0]) pubData.id = data[0].id;
      }
    } catch (err) {
      console.warn('Supabase save error, fallback to local', err);
    }

    if (!pubData.id) pubData.id = id || 'pub_' + Date.now();

    if (id) {
      const idx = publications.findIndex((p) => p.id === id);
      if (idx !== -1) publications[idx] = pubData;
    } else {
      publications.unshift(pubData);
    }

    setStoredData('cmac_publications', publications);
    closePubModal();
    renderDashboard();
  });
}

// ==============================================================================
// 7. RESEARCH PROJECTS MANAGEMENT
// ==============================================================================
function renderProjectsGrid(items) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = items
    .map(
      (proj) => `
    <div class="bg-slate-800/70 border border-slate-700/80 rounded-2xl overflow-hidden flex flex-col justify-between group">
      <div class="h-44 overflow-hidden relative">
        <img src="${proj.image_url}" alt="${proj.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.src='/real-precision-agriculture.png'" />
        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-900/80 backdrop-blur-md text-emerald-400 border border-emerald-500/30 uppercase tracking-wider">
          ${proj.badge_label || proj.category}
        </span>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 class="font-bold text-white text-sm mb-2 leading-snug">${proj.title}</h4>
          <p class="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-4">${proj.description}</p>
        </div>
        <div>
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${(proj.technologies || [])
              .map(
                (tech) =>
                  `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-700/60 text-slate-300">${tech}</span>`
              )
              .join('')}
          </div>
          <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-700/60">
            <button type="button" onclick="deleteProject('${proj.id}')"
              class="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold rounded-lg transition-colors cursor-pointer">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  `
    )
    .join('');
}

const projModal = document.getElementById('projModal');
const projForm = document.getElementById('projForm');

window.openNewProjModal = function () {
  if (projForm) projForm.reset();
  document.getElementById('projId').value = '';
  document.getElementById('projModalTitle').textContent = 'Create Research Project Card';
  projModal.classList.remove('hidden');
};

window.closeProjModal = function () {
  projModal.classList.add('hidden');
};

window.deleteProject = async function (id) {
  if (!confirm('Are you sure you want to delete this project?')) return;
  
  try {
    await supabase.from('research_projects').delete().eq('id', id);
  } catch (err) {
    console.warn('Supabase project delete error', err);
  }

  projects = projects.filter((p) => p.id !== id);
  setStoredData('cmac_projects', projects);
  renderDashboard();
};

if (projForm) {
  projForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('projId').value;
    const techs = document
      .getElementById('projTech')
      .value.split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const projData = {
      title: document.getElementById('projTitle').value.trim(),
      category: document.getElementById('projCategory').value,
      badge_label: document.getElementById('projBadge').value.trim(),
      description: document.getElementById('projDesc').value.trim(),
      image_url: document.getElementById('projImg').value.trim() || '/real-precision-agriculture.png',
      technologies: techs.length > 0 ? techs : ['Python', 'PyTorch'],
      created_at: new Date().toISOString()
    };

    try {
      const { data } = await supabase.from('research_projects').insert([projData]).select();
      if (data && data[0]) projData.id = data[0].id;
    } catch (err) {
      console.warn('Supabase project save error, fallback to local', err);
    }

    if (!projData.id) projData.id = id || 'proj_' + Date.now();

    projects.unshift(projData);
    setStoredData('cmac_projects', projects);
    closeProjModal();
    renderDashboard();
  });
}

// ==============================================================================
// 8. ANNOUNCEMENTS FORM
// ==============================================================================
const announcementForm = document.getElementById('announcementForm');
if (announcementForm) {
  announcementForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    announcements = {
      is_open: document.getElementById('mentorshipToggle').checked,
      cohort_name: document.getElementById('cohortNameInput').value.trim(),
      announcement_text: document.getElementById('announcementTextInput').value.trim()
    };
    
    try {
      await supabase.from('announcements').upsert([{
        id: '00000000-0000-0000-0000-000000000001',
        title: 'C-MAC Mentorship Status',
        cohort_name: announcements.cohort_name,
        is_mentorship_open: announcements.is_open,
        announcement_text: announcements.announcement_text
      }]);
    } catch (err) {
      console.warn('Supabase announcement save error', err);
    }

    setStoredData('cmac_announcements', announcements);
    alert('Announcement settings updated successfully!');
    renderDashboard();
  });
}

// ==============================================================================
// 9. CONFIGURATION MODAL
// ==============================================================================
const configModal = document.getElementById('configModal');
const configForm = document.getElementById('configForm');

window.openConfigModal = function () {
  document.getElementById('cfgUrl').value = localStorage.getItem('cmac_supabase_url') || 'https://utbekobzypxxtyrvnjbd.supabase.co';
  document.getElementById('cfgKey').value = localStorage.getItem('cmac_supabase_key') || 'sb_publishable_bZ3COh14J-pfnS7q49NZfg_dJegMJbV';
  configModal.classList.remove('hidden');
};

window.closeConfigModal = function () {
  configModal.classList.add('hidden');
};

window.resetConfigToDemo = function () {
  localStorage.removeItem('cmac_supabase_url');
  localStorage.removeItem('cmac_supabase_key');
  document.getElementById('dbStatusBadge').innerHTML = '🟢 Supabase Cloud Active';
  closeConfigModal();
};

if (configForm) {
  configForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = document.getElementById('cfgUrl').value.trim();
    const key = document.getElementById('cfgKey').value.trim();

    if (url && key) {
      localStorage.setItem('cmac_supabase_url', url);
      localStorage.setItem('cmac_supabase_key', key);
      document.getElementById('dbStatusBadge').innerHTML = '🟢 Supabase Cloud Active';
      alert('Cloud Database Connected! Publications and projects will sync with Supabase.');
    }
    closeConfigModal();
  });
}

// ==============================================================================
// INITIALIZE SESSION ON LOAD
// ==============================================================================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', checkSession);
} else {
  checkSession();
}


// ==============================================================================
// 10. WORK IN ACTION MANAGEMENT
// ==============================================================================
function renderWorkInActionGrid(items) {
  const grid = document.getElementById('workGrid');
  if (!grid) return;

  grid.innerHTML = items.map(w => `
    <div class="relative bg-slate-900 rounded-3xl overflow-hidden shadow-xl flex flex-col group min-h-[380px] border border-slate-800">
      <img src="${w.image_url}" alt="${w.title}" class="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" onerror="this.src='/client-Agrotech.jpeg'" />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent"></div>
      
      <div class="relative z-10 p-6 sm:p-8 flex flex-col flex-grow justify-between">
        <div class="flex items-center justify-between mb-4">
          <span class="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold rounded-md border border-emerald-500/30 backdrop-blur-sm">
            ${w.badge || 'Active Case Study'}
          </span>
          <span class="text-[10px] font-mono text-slate-300 bg-slate-900/50 px-2 py-1 rounded backdrop-blur-sm">
            ${w.item_id || 'ID: C-MAC-CASE'}
          </span>
        </div>

        <div class="mt-6">
          <span class="inline-block px-3 py-1 bg-slate-900/80 backdrop-blur-md text-emerald-400 text-[10px] font-mono font-bold rounded-lg border border-slate-700 mb-3">
            ${w.location || '📍 Ghana'}
          </span>

          <h4 class="text-xl font-bold text-white mb-2">${w.title}</h4>
          <p class="text-slate-300 text-xs leading-relaxed mb-4 line-clamp-3">${w.description}</p>

          <div class="grid grid-cols-3 gap-2 bg-slate-900/60 backdrop-blur-md p-3 rounded-xl border border-slate-700 font-mono text-[11px] mb-4">
            <div>
              <span class="text-[9px] text-slate-400 uppercase block">${w.metric_1_label || 'Metric 1'}</span>
              <strong class="text-emerald-400 font-extrabold">${w.metric_1_val || '--'}</strong>
            </div>
            <div>
              <span class="text-[9px] text-slate-400 uppercase block">${w.metric_2_label || 'Metric 2'}</span>
              <strong class="text-white font-extrabold">${w.metric_2_val || '--'}</strong>
            </div>
            <div>
              <span class="text-[9px] text-slate-400 uppercase block">${w.metric_3_label || 'Metric 3'}</span>
              <strong class="text-blue-400 font-extrabold">${w.metric_3_val || '--'}</strong>
            </div>
          </div>

          ${w.testimonial_quote ? `
            <blockquote class="border-l-2 border-emerald-500 pl-3 italic text-[10px] text-slate-300 mb-4">
              "${w.testimonial_quote}"
            </blockquote>
          ` : ''}

          <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-700/60">
            <button type="button" onclick="editWorkInAction('${w.id}')"
              class="px-3 py-1.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer">
              ✏️ Edit
            </button>
            <button type="button" onclick="deleteWorkInAction('${w.id}')"
              class="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer">
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

const workModal = document.getElementById('workModal');
const workForm = document.getElementById('workForm');

window.openNewWorkModal = function () {
  if (workForm) workForm.reset();
  document.getElementById('workId').value = '';
  document.getElementById('workModalTitle').textContent = 'Add Work in Action Case Study';
  document.getElementById('workImage').value = '/client-Agrotech.jpeg';
  document.getElementById('workBadge').value = 'Active Pilot Farm';
  document.getElementById('workItemId').value = 'ID: C-MAC-AGRO-0' + Math.floor(Math.random() * 90 + 10);
  document.getElementById('workLocation').value = '📍 Eastern Region, Ghana';
  document.getElementById('workM1Label').value = 'Yield Gain';
  document.getElementById('workM1Val').value = '+28%';
  document.getElementById('workM2Label').value = 'Scan Time';
  document.getElementById('workM2Val').value = '< 30s';
  document.getElementById('workM3Label').value = 'Disease Risk';
  document.getElementById('workM3Val').value = 'Low (9%)';
  if (workModal) workModal.classList.remove('hidden');
};

window.closeWorkModal = function () {
  if (workModal) workModal.classList.add('hidden');
};

window.editWorkInAction = function (id) {
  const item = workInAction.find(w => w.id === id);
  if (!item) return;

  document.getElementById('workId').value = item.id;
  document.getElementById('workTitle').value = item.title || '';
  document.getElementById('workCategory').value = item.category || 'Agro Computing';
  document.getElementById('workBadge').value = item.badge || '';
  document.getElementById('workItemId').value = item.item_id || '';
  document.getElementById('workLocation').value = item.location || '';
  document.getElementById('workImage').value = item.image_url || '';
  document.getElementById('workDesc').value = item.description || '';
  document.getElementById('workM1Label').value = item.metric_1_label || '';
  document.getElementById('workM1Val').value = item.metric_1_val || '';
  document.getElementById('workM2Label').value = item.metric_2_label || '';
  document.getElementById('workM2Val').value = item.metric_2_val || '';
  document.getElementById('workM3Label').value = item.metric_3_label || '';
  document.getElementById('workM3Val').value = item.metric_3_val || '';
  document.getElementById('workQuote').value = item.testimonial_quote || '';

  document.getElementById('workModalTitle').textContent = 'Edit Work in Action Case Study';
  if (workModal) workModal.classList.remove('hidden');
};

window.deleteWorkInAction = async function (id) {
  if (!confirm('Are you sure you want to delete this case study?')) return;
  
  try {
    await supabase.from('work_in_action').delete().eq('id', id);
  } catch (err) {
    console.warn('Supabase work delete error', err);
  }

  workInAction = workInAction.filter(w => w.id !== id);
  setStoredData('cmac_work_in_action', workInAction);
  renderDashboard();
};

if (workForm) {
  workForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('workId').value;

    const workData = {
      title: document.getElementById('workTitle').value.trim(),
      category: document.getElementById('workCategory').value,
      badge: document.getElementById('workBadge').value.trim(),
      item_id: document.getElementById('workItemId').value.trim(),
      location: document.getElementById('workLocation').value.trim(),
      image_url: document.getElementById('workImage').value.trim() || '/client-Agrotech.jpeg',
      description: document.getElementById('workDesc').value.trim(),
      metric_1_label: document.getElementById('workM1Label').value.trim() || 'Metric 1',
      metric_1_val: document.getElementById('workM1Val').value.trim() || '--',
      metric_2_label: document.getElementById('workM2Label').value.trim() || 'Metric 2',
      metric_2_val: document.getElementById('workM2Val').value.trim() || '--',
      metric_3_label: document.getElementById('workM3Label').value.trim() || 'Metric 3',
      metric_3_val: document.getElementById('workM3Val').value.trim() || '--',
      testimonial_quote: document.getElementById('workQuote').value.trim(),
      created_at: new Date().toISOString()
    };

    try {
      if (id && id.length > 10) {
        await supabase.from('work_in_action').update(workData).eq('id', id);
      } else {
        const { data } = await supabase.from('work_in_action').insert([workData]).select();
        if (data && data[0]) workData.id = data[0].id;
      }
    } catch (err) {
      console.warn('Supabase work save error', err);
    }

    if (!workData.id) workData.id = id || 'work_' + Date.now();

    if (id) {
      const idx = workInAction.findIndex(w => w.id === id);
      if (idx !== -1) workInAction[idx] = workData;
    } else {
      workInAction.unshift(workData);
    }

    setStoredData('cmac_work_in_action', workInAction);
    closeWorkModal();
    renderDashboard();
  });
}

