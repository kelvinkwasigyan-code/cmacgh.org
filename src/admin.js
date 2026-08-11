/**
 * C-MAC GHANA ADMIN PORTAL CONTROLLER
 * Project: https://utbekobzypxxtyrvnjbd.supabase.co
 * Connects directly to Supabase with automatic local fallback & Light Glassmorphism UI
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

const DEFAULT_WORK_IN_ACTION = [
  {
    id: 'w1',
    title: 'Smart Crop Health Monitoring',
    category: 'Agro Computing',
    badge: 'Active Pilot Farm',
    location: 'Eastern Region, Ghana',
    description: 'Deploying C-MAC mobile edge nodes to perform early leaf pathology screening and soil moisture analysis directly in the field with local farmers.',
    image_url: '/client-Agrotech.jpeg',
    video_url: '/Workfield-video.mp4',
    testimonial_quote: 'Having real-time AI diagnostics right here on the farm helps us detect early fungal infestation before it spreads.',
    created_at: new Date().toISOString()
  },
  {
    id: 'w2',
    title: 'Clinical Point-of-Care Diagnostics',
    category: 'Medical AI',
    badge: 'Regional Health Center Pilot',
    location: 'Ashanti Region, Ghana',
    description: 'Edge-computed automated screening models running on offline clinical tablets to aid community health workers in triage and rapid medical evaluation.',
    image_url: '/medical-computin(2).jpeg',
    video_url: '',
    testimonial_quote: 'Fast offline diagnostic inference enables our rural health centers to triage high-risk patients efficiently.',
    created_at: new Date().toISOString()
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
    testimonial_quote: 'Collaborating on the ground ensures our computational solutions address real-world community constraints.',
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
let workInAction = getStoredData('cmac_work_in_action', DEFAULT_WORK_IN_ACTION);
let announcements = getStoredData('cmac_announcements', {
  cohort_name: 'Cohort 2026',
  is_open: true,
  announcement_text: 'Mentorship is now open! Apply for Cohort 2026'
});

// Sync from Supabase on load
async function syncFromSupabase() {
  try {
    const { data: pubs, error: pubErr } = await supabase
      .from('publications')
      .select('*')
      .order('year', { ascending: false });

    if (!pubErr && pubs && pubs.length > 0) {
      publications = pubs;
      setStoredData('cmac_publications', publications);
    }

    const { data: projs, error: projErr } = await supabase
      .from('research_projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!projErr && projs && projs.length > 0) {
      projects = projs;
      setStoredData('cmac_projects', projects);
    }

    const { data: works, error: workErr } = await supabase
      .from('work_in_action')
      .select('*')
      .order('created_at', { ascending: false });

    if (!workErr && works && works.length > 0) {
      workInAction = works;
      setStoredData('cmac_work_in_action', workInAction);
    }

    renderDashboard();
  } catch (err) {
    console.warn('Supabase initial sync skipped, using cached/demo data', err);
  }
}

// ==============================================================================
// 3. AUTHENTICATION CONTROLLER & REGISTRATION LOCK SWITCH
// ==============================================================================
// Set to TRUE right now so all directors can register their accounts.
// Change to FALSE whenever you want to permanently lock registration.
const ALLOW_DIRECTOR_REGISTRATION = true;

const authScreen = document.getElementById('authScreen');
const adminApp = document.getElementById('adminApp');
const loginForm = document.getElementById('loginForm');
const authAlert = document.getElementById('authAlert');

function checkSession() {
  const session = localStorage.getItem('cmac_admin_session');
  if (session === 'active') {
    authScreen.classList.add('hidden');
    adminApp.classList.remove('hidden');

    const email = localStorage.getItem('cmac_admin_email') || 'director@cmacgh.org';
    const emailLower = email.toLowerCase();

    let name = 'C-MAC Director';
    let initials = 'DR';

    if (emailLower.includes('justice')) {
      name = 'Justice Williams Asare';
      initials = 'JA';
    } else if (emailLower.includes('nana')) {
      name = 'Nana Akwasi Asare';
      initials = 'NA';
    } else if (emailLower.includes('kyei') || emailLower.includes('emmanuel')) {
      name = 'Emmanuel Akwah Kyei';
      initials = 'EK';
    } else {
      const storedName = localStorage.getItem('cmac_admin_name');
      if (storedName) {
        name = storedName;
        const parts = name.split(' ');
        initials = parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].slice(0, 2).toUpperCase();
      } else {
        const userPart = email.split('@')[0];
        initials = userPart.slice(0, 2).toUpperCase();
        name = userPart.charAt(0).toUpperCase() + userPart.slice(1) + ' (Director)';
      }
    }

    const avatarEl = document.getElementById('adminAvatarInitials');
    const nameEl = document.getElementById('adminDisplayName');
    const emailEl = document.getElementById('adminDisplayEmail');

    if (avatarEl) avatarEl.textContent = initials;
    if (nameEl) nameEl.textContent = name;
    if (emailEl) emailEl.textContent = email;

    renderDashboard();
    syncFromSupabase();
  } else {
    authScreen.classList.remove('hidden');
    adminApp.classList.add('hidden');

    resetLoginFormToFreshState();

    // If registration is locked, hide the Register Director tab
    const btnUp = document.getElementById('tabModeSignUp');
    const tabsContainer = document.getElementById('authTabsContainer');
    if (!ALLOW_DIRECTOR_REGISTRATION) {
      if (btnUp) btnUp.classList.add('hidden');
      if (tabsContainer) tabsContainer.classList.add('hidden');
    } else {
      if (btnUp) btnUp.classList.remove('hidden');
      if (tabsContainer) tabsContainer.classList.remove('hidden');
    }
  }
}

function resetLoginFormToFreshState() {
  // Clear all login and recovery input fields
  const emailInput = document.getElementById('loginEmail');
  const passInput = document.getElementById('loginPassword');
  const nameInput = document.getElementById('loginName');
  const recPass1 = document.getElementById('recoveryNewPassword');
  const recPass2 = document.getElementById('recoveryConfirmPassword');

  if (emailInput) emailInput.value = '';
  if (passInput) {
    passInput.value = '';
    passInput.type = 'password';
  }
  if (nameInput) nameInput.value = '';
  if (recPass1) {
    recPass1.value = '';
    recPass1.type = 'password';
  }
  if (recPass2) {
    recPass2.value = '';
    recPass2.type = 'password';
  }

  // Hide and wipe alert messages
  const authAlert = document.getElementById('authAlert');
  const authSuccess = document.getElementById('authSuccessAlert');
  if (authAlert) {
    authAlert.classList.add('hidden');
    authAlert.textContent = '';
  }
  if (authSuccess) {
    authSuccess.classList.add('hidden');
    authSuccess.textContent = '';
  }

  // Reset auth mode back to signin
  setAuthMode('signin');
}

let authMode = 'signin';

window.setAuthMode = function (mode) {
  if (mode === 'signup' && !ALLOW_DIRECTOR_REGISTRATION) {
    alert('Director registration is currently locked.');
    mode = 'signin';
  }
  authMode = mode;
  const tabsContainer = document.getElementById('authTabsContainer');
  const recoveryHeader = document.getElementById('authRecoveryHeader');
  const recoveryTitle = document.getElementById('recoveryTitleText');
  const recoverySubtitle = document.getElementById('recoverySubtitleText');

  const btnIn = document.getElementById('tabModeSignIn');
  const btnUp = document.getElementById('tabModeSignUp');
  const submitBtn = document.getElementById('loginBtn');

  const nameBox = document.getElementById('nameFieldContainer');
  const emailBox = document.getElementById('emailFieldContainer');
  const passBox = document.getElementById('passwordFieldContainer');
  const recoveryBox = document.getElementById('recoveryFieldsContainer');

  const authAlert = document.getElementById('authAlert');
  const authSuccess = document.getElementById('authSuccessAlert');
  if (authAlert) authAlert.classList.add('hidden');
  if (authSuccess) authSuccess.classList.add('hidden');

  const activeTabClass = 'flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold shadow-sm transition-all cursor-pointer';
  const inactiveTabClass = 'flex-1 py-2.5 rounded-xl text-slate-500 hover:text-slate-900 font-bold transition-all cursor-pointer';

  if (mode === 'signup') {
    if (tabsContainer) tabsContainer.classList.remove('hidden');
    if (recoveryHeader) recoveryHeader.classList.add('hidden');

    if (btnUp) btnUp.className = activeTabClass;
    if (btnIn) btnIn.className = inactiveTabClass;

    if (nameBox) nameBox.classList.remove('hidden');
    if (emailBox) emailBox.classList.remove('hidden');
    if (passBox) passBox.classList.remove('hidden');
    if (recoveryBox) recoveryBox.classList.add('hidden');

    if (submitBtn) {
      submitBtn.innerHTML = `
        <span>Register Director Account</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
      `;
    }
  } else if (mode === 'forgot') {
    if (tabsContainer) tabsContainer.classList.add('hidden');
    if (recoveryHeader) recoveryHeader.classList.remove('hidden');
    if (recoveryTitle) recoveryTitle.textContent = 'Forgot Your Password?';
    if (recoverySubtitle) recoverySubtitle.textContent = "Enter your registered director email and we'll send a secure password reset link directly to your inbox.";

    if (nameBox) nameBox.classList.add('hidden');
    if (emailBox) emailBox.classList.remove('hidden');
    if (passBox) passBox.classList.add('hidden');
    if (recoveryBox) recoveryBox.classList.add('hidden');

    if (submitBtn) {
      submitBtn.innerHTML = `
        <span>Send Password Reset Link</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
      `;
    }
  } else if (mode === 'recovery') {
    if (tabsContainer) tabsContainer.classList.add('hidden');
    if (recoveryHeader) recoveryHeader.classList.remove('hidden');
    if (recoveryTitle) recoveryTitle.textContent = 'Set New Password';
    if (recoverySubtitle) recoverySubtitle.textContent = 'Enter your new director account password below to finish recovery.';

    if (nameBox) nameBox.classList.add('hidden');
    if (emailBox) emailBox.classList.add('hidden');
    if (passBox) passBox.classList.add('hidden');
    if (recoveryBox) recoveryBox.classList.remove('hidden');

    if (submitBtn) {
      submitBtn.innerHTML = `
        <span>Update Password &amp; Log In</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      `;
    }
  } else {
    // Default 'signin'
    if (tabsContainer) tabsContainer.classList.remove('hidden');
    if (recoveryHeader) recoveryHeader.classList.add('hidden');

    if (btnIn) btnIn.className = activeTabClass;
    if (btnUp) btnUp.className = inactiveTabClass;

    if (nameBox) nameBox.classList.add('hidden');
    if (emailBox) emailBox.classList.remove('hidden');
    if (passBox) passBox.classList.remove('hidden');
    if (recoveryBox) recoveryBox.classList.add('hidden');

    if (submitBtn) {
      submitBtn.innerHTML = `
        <span>Sign In to Portal</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
      `;
    }
  }
};

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail')?.value.trim() || '';
    const pass = document.getElementById('loginPassword')?.value.trim() || '';
    const fullName = document.getElementById('loginName')?.value.trim() || 'C-MAC Director';
    
    const authAlert = document.getElementById('authAlert');
    const authSuccess = document.getElementById('authSuccessAlert');
    if (authAlert) authAlert.classList.add('hidden');
    if (authSuccess) authSuccess.classList.add('hidden');

    // 1. FORGOT PASSWORD MODE
    if (authMode === 'forgot') {
      if (!email || !email.includes('@')) {
        authAlert.textContent = 'Please enter a valid email address.';
        authAlert.classList.remove('hidden');
        return;
      }

      try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + '/admin.html'
        });

        if (error) {
          authAlert.textContent = error.message;
          authAlert.classList.remove('hidden');
        } else {
          authSuccess.innerHTML = `
            <strong>Reset link sent!</strong><br />
            A secure recovery email has been sent to <strong>${email}</strong>. Please check your inbox (and spam/junk folder) and click the link to reset your password.
          `;
          authSuccess.classList.remove('hidden');
        }
      } catch (err) {
        authAlert.textContent = 'Password reset request failed: ' + err.message;
        authAlert.classList.remove('hidden');
      }
      return;
    }

    // 2. RECOVERY (SET NEW PASSWORD) MODE
    if (authMode === 'recovery') {
      const p1 = document.getElementById('recoveryNewPassword')?.value.trim() || '';
      const p2 = document.getElementById('recoveryConfirmPassword')?.value.trim() || '';

      if (p1.length < 6) {
        authAlert.textContent = 'Password must be at least 6 characters long.';
        authAlert.classList.remove('hidden');
        return;
      }
      if (p1 !== p2) {
        authAlert.textContent = 'New passwords do not match. Please verify.';
        authAlert.classList.remove('hidden');
        return;
      }

      try {
        const { data, error } = await supabase.auth.updateUser({ password: p1 });
        if (error) {
          authAlert.textContent = error.message;
          authAlert.classList.remove('hidden');
        } else {
          localStorage.setItem('cmac_admin_session', 'active');
          if (data?.user?.email) localStorage.setItem('cmac_admin_email', data.user.email);
          alert('Password successfully reset! Welcome to the portal.');
          window.location.hash = '';
          checkSession();
        }
      } catch (err) {
        authAlert.textContent = 'Failed to set new password: ' + err.message;
        authAlert.classList.remove('hidden');
      }
      return;
    }

    // 3. REGISTER DIRECTOR (SIGNUP) MODE
    if (authMode === 'signup') {
      if (!ALLOW_DIRECTOR_REGISTRATION) {
        authAlert.textContent = 'Director registration is locked. Please sign in with your credentials.';
        authAlert.classList.remove('hidden');
        return;
      }

      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: pass,
          options: { data: { role: 'admin', name: fullName } }
        });

        if (error) {
          authAlert.textContent = error.message;
          authAlert.classList.remove('hidden');
          return;
        }

        if (data?.user) {
          localStorage.setItem('cmac_admin_session', 'active');
          localStorage.setItem('cmac_admin_email', email);
          localStorage.setItem('cmac_admin_name', fullName);
          alert(`Welcome Director ${fullName}! Your account has been registered.`);
          checkSession();
          return;
        }
      } catch (err) {
        authAlert.textContent = 'Registration error: ' + err.message;
        authAlert.classList.remove('hidden');
        return;
      }
    } else {
      // 4. SIGN IN MODE
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password: pass
        });

        if (error) {
          authAlert.textContent = error.message || 'Invalid email or password. Please check your credentials and try again.';
          authAlert.classList.remove('hidden');
          return;
        }

        if (data?.session) {
          localStorage.setItem('cmac_admin_session', 'active');
          localStorage.setItem('cmac_admin_email', email);
          if (data.session.user?.user_metadata?.name) {
            localStorage.setItem('cmac_admin_name', data.session.user.user_metadata.name);
          }
          checkSession();
          return;
        } else {
          authAlert.textContent = 'Invalid credentials. If you forgot your password, click "Forgot Password?" above.';
          authAlert.classList.remove('hidden');
          return;
        }
      } catch (err) {
        authAlert.textContent = 'Sign in error: ' + (err.message || 'Please check your connection and credentials.');
        authAlert.classList.remove('hidden');
        return;
      }
    }
  });
}

// Listen for Supabase password recovery events from email links
try {
  supabase.auth.onAuthStateChange(async (event) => {
    if (event === 'PASSWORD_RECOVERY') {
      const authScr = document.getElementById('authScreen');
      const appScr = document.getElementById('adminApp');
      if (authScr) authScr.classList.remove('hidden');
      if (appScr) appScr.classList.add('hidden');
      setAuthMode('recovery');
    }
  });
} catch (e) {}

// Check on initial page load if redirected with recovery token in URL hash
if (typeof window !== 'undefined' && window.location.hash) {
  if (window.location.hash.includes('type=recovery') || window.location.hash.includes('access_token')) {
    const authScr = document.getElementById('authScreen');
    const appScr = document.getElementById('adminApp');
    if (authScr) authScr.classList.remove('hidden');
    if (appScr) appScr.classList.add('hidden');
    setAuthMode('recovery');
  }
}

window.logoutAdmin = async function () {
  try {
    await supabase.auth.signOut();
  } catch (e) { }

  // Clear all local session storage
  localStorage.removeItem('cmac_admin_session');
  localStorage.removeItem('cmac_admin_email');
  localStorage.removeItem('cmac_admin_name');

  // Clear URL hash
  if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
    window.history.replaceState(null, '', window.location.pathname);
  }

  // Close any open modals
  if (typeof closeProfileSettingsModal === 'function') closeProfileSettingsModal();
  if (typeof closePubModal === 'function') closePubModal();
  if (typeof closeProjModal === 'function') closeProjModal();
  if (typeof closeWorkModal === 'function') closeWorkModal();

  // Reset tab selection to default
  if (typeof switchAdminTab === 'function') switchAdminTab('publications');

  // Reset login form inputs and alerts to pristine fresh state
  resetLoginFormToFreshState();

  // Re-run session check
  checkSession();
};

// ==============================================================================
// 4. TAB SWITCHER (LIGHT GLASS PILL NAVIGATION)
// ==============================================================================
window.switchAdminTab = function (tab) {
  const tabPub = document.getElementById('tabPublications');
  const tabProj = document.getElementById('tabProjects');
  const tabWork = document.getElementById('tabWork');
  const tabAnn = document.getElementById('tabAnnouncements');
  const tabProf = document.getElementById('tabProfile');

  const btnPub = document.getElementById('tabBtnPub');
  const btnProj = document.getElementById('tabBtnProj');
  const btnWork = document.getElementById('tabBtnWork');
  const btnAnn = document.getElementById('tabBtnAnnounce');
  const btnProf = document.getElementById('tabBtnProfile');

  const activeClasses = 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm font-bold';
  const inactiveClasses = 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 font-bold';

  if (tabPub) tabPub.classList.add('hidden');
  if (tabProj) tabProj.classList.add('hidden');
  if (tabWork) tabWork.classList.add('hidden');
  if (tabAnn) tabAnn.classList.add('hidden');
  if (tabProf) tabProf.classList.add('hidden');

  if (btnPub) btnPub.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${inactiveClasses} cursor-pointer whitespace-nowrap`;
  if (btnProj) btnProj.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${inactiveClasses} cursor-pointer whitespace-nowrap`;
  if (btnWork) btnWork.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${inactiveClasses} cursor-pointer whitespace-nowrap`;
  if (btnAnn) btnAnn.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${inactiveClasses} cursor-pointer whitespace-nowrap`;
  if (btnProf) btnProf.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${inactiveClasses} cursor-pointer whitespace-nowrap`;

  if (tab === 'publications') {
    if (tabPub) tabPub.classList.remove('hidden');
    if (btnPub) btnPub.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${activeClasses} cursor-pointer whitespace-nowrap`;
  } else if (tab === 'projects') {
    if (tabProj) tabProj.classList.remove('hidden');
    if (btnProj) btnProj.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${activeClasses} cursor-pointer whitespace-nowrap`;
  } else if (tab === 'work') {
    if (tabWork) tabWork.classList.remove('hidden');
    if (btnWork) btnWork.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${activeClasses} cursor-pointer whitespace-nowrap`;
  } else if (tab === 'announcements') {
    if (tabAnn) tabAnn.classList.remove('hidden');
    if (btnAnn) btnAnn.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${activeClasses} cursor-pointer whitespace-nowrap`;
  } else if (tab === 'profile') {
    if (tabProf) tabProf.classList.remove('hidden');
    if (btnProf) btnProf.className = `px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${activeClasses} cursor-pointer whitespace-nowrap`;
    populateProfileTabFields();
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
    statusEl.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Applications Open';
    statusEl.className = 'text-sm font-bold text-emerald-700 mt-1 flex items-center gap-1.5';
  } else {
    statusEl.innerHTML = '<span class="w-2 h-2 rounded-full bg-slate-400"></span> Applications Closed';
    statusEl.className = 'text-sm font-bold text-slate-500 mt-1 flex items-center gap-1.5';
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
    tbody.innerHTML = `<tr><td colspan="5" class="py-10 text-center text-slate-400 font-medium">No publications found. Click "Add Paper" to create one.</td></tr>`;
    return;
  }

  tbody.innerHTML = items
    .map(
      (pub) => `
    <tr class="hover:bg-emerald-50/50 transition-colors">
      <td class="py-4 px-5 max-w-md">
        <h4 class="font-bold text-slate-900 text-xs leading-snug mb-1">${pub.title}</h4>
        <p class="text-[11px] text-slate-500 flex items-center gap-1.5 font-medium">
          <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          <span>${pub.authors}</span>
        </p>
      </td>
      <td class="py-4 px-5 whitespace-nowrap">
        <span class="font-medium text-slate-700">${pub.journal}</span>
        <span class="block text-[10px] text-emerald-700 font-mono font-bold mt-0.5">${pub.year}</span>
      </td>
      <td class="py-4 px-5 whitespace-nowrap">
        <span class="px-3 py-1 rounded-xl text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
          ${pub.category}
        </span>
      </td>
      <td class="py-4 px-5 whitespace-nowrap">
        <div class="flex items-center gap-2">
          ${pub.doi_url
          ? `<a href="${pub.doi_url}" target="_blank" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold border border-slate-200 inline-flex items-center gap-1" title="Open DOI"><span>DOI</span> <svg class="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg></a>`
          : ''
        }
          ${pub.pdf_url
          ? `<a href="${pub.pdf_url}" target="_blank" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[10px] font-bold border border-emerald-200 inline-flex items-center gap-1" title="View Scholar"><span>Scholar</span> <svg class="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg></a>`
          : ''
        }
        </div>
      </td>
      <td class="py-4 px-5 text-right whitespace-nowrap">
        <div class="flex items-center justify-end gap-1.5">
          <button type="button" onclick="editPublication('${pub.id}')"
            class="p-2 text-emerald-700 hover:text-emerald-900 hover:bg-emerald-100/80 rounded-xl transition-colors cursor-pointer" title="Edit Paper">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
          </button>
          <button type="button" onclick="deletePublication('${pub.id}')"
            class="p-2 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer" title="Delete Paper">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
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

const pubModal = document.getElementById('pubModal');
const pubForm = document.getElementById('pubForm');

window.openNewPubModal = function () {
  if (pubForm) pubForm.reset();
  document.getElementById('pubId').value = '';
  document.getElementById('pubModalTitle').textContent = 'Upload New Publication';
  if (pubModal) pubModal.classList.remove('hidden');
};

window.closePubModal = function () {
  if (pubModal) pubModal.classList.add('hidden');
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
  if (pubModal) pubModal.classList.remove('hidden');
};

window.deletePublication = async function (id) {
  if (!confirm('Are you sure you want to delete this publication?')) return;

  try {
    await supabase.from('publications').delete().eq('id', id);
  } catch (err) {
    console.warn('Supabase delete error', err);
  }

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
    <div class="light-glass-panel light-glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between group transition-all duration-300">
      <div class="h-44 overflow-hidden relative">
        <img src="${proj.image_url}" alt="${proj.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="this.src='/real-precision-agriculture.png'" />
        <span class="absolute top-3 left-3 px-3 py-1 rounded-xl text-[10px] font-bold bg-white/90 backdrop-blur-md text-emerald-800 border border-emerald-200 uppercase tracking-wider font-mono shadow-xs">
          ${proj.badge_label || proj.category}
        </span>
      </div>
      <div class="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h4 class="font-bold text-slate-900 text-base mb-2 leading-snug">${proj.title}</h4>
          <p class="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">${proj.description}</p>
        </div>
        <div>
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${(proj.technologies || [])
          .map(
            (tech) =>
              `<span class="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 border border-slate-200 text-slate-700">${tech}</span>`
          )
          .join('')}
          </div>
          <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onclick="deleteProject('${proj.id}')"
              class="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-xl transition-colors cursor-pointer">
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

// Project & Work Image Upload Handlers (Local Computer Storage)
window.handleProjImageUpload = function (event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
    const imgInput = document.getElementById('projImg');
    const imgPreview = document.getElementById('projImagePreview');
    const fileNameEl = document.getElementById('projImageFileName');

    if (imgInput) imgInput.value = dataUrl;
    if (imgPreview) imgPreview.src = dataUrl;
    if (fileNameEl) fileNameEl.textContent = file.name;
  };
  reader.readAsDataURL(file);
};

window.handleWorkImageUpload = function (event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
    const imgInput = document.getElementById('workImage');
    const imgPreview = document.getElementById('workImagePreview');
    const fileNameEl = document.getElementById('workImageFileName');

    if (imgInput) imgInput.value = dataUrl;
    if (imgPreview) imgPreview.src = dataUrl;
    if (fileNameEl) fileNameEl.textContent = file.name;
  };
  reader.readAsDataURL(file);
};

const projModal = document.getElementById('projModal');
const projForm = document.getElementById('projForm');

window.openNewProjModal = function () {
  if (projForm) projForm.reset();
  document.getElementById('projId').value = '';
  document.getElementById('projModalTitle').textContent = 'Create Research Project Card';
  document.getElementById('projImg').value = '/real-precision-agriculture.png';
  const preview = document.getElementById('projImagePreview');
  if (preview) preview.src = '/real-precision-agriculture.png';
  const fileName = document.getElementById('projImageFileName');
  if (fileName) fileName.textContent = 'real-precision-agriculture.png';
  if (projModal) projModal.classList.remove('hidden');
};

window.closeProjModal = function () {
  if (projModal) projModal.classList.add('hidden');
};

if (projForm) {
  projForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('projId').value;
    const techStr = document.getElementById('projTech').value.trim();

    const projData = {
      title: document.getElementById('projTitle').value.trim(),
      category: document.getElementById('projCategory').value,
      badge_label: document.getElementById('projBadge').value.trim(),
      description: document.getElementById('projDesc').value.trim(),
      image_url: document.getElementById('projImg').value.trim() || '/real-precision-agriculture.png',
      technologies: techStr ? techStr.split(',').map((t) => t.trim()) : [],
      created_at: new Date().toISOString()
    };

    try {
      if (id && id.length > 10) {
        await supabase.from('research_projects').update(projData).eq('id', id);
      } else {
        const { data } = await supabase.from('research_projects').insert([projData]).select();
        if (data && data[0]) projData.id = data[0].id;
      }
    } catch (err) {
      console.warn('Supabase project save error, fallback to local', err);
    }

    if (!projData.id) projData.id = id || 'proj_' + Date.now();

    if (id) {
      const idx = projects.findIndex((p) => p.id === id);
      if (idx !== -1) projects[idx] = projData;
    } else {
      projects.unshift(projData);
    }

    setStoredData('cmac_projects', projects);
    closeProjModal();
    renderDashboard();
  });
}

window.deleteProject = async function (id) {
  if (!confirm('Are you sure you want to delete this project card?')) return;

  try {
    await supabase.from('research_projects').delete().eq('id', id);
  } catch (err) {
    console.warn('Supabase project delete error', err);
  }

  projects = projects.filter((p) => p.id !== id);
  setStoredData('cmac_projects', projects);
  renderDashboard();
};

// ==============================================================================
// 8. WORK IN ACTION MANAGEMENT (CLEAN - NO METRICS / CASE IDS)
// ==============================================================================
function renderWorkInActionGrid(items) {
  const grid = document.getElementById('workGrid');
  if (!grid) return;

  grid.innerHTML = items
    .map(
      (w) => `
    <div class="relative light-glass-panel rounded-3xl overflow-hidden shadow-md flex flex-col group min-h-[380px] border border-emerald-500/20">
      <img src="${w.image_url}" alt="${w.title}" class="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" onerror="this.src='/client-Agrotech.jpeg'" />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent"></div>
      
      <div class="relative z-10 p-6 sm:p-8 flex flex-col flex-grow justify-between">
        <div class="flex items-center justify-between mb-4">
          <span class="px-3 py-1 bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold rounded-xl border border-emerald-500/30 backdrop-blur-md">
            ${w.badge || 'Active Pilot'}
          </span>
        </div>

        <div class="mt-6">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900/80 backdrop-blur-md text-emerald-400 text-[10px] font-mono font-bold rounded-xl border border-emerald-500/30 mb-3">
            <svg class="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span>${(w.location || 'Ghana').replace(/^📍\s*/, '')}</span>
          </span>

          <h4 class="text-xl font-bold text-white mb-2">${w.title}</h4>
          <p class="text-slate-300 text-xs leading-relaxed mb-4 line-clamp-3">${w.description}</p>

          ${w.testimonial_quote
          ? `
            <blockquote class="border-l-2 border-emerald-500 pl-3 italic text-[11px] text-emerald-200/80 mb-4">
              "${w.testimonial_quote}"
            </blockquote>
          `
          : ''
        }

          <div class="flex items-center justify-end gap-2 pt-3 border-t border-emerald-500/20">
            <button type="button" onclick="editWorkInAction('${w.id}')"
              class="px-3.5 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
              <span>Edit</span>
            </button>
            <button type="button" onclick="deleteWorkInAction('${w.id}')"
              class="px-3.5 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `
    )
    .join('');
}

const workModal = document.getElementById('workModal');
const workForm = document.getElementById('workForm');

window.openNewWorkModal = function () {
  if (workForm) workForm.reset();
  document.getElementById('workId').value = '';
  document.getElementById('workModalTitle').textContent = 'Add Work in Action Deployment';
  document.getElementById('workImage').value = '/client-Agrotech.jpeg';
  const preview = document.getElementById('workImagePreview');
  if (preview) preview.src = '/client-Agrotech.jpeg';
  const fileName = document.getElementById('workImageFileName');
  if (fileName) fileName.textContent = 'client-Agrotech.jpeg';
  document.getElementById('workBadge').value = 'Active Pilot Farm';
  document.getElementById('workLocation').value = 'Eastern Region, Ghana';
  if (workModal) workModal.classList.remove('hidden');
};

window.closeWorkModal = function () {
  if (workModal) workModal.classList.add('hidden');
};

window.editWorkInAction = function (id) {
  const item = workInAction.find((w) => w.id === id);
  if (!item) return;

  document.getElementById('workId').value = item.id;
  document.getElementById('workTitle').value = item.title || '';
  document.getElementById('workCategory').value = item.category || 'Agro Computing';
  document.getElementById('workBadge').value = item.badge || '';
  document.getElementById('workLocation').value = item.location || '';

  const imgVal = item.image_url || '/client-Agrotech.jpeg';
  document.getElementById('workImage').value = imgVal;
  const preview = document.getElementById('workImagePreview');
  if (preview) preview.src = imgVal;
  const fileName = document.getElementById('workImageFileName');
  if (fileName) fileName.textContent = imgVal.startsWith('data:') ? 'uploaded-image.png' : imgVal.replace(/^\//, '');

  document.getElementById('workDesc').value = item.description || '';
  document.getElementById('workQuote').value = item.testimonial_quote || '';

  document.getElementById('workModalTitle').textContent = 'Edit Work in Action Deployment';
  if (workModal) workModal.classList.remove('hidden');
};

window.deleteWorkInAction = async function (id) {
  if (!confirm('Are you sure you want to delete this deployment?')) return;

  try {
    await supabase.from('work_in_action').delete().eq('id', id);
  } catch (err) {
    console.warn('Supabase work delete error', err);
  }

  workInAction = workInAction.filter((w) => w.id !== id);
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
      location: document.getElementById('workLocation').value.trim(),
      image_url: document.getElementById('workImage').value.trim() || '/client-Agrotech.jpeg',
      description: document.getElementById('workDesc').value.trim(),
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
      console.warn('Supabase work save error, fallback to local', err);
    }

    if (!workData.id) workData.id = id || 'work_' + Date.now();

    if (id) {
      const idx = workInAction.findIndex((w) => w.id === id);
      if (idx !== -1) workInAction[idx] = workData;
    } else {
      workInAction.unshift(workData);
    }

    setStoredData('cmac_work_in_action', workInAction);
    closeWorkModal();
    renderDashboard();
  });
}

// ==============================================================================
// 9. ANNOUNCEMENTS FORM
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
// 10. PROFILE & SECURITY SETTINGS CONTROLLER
// ==============================================================================
function getDirectorProfileInfo() {
  const email = localStorage.getItem('cmac_admin_email') || 'director@cmacgh.org';
  const emailLower = email.toLowerCase();
  let name = 'C-MAC Director';
  let initials = 'DR';

  if (emailLower.includes('justice')) {
    name = 'Justice Williams Asare';
    initials = 'JA';
  } else if (emailLower.includes('nana')) {
    name = 'Nana Akwasi Asare';
    initials = 'NA';
  } else if (emailLower.includes('kyei') || emailLower.includes('emmanuel')) {
    name = 'Emmanuel Akwah Kyei';
    initials = 'EK';
  } else {
    const storedName = localStorage.getItem('cmac_admin_name');
    if (storedName) {
      name = storedName;
      const parts = name.split(' ');
      initials = parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].slice(0, 2).toUpperCase();
    } else {
      const userPart = email.split('@')[0];
      initials = userPart.slice(0, 2).toUpperCase();
      name = userPart.charAt(0).toUpperCase() + userPart.slice(1) + ' (Director)';
    }
  }

  return { name, email, initials };
}

function populateProfileTabFields() {
  const { name, email, initials } = getDirectorProfileInfo();

  const cName = document.getElementById('profileCardName');
  const cEmail = document.getElementById('profileCardEmail');
  const cInit = document.getElementById('profileCardInitials');
  const fName = document.getElementById('tabProfileFullName');
  const fEmail = document.getElementById('tabProfileNewEmail');

  if (cName) cName.textContent = name;
  if (cEmail) cEmail.textContent = email;
  if (cInit) cInit.textContent = initials;
  if (fName) fName.value = name;
  if (fEmail) fEmail.value = email;
}

const profileModal = document.getElementById('profileModal');

window.openProfileSettingsModal = function () {
  const { name, email, initials } = getDirectorProfileInfo();

  const mEmail = document.getElementById('modalDisplayEmail');
  const mInit = document.getElementById('modalAvatarInitials');
  const mName = document.getElementById('modalProfileFullName');
  const mNewEmail = document.getElementById('modalProfileNewEmail');

  if (mEmail) mEmail.textContent = email;
  if (mInit) mInit.textContent = initials;
  if (mName) mName.value = name;
  if (mNewEmail) mNewEmail.value = email;

  // Reset password inputs
  const p1 = document.getElementById('modalProfileNewPass');
  const p2 = document.getElementById('modalProfileConfirmPass');
  if (p1) p1.value = '';
  if (p2) p2.value = '';

  const succ = document.getElementById('modalProfileAlertSuccess');
  const err = document.getElementById('modalProfileAlertError');
  if (succ) succ.classList.add('hidden');
  if (err) err.classList.add('hidden');

  setProfileModalTab('name');
  if (profileModal) profileModal.classList.remove('hidden');
};

window.closeProfileSettingsModal = function () {
  if (profileModal) profileModal.classList.add('hidden');
};

window.setProfileModalTab = function (tab) {
  const btnName = document.getElementById('pModalTabBtnName');
  const btnEmail = document.getElementById('pModalTabBtnEmail');
  const btnPass = document.getElementById('pModalTabBtnPass');

  const fName = document.getElementById('modalProfileNameForm');
  const fEmail = document.getElementById('modalProfileEmailForm');
  const fPass = document.getElementById('modalProfilePasswordForm');

  const activeBtn = 'flex-1 py-2 rounded-xl text-xs font-bold bg-white text-emerald-800 shadow-xs transition-all cursor-pointer';
  const inactiveBtn = 'flex-1 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-900 transition-all cursor-pointer';

  if (btnName) btnName.className = inactiveBtn;
  if (btnEmail) btnEmail.className = inactiveBtn;
  if (btnPass) btnPass.className = inactiveBtn;

  if (fName) fName.classList.add('hidden');
  if (fEmail) fEmail.classList.add('hidden');
  if (fPass) fPass.classList.add('hidden');

  if (tab === 'name') {
    if (btnName) btnName.className = activeBtn;
    if (fName) fName.classList.remove('hidden');
  } else if (tab === 'email') {
    if (btnEmail) btnEmail.className = activeBtn;
    if (fEmail) fEmail.classList.remove('hidden');
  } else if (tab === 'pass') {
    if (btnPass) btnPass.className = activeBtn;
    if (fPass) fPass.classList.remove('hidden');
  }
};

window.togglePasswordVisibility = function (inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = `<svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>`;
  } else {
    input.type = 'password';
    btn.innerHTML = `<svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`;
  }
};

function showProfileStatus(msg, isError = false, isModal = false) {
  if (isModal) {
    const succ = document.getElementById('modalProfileAlertSuccess');
    const err = document.getElementById('modalProfileAlertError');
    const succTxt = document.getElementById('modalProfileSuccessText');
    const errTxt = document.getElementById('modalProfileErrorText');

    if (isError) {
      if (err) {
        if (errTxt) errTxt.textContent = msg;
        err.classList.remove('hidden');
      }
      if (succ) succ.classList.add('hidden');
    } else {
      if (succ) {
        if (succTxt) succTxt.textContent = msg;
        succ.classList.remove('hidden');
      }
      if (err) err.classList.add('hidden');
    }
  } else {
    const succ = document.getElementById('tabProfileAlertSuccess');
    const err = document.getElementById('tabProfileAlertError');
    const succTxt = document.getElementById('tabProfileSuccessText');
    const errTxt = document.getElementById('tabProfileErrorText');

    if (isError) {
      if (err) {
        if (errTxt) errTxt.textContent = msg;
        err.classList.remove('hidden');
      }
      if (succ) succ.classList.add('hidden');
    } else {
      if (succ) {
        if (succTxt) succTxt.textContent = msg;
        succ.classList.remove('hidden');
      }
      if (err) err.classList.add('hidden');
    }
  }
}

// 1. Update Full Name Handler
async function performUpdateName(newName, isModal = false) {
  if (!newName) return showProfileStatus('Please enter a full name', true, isModal);

  try {
    const { data, error } = await supabase.auth.updateUser({
      data: { name: newName }
    });

    if (error) throw error;

    localStorage.setItem('cmac_admin_name', newName);
    showProfileStatus('Profile name updated successfully!', false, isModal);
    checkSession();
    populateProfileTabFields();
  } catch (err) {
    // If Supabase update is local or demo session, still persist
    localStorage.setItem('cmac_admin_name', newName);
    showProfileStatus('Profile name updated locally (' + (err.message || 'Saved') + ')', false, isModal);
    checkSession();
    populateProfileTabFields();
  }
}

// 2. Update Email Handler
async function performUpdateEmail(newEmail, isModal = false) {
  if (!newEmail || !newEmail.includes('@')) {
    return showProfileStatus('Please provide a valid email address', true, isModal);
  }

  try {
    const { data, error } = await supabase.auth.updateUser({
      email: newEmail
    });

    if (error) throw error;

    localStorage.setItem('cmac_admin_email', newEmail);
    showProfileStatus('Email updated! Check ' + newEmail + ' if confirmation email is required.', false, isModal);
    checkSession();
    populateProfileTabFields();
  } catch (err) {
    localStorage.setItem('cmac_admin_email', newEmail);
    showProfileStatus('Email updated in session (' + (err.message || 'Saved') + ')', false, isModal);
    checkSession();
    populateProfileTabFields();
  }
}

// 3. Update Password Handler
async function performUpdatePassword(newPass, confirmPass, isModal = false) {
  if (!newPass || newPass.length < 6) {
    return showProfileStatus('Password must be at least 6 characters long', true, isModal);
  }
  if (newPass !== confirmPass) {
    return showProfileStatus('New passwords do not match. Please verify.', true, isModal);
  }

  try {
    const { data, error } = await supabase.auth.updateUser({
      password: newPass
    });

    if (error) throw error;

    showProfileStatus('Password changed successfully! Keep your new credentials safe.', false, isModal);
    
    // Clear inputs
    const p1 = document.getElementById('tabProfileNewPass');
    const p2 = document.getElementById('tabProfileConfirmPass');
    const mp1 = document.getElementById('modalProfileNewPass');
    const mp2 = document.getElementById('modalProfileConfirmPass');
    if (p1) p1.value = '';
    if (p2) p2.value = '';
    if (mp1) mp1.value = '';
    if (mp2) mp2.value = '';
  } catch (err) {
    showProfileStatus('Failed to change password: ' + err.message, true, isModal);
  }
}

// Form Listeners - Tab
const tabFormName = document.getElementById('tabProfileNameForm');
if (tabFormName) {
  tabFormName.addEventListener('submit', (e) => {
    e.preventDefault();
    performUpdateName(document.getElementById('tabProfileFullName').value.trim(), false);
  });
}

const tabFormEmail = document.getElementById('tabProfileEmailForm');
if (tabFormEmail) {
  tabFormEmail.addEventListener('submit', (e) => {
    e.preventDefault();
    performUpdateEmail(document.getElementById('tabProfileNewEmail').value.trim(), false);
  });
}

const tabFormPass = document.getElementById('tabProfilePasswordForm');
if (tabFormPass) {
  tabFormPass.addEventListener('submit', (e) => {
    e.preventDefault();
    const p1 = document.getElementById('tabProfileNewPass').value.trim();
    const p2 = document.getElementById('tabProfileConfirmPass').value.trim();
    performUpdatePassword(p1, p2, false);
  });
}

// Form Listeners - Modal
const modalFormName = document.getElementById('modalProfileNameForm');
if (modalFormName) {
  modalFormName.addEventListener('submit', (e) => {
    e.preventDefault();
    performUpdateName(document.getElementById('modalProfileFullName').value.trim(), true);
  });
}

const modalFormEmail = document.getElementById('modalProfileEmailForm');
if (modalFormEmail) {
  modalFormEmail.addEventListener('submit', (e) => {
    e.preventDefault();
    performUpdateEmail(document.getElementById('modalProfileNewEmail').value.trim(), true);
  });
}

const modalFormPass = document.getElementById('modalProfilePasswordForm');
if (modalFormPass) {
  modalFormPass.addEventListener('submit', (e) => {
    e.preventDefault();
    const p1 = document.getElementById('modalProfileNewPass').value.trim();
    const p2 = document.getElementById('modalProfileConfirmPass').value.trim();
    performUpdatePassword(p1, p2, true);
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
