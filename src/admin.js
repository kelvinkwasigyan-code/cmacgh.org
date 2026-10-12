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
    title: 'AI-Powered Farm Diagnostics',
    category: 'Agro Computing',
    badge: 'Active Pilot Farm',
    location: 'Eastern Region, Ghana',
    description: 'Deploying C-MAC mobile edge nodes to perform early leaf pathology screening and soil moisture analysis directly in the field with local farmers.',
    image_url: '/client-Agrotech.jpeg',
    video_url: '/Workfield-Video.webm',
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

/* ==============================================================================
   RBAC - Invite Manager
   ============================================================================== */
const inviteManagerForm = document.getElementById('invite-manager-form');
if (inviteManagerForm) {
  inviteManagerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fullName = document.getElementById('manager-name').value.trim();
    const email = document.getElementById('manager-email').value.trim();
    const note = document.getElementById('manager-note').value.trim();
    if (!email || !fullName) return;

    const btn = document.getElementById('invite-manager-btn');
    const originalBtnHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Sending invite...</span>`;

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('You must be logged in to invite a manager.');

      const response = await fetch('/api/invite-manager', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({ email, fullName, note, role: 'manager' })
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to send invitation');
      }

      alert(`Success! Invitation sent to ${fullName}`);
      inviteManagerForm.reset();
      
      // Refresh directory
      if (typeof renderManagerDirectory === 'function') {
        renderManagerDirectory();
      }
      
    } catch (err) {
      alert(`Error inviting manager: ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalBtnHTML;
    }
  });
}

window.renderManagerDirectory = async function() {
  const tbody = document.getElementById('managers-directory');
  if (!tbody) return;

  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const response = await fetch('/api/list-managers', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${session.access_token}`
      }
    });

    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Failed to fetch managers');

    const managers = result.managers || [];

    if (managers.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="4" class="py-8 px-4 text-center text-slate-500 italic">
            No active or pending manager invitations found.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = managers.map(m => {
      const isPending = !m.last_sign_in_at;
      const statusBadge = isPending 
        ? `<span class="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full font-bold text-[10px] uppercase tracking-wider">Pending Setup</span>`
        : `<span class="px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-full font-bold text-[10px] uppercase tracking-wider">Active</span>`;
      
      const roleBadge = m.role === 'admin'
        ? `<span class="inline-flex items-center gap-1"><svg class="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg> Admin</span>`
        : `<span class="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md font-medium text-[10px] border border-slate-200">Content Manager</span>`;

      return `
        <tr class="hover:bg-slate-50 transition-colors">
          <td class="py-3 px-4">
            <div class="font-bold text-slate-900">${m.full_name}</div>
            <div class="text-[10px] text-slate-500">${m.email}</div>
          </td>
          <td class="py-3 px-4">
            <div>${roleBadge}</div>
            ${m.assigned_note ? `<div class="text-[10px] text-slate-400 mt-1 italic">${m.assigned_note}</div>` : ''}
          </td>
          <td class="py-3 px-4">${statusBadge}</td>
          <td class="py-3 px-4 text-right">
            <button onclick="alert('Revoke feature coming soon for ${m.full_name}')" class="text-[10px] font-bold text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors uppercase">Revoke Access</button>
          </td>
        </tr>
      `;
    }).join('');

  } catch (err) {
    console.error('Error rendering managers directory:', err);
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="py-8 px-4 text-center text-red-500 italic">
          Failed to load managers directory.
        </td>
      </tr>
    `;
  }
};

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
// REGISTRATION PERMANENTLY LOCKED
const ALLOW_DIRECTOR_REGISTRATION = false;

const authScreen = document.getElementById('authScreen');
const adminApp = document.getElementById('adminApp');
const loginForm = document.getElementById('loginForm');
const authAlert = document.getElementById('authAlert');

window.triggerWelcomeToast = function(user) {
  if (sessionStorage.getItem('welcomed') === 'true') return;
  
  let displayName = 'Director';
  if (user && user.user_metadata) {
    displayName = user.user_metadata.full_name || user.user_metadata.name;
  }
  if (!displayName && user && user.email) {
    const prefix = user.email.split('@')[0];
    displayName = prefix.charAt(0).toUpperCase() + prefix.slice(1);
  }

  const toast = document.getElementById('welcome-toast');
  const toastText = document.getElementById('welcome-toast-text');
  
  if (toast && toastText) {
    toastText.textContent = `Welcome back, ${displayName}! 👋`;
    toast.classList.replace('translate-x-[120%]', 'translate-x-0');
    toast.classList.replace('opacity-0', 'opacity-100');
    sessionStorage.setItem('welcomed', 'true');
    
    setTimeout(() => {
      toast.classList.replace('translate-x-0', 'translate-x-[120%]');
      toast.classList.replace('opacity-100', 'opacity-0');
    }, 4000);
  }
};

async function checkSession() {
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
    const headerImg = document.getElementById('adminHeaderAvatarImg');
    const nameEl = document.getElementById('adminDisplayName');
    const emailEl = document.getElementById('adminDisplayEmail');
    const profileImage = document.getElementById('profileCardImage');
    const profileInitials = document.getElementById('profileCardInitials');
    const modalImage = document.getElementById('modalAvatarImage');
    const modalInitials = document.getElementById('modalAvatarInitials');

    if (nameEl) nameEl.textContent = name;
    if (emailEl) emailEl.textContent = email;

    // Fetch live auth user to get avatar_url
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user && user.user_metadata && user.user_metadata.avatar_url) {
        if (headerImg) {
          headerImg.src = user.user_metadata.avatar_url;
          headerImg.classList.remove('hidden');
        }
        if (avatarEl) avatarEl.classList.add('hidden');

        if (profileImage) {
          profileImage.src = user.user_metadata.avatar_url;
          profileImage.classList.remove('hidden');
        }
        if (profileInitials) profileInitials.classList.add('hidden');

        if (modalImage) {
          modalImage.src = user.user_metadata.avatar_url;
          modalImage.classList.remove('hidden');
        }
        if (modalInitials) modalInitials.classList.add('hidden');
      } else {
        if (avatarEl) {
          avatarEl.textContent = initials;
          avatarEl.classList.remove('hidden');
        }
        if (headerImg) headerImg.classList.add('hidden');
        
        if (profileInitials) {
          profileInitials.textContent = initials;
          profileInitials.classList.remove('hidden');
        }
        if (profileImage) profileImage.classList.add('hidden');

        if (modalInitials) {
          modalInitials.textContent = initials;
          modalInitials.classList.remove('hidden');
        }
        if (modalImage) modalImage.classList.add('hidden');
      }
    } catch (e) {
      if (avatarEl) avatarEl.textContent = initials;
      if (profileInitials) profileInitials.textContent = initials;
      if (modalInitials) modalInitials.textContent = initials;
    }

    // Role-Based Access Control logic
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user && user.user_metadata) {
        const role = user.user_metadata.role || 'admin';
        if (role === 'manager') {
          const teamSection = document.getElementById('team-management-section');
          if (teamSection) teamSection.classList.add('hidden');
          
          // Update the role badge in the UI
          const roleInput = document.querySelector('#tabProfileNameForm input[readonly]');
          if (roleInput) roleInput.value = 'Content Manager';
        }
      }
    } catch (e) {
      console.warn('RBAC check failed', e);
    }

    // Trigger toast on initial session load if not already seen
    triggerWelcomeToast({ email: email, user_metadata: { name: name } });

    renderDashboard();
    syncFromSupabase();
    if (typeof loadInboxData === 'function') loadInboxData();
    if (typeof renderManagerDirectory === 'function') renderManagerDirectory();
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
          triggerWelcomeToast(data.session.user);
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
      if (window.location.hash.includes('type=invite')) {
        const setPasswordModal = document.getElementById('set-password-modal');
        if (setPasswordModal) setPasswordModal.classList.remove('hidden');
      } else {
        const authScr = document.getElementById('authScreen');
        const appScr = document.getElementById('adminApp');
        if (authScr) authScr.classList.remove('hidden');
        if (appScr) appScr.classList.add('hidden');
        setAuthMode('recovery');
      }
    }
  });
} catch (e) {}

// Check on initial page load if redirected with recovery token in URL hash
if (typeof window !== 'undefined' && window.location.hash) {
  if (window.location.hash.includes('type=invite')) {
    const setPasswordModal = document.getElementById('set-password-modal');
    if (setPasswordModal) setPasswordModal.classList.remove('hidden');
  } else if (window.location.hash.includes('type=recovery') || window.location.hash.includes('access_token')) {
    const authScr = document.getElementById('authScreen');
    const appScr = document.getElementById('adminApp');
    if (authScr) authScr.classList.remove('hidden');
    if (appScr) appScr.classList.add('hidden');
    setAuthMode('recovery');
  }
}

// Handle Set Password Form Submission for Invites
document.addEventListener('DOMContentLoaded', () => {
  const setPasswordForm = document.getElementById('set-password-form');
  if (setPasswordForm) {
    setPasswordForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const newPass = document.getElementById('inviteNewPass').value;
      const confirmPass = document.getElementById('inviteConfirmPass').value;
      const submitBtn = setPasswordForm.querySelector('button[type="submit"]');
      
      if (newPass !== confirmPass) {
        alert("Passwords do not match!");
        return;
      }
      
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Activating...';
      
      try {
        const { error } = await supabase.auth.updateUser({ password: newPass });
        if (error) throw error;
        
        alert("Account activated successfully! Redirecting to dashboard...");
        
        // Hide modal and remove hash
        document.getElementById('set-password-modal').classList.add('hidden');
        window.history.replaceState(null, '', window.location.pathname);
        
        // Let normal auth flow load dashboard
        window.location.reload();
      } catch (err) {
        console.error("Password update error:", err);
        alert(err.message || "Failed to set password. Please try again or request a new invite.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }
});

window.logoutAndRedirectToLive = async function() {
  await window.logoutAdmin();
  window.location.href = '/index.html';
};

window.logoutAdmin = async function () {
  try {
    await supabase.auth.signOut();
  } catch (e) { }

  // Clear all local session storage
  localStorage.removeItem('cmac_admin_session');
  localStorage.removeItem('cmac_admin_email');
  localStorage.removeItem('cmac_admin_name');
  sessionStorage.removeItem('welcomed');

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
  if (typeof switchAdminTab === 'function') switchAdminTab('work');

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
  const tabInbox = document.getElementById('tabInbox');

  const btnPub = document.getElementById('sidebarBtnPub');
  const btnProj = document.getElementById('sidebarBtnProj');
  const btnWork = document.getElementById('sidebarBtnWork');
  const btnAnn = document.getElementById('sidebarBtnAnnounce');
  const btnProf = document.getElementById('sidebarBtnProfile');
  const btnInbox = document.getElementById('sidebarBtnInbox');

  const activeClasses = 'text-white bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400';
  const inactiveClasses = 'text-slate-400 hover:text-white hover:bg-slate-800';
  // Use gap-3 as default to prevent breaking the flex layout of other buttons
  const baseClasses = 'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all group';

  if (tabPub) tabPub.classList.add('hidden');
  if (tabProj) tabProj.classList.add('hidden');
  if (tabWork) tabWork.classList.add('hidden');
  if (tabAnn) tabAnn.classList.add('hidden');
  if (tabProf) tabProf.classList.add('hidden');
  if (tabInbox) tabInbox.classList.add('hidden');

  if (btnPub) btnPub.className = `${baseClasses} ${inactiveClasses}`;
  if (btnProj) btnProj.className = `${baseClasses} ${inactiveClasses}`;
  if (btnWork) btnWork.className = `${baseClasses} ${inactiveClasses}`;
  if (btnAnn) btnAnn.className = `${baseClasses} ${inactiveClasses}`;
  if (btnProf) btnProf.className = `${baseClasses} ${inactiveClasses}`;
  
  // Inbox has a special justify-between layout if a badge is added
  if (btnInbox) btnInbox.className = `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all group ${inactiveClasses}`;

  if (tab === 'publications') {
    if (tabPub) tabPub.classList.remove('hidden');
    if (btnPub) btnPub.className = `${baseClasses} ${activeClasses}`;
  } else if (tab === 'projects') {
    if (tabProj) tabProj.classList.remove('hidden');
    if (btnProj) btnProj.className = `${baseClasses} ${activeClasses}`;
  } else if (tab === 'work') {
    if (tabWork) tabWork.classList.remove('hidden');
    if (btnWork) btnWork.className = `${baseClasses} ${activeClasses}`;
  } else if (tab === 'announcements') {
    if (tabAnn) tabAnn.classList.remove('hidden');
    if (btnAnn) btnAnn.className = `${baseClasses} ${activeClasses}`;
  } else if (tab === 'profile') {
    if (tabProf) tabProf.classList.remove('hidden');
    if (btnProf) btnProf.className = `${baseClasses} ${activeClasses}`;
    populateProfileTabFields();
  } else if (tab === 'inbox') {
    if (tabInbox) tabInbox.classList.remove('hidden');
    if (btnInbox) btnInbox.className = `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all group ${activeClasses}`;
    if (typeof loadInboxData === 'function') loadInboxData();
  }

  // Auto-close sidebar on mobile
  if (window.innerWidth < 768) {
    const sidebar = document.getElementById('sidebar');
    if (sidebar && !sidebar.classList.contains('-translate-x-full')) {
      sidebar.classList.add('-translate-x-full');
    }
  }
};

// ==============================================================================
// 4b. MARQUEE ANNOUNCEMENTS — Form submit, list render, helpers
// ==============================================================================

/** Show / dismiss inline alert inside the ticker panel */
function showAnnounceAlert(msg, type = 'success') {
  const el = document.getElementById('announceAlert');
  if (!el) return;
  el.className = `p-3 rounded-2xl text-xs font-bold flex items-center gap-2 ${
    type === 'success'
      ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
      : 'bg-rose-50 border border-rose-300 text-rose-800'
  }`;
  const icon = type === 'success' ? 'M5 13l4 4L19 7' : 'M6 18L18 6M6 6l12 12';
  el.innerHTML = `
    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${icon}"/>
    </svg><span>${msg}</span>`;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 5000);
}

/** Update the live preview as the user types */
window.updateAnnouncePreview = function () {
  const text = document.getElementById('announce-text')?.value || '';
  const linkLabel = document.getElementById('announce-link-text')?.value || '';
  const preview = document.getElementById('announce-preview-text');
  const counter = document.getElementById('announce-char-count');
  if (preview) {
    preview.textContent = text
      ? `${text}${linkLabel ? '  [' + linkLabel + ' →]' : ''}`
      : '📢 Your announcement will appear here…';
  }
  if (counter) {
    const len = text.length;
    counter.textContent = `${len} / 120`;
    counter.className = `text-[10px] font-mono ${len > 100 ? 'text-orange-500' : 'text-slate-400'}`;
  }
};

/** Fill the text field from a quick-template chip */
window.fillTemplate = function (emoji, phrase) {
  const input = document.getElementById('announce-text');
  if (!input) return;
  input.value = `${emoji} ${phrase} — `;
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
  window.updateAnnouncePreview();
};

/** Handle mentorship toggle label */
window.handleMentorshipToggle = function (isChecked) {
  const label = document.getElementById('mentorshipStatusLabel');
  if (!label) return;
  label.textContent = isChecked ? 'Open' : 'Closed';
  label.className = `text-xs font-bold ${isChecked ? 'text-emerald-700' : 'text-slate-500'}`;
};

/** Load and render all marquee items in the admin list */
window.loadMarqueeItems = async function () {
  const list = document.getElementById('marquee-items-list');
  if (!list) return;

  list.innerHTML = `
    <div class="flex flex-col items-center justify-center py-8 gap-2 text-slate-400">
      <svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
      </svg>
      <p class="text-xs italic">Loading…</p>
    </div>`;

  try {
    const { data, error } = await supabase
      .from('marquee_announcements')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      list.innerHTML = `
        <div class="flex flex-col items-center justify-center py-10 gap-2 text-slate-400">
          <svg class="w-8 h-8 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>
          </svg>
          <p class="text-xs italic">No ticker items yet — add one!</p>
        </div>`;
      return;
    }

    list.innerHTML = data.map(item => `
      <div class="group flex flex-col gap-2 p-3.5 rounded-2xl border transition-all ${
        item.is_active
          ? 'bg-white border-emerald-200 shadow-sm'
          : 'bg-slate-50 border-slate-200 opacity-60'
      }">
        <!-- Text -->
        <p class="text-xs font-semibold text-slate-800 leading-snug line-clamp-2">${item.text}</p>

        <!-- Link badge -->
        ${item.link_text && item.link_url
          ? `<a href="${item.link_url}" target="_blank" rel="noopener"
               class="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 hover:text-emerald-900 hover:underline w-fit">
               <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
               </svg>
               ${item.link_text}
             </a>`
          : ''
        }

        <!-- Actions row -->
        <div class="flex items-center justify-between pt-1 border-t border-slate-100">
          <!-- Active toggle -->
          <label class="flex items-center gap-2 cursor-pointer select-none">
            <div class="relative">
              <input type="checkbox" class="sr-only peer" ${item.is_active ? 'checked' : ''}
                onchange="toggleMarqueeItem('${item.id}', this.checked)" />
              <div class="w-8 h-4 bg-slate-300 rounded-full peer peer-checked:bg-emerald-500
                peer-checked:after:translate-x-4 after:content-[''] after:absolute after:top-0.5 after:left-0.5
                after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all"></div>
            </div>
            <span class="text-[10px] font-bold ${item.is_active ? 'text-emerald-700' : 'text-slate-400'}">
              ${item.is_active ? 'Live' : 'Hidden'}
            </span>
          </label>

          <!-- Delete -->
          <button type="button" onclick="deleteMarqueeItem('${item.id}')"
            class="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            title="Delete this ticker item">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </button>
        </div>
      </div>
    `).join('');
  } catch (err) {
    list.innerHTML = `<p class="text-xs text-rose-400 italic p-2">Failed to load items: ${err.message}</p>`;
    console.error('loadMarqueeItems error', err);
  }
};

/** Toggle a marquee item's is_active state */
window.toggleMarqueeItem = async function (id, isActive) {
  try {
    const { error } = await supabase
      .from('marquee_announcements')
      .update({ is_active: isActive })
      .eq('id', id);
    if (error) throw error;
    showAnnounceAlert(isActive ? '✅ Item is now live on the homepage ticker.' : 'Item hidden from ticker.', 'success');
    loadMarqueeItems();
  } catch (err) {
    showAnnounceAlert('Failed to update: ' + err.message, 'error');
    loadMarqueeItems(); // revert UI
  }
};

/** Delete a marquee item by id */
window.deleteMarqueeItem = async function (id) {
  if (!confirm('Permanently remove this ticker item from the homepage?')) return;
  try {
    const { error } = await supabase.from('marquee_announcements').delete().eq('id', id);
    if (error) throw error;
    showAnnounceAlert('Ticker item removed.', 'success');
    loadMarqueeItems();
  } catch (err) {
    showAnnounceAlert('Failed to delete: ' + err.message, 'error');
  }
};

// Wire up the #announcement-form submit handler
const announceForm = document.getElementById('announcement-form');
if (announceForm) {
  announceForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const text = document.getElementById('announce-text')?.value.trim();
    const linkText = document.getElementById('announce-link-text')?.value.trim() || null;
    const linkUrl = document.getElementById('announce-link-url')?.value.trim() || null;

    if (!text) {
      showAnnounceAlert('Please enter announcement text.', 'error');
      return;
    }

    const submitBtn = document.getElementById('announce-submit-btn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
        </svg>
        <span>Publishing…</span>`;
    }

    try {
      const { error } = await supabase.from('marquee_announcements').insert({
        text,
        link_text: linkText,
        link_url: linkUrl,
        is_active: true
      });

      if (error) throw error;

      showAnnounceAlert('🎉 Published! Your announcement is now live on the homepage ticker.', 'success');
      announceForm.reset();
      // Reset preview
      const preview = document.getElementById('announce-preview-text');
      if (preview) preview.textContent = '📢 Your announcement will appear here…';
      const counter = document.getElementById('announce-char-count');
      if (counter) { counter.textContent = '0 / 120'; counter.className = 'text-[10px] text-slate-400 font-mono'; }
      loadMarqueeItems();
    } catch (err) {
      showAnnounceAlert('Failed to publish: ' + err.message, 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/>
          </svg>
          <span>Publish to Homepage Ticker</span>`;
      }
    }
  });
}

// Reload marquee list whenever the announcements tab is opened
const origSwitchAdminTab = window.switchAdminTab;
window.switchAdminTab = function (tab) {
  origSwitchAdminTab(tab);
  if (tab === 'announcements') loadMarqueeItems();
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
      <td class="py-4 px-5 max-w-md min-w-[300px]">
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

  const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  if (isUUID) {
    try {
      const { error } = await supabase.from('publications').delete().eq('id', id);
      if (error) {
        console.error('Supabase delete error', error);
        alert('Warning: Could not delete from Supabase: ' + error.message);
      }
    } catch (err) {
      console.warn('Supabase delete error, fallback to local', err);
    }
  }

  publications = publications.filter((p) => p.id !== id);
  setStoredData('cmac_publications', publications);
  renderDashboard();
};

if (pubForm) {
  pubForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('pubId').value;
    const submitBtn = pubForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Saving...</span>';
    }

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

    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    try {
      if (id && isUUID) {
        const { error } = await supabase.from('publications').update(pubData).eq('id', id);
        if (error) throw error;
        pubData.id = id;
      } else {
        const { data, error } = await supabase.from('publications').insert([pubData]).select();
        if (error) throw error;
        if (data && data[0]) {
          pubData.id = data[0].id;
        }
      }
    } catch (err) {
      console.error('Supabase publication save error:', err);
      alert('Note: Could not sync to Supabase (' + (err.message || err) + '). Saved locally.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }

    if (!pubData.id) pubData.id = id || 'pub_' + Date.now();

    if (id) {
      const idx = publications.findIndex((p) => p.id === id);
      if (idx !== -1) publications[idx] = pubData;
      else publications.unshift(pubData);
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
    <div class="bg-white border border-slate-200 shadow-sm bg-white border border-slate-200 shadow-sm-hover rounded-xl overflow-hidden flex flex-col justify-between group transition-all duration-300">
      <div class="h-44 overflow-hidden relative">
        <img src="${proj.image_url}" alt="${proj.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="this.src='/real-precision-agriculture.png'" loading="lazy" decoding="async" width="400" height="250" />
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
            <button type="button" onclick="openEditProjModal('${proj.id}')"
              class="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl transition-colors cursor-pointer">
              Edit
            </button>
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

// ==============================================================================
// 7.1 FILE UPLOAD HELPER
// ==============================================================================
async function uploadFile(bucket, path, file) {
  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: true
  });
  if (error) throw error;
  
  const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(path);
  return publicData.publicUrl;
}

// Project & Work Image Upload Handlers (Local Preview)
window.handleProjImageUpload = function (event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
    const imgPreview = document.getElementById('projImagePreview');
    const fileNameEl = document.getElementById('projImageFileName');

    if (imgPreview) imgPreview.src = dataUrl;
    if (fileNameEl) fileNameEl.textContent = file.name;
  };
  reader.readAsDataURL(file);
};

// ==============================================================================
// 7.2 AVATAR UPLOAD HANDLER
// ==============================================================================
let cropperInstance = null;
let currentAvatarFileExt = 'jpeg';

window.handleAvatarUpload = function (event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  currentAvatarFileExt = file.name.split('.').pop() || 'jpeg';

  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    const cropperImage = document.getElementById('cropperImage');
    
    if (cropperImage) {
      cropperImage.src = dataUrl;
      const cropModal = document.getElementById('avatarCropModal');
      if (cropModal) cropModal.classList.remove('hidden');

      if (cropperInstance) cropperInstance.destroy();
      
      // Initialize Cropper JS
      cropperInstance = new Cropper(cropperImage, {
        aspectRatio: 1,
        viewMode: 1,
        dragMode: 'move',
        autoCropArea: 1,
        restore: false,
        guides: true,
        center: true,
        highlight: false,
        cropBoxMovable: true,
        cropBoxResizable: true,
        toggleDragModeOnDblclick: false
      });
    }
  };
  reader.readAsDataURL(file);
  event.target.value = ''; // Reset input
};

window.closeAvatarCropModal = function () {
  const cropModal = document.getElementById('avatarCropModal');
  if (cropModal) cropModal.classList.add('hidden');
  if (cropperInstance) {
    cropperInstance.destroy();
    cropperInstance = null;
  }
};

const saveCropBtn = document.getElementById('saveCropBtn');
if (saveCropBtn) {
  saveCropBtn.addEventListener('click', async () => {
    if (!cropperInstance) return;

    const btn = saveCropBtn;
    const originalBtnHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Uploading...</span>`;

    try {
      const canvas = cropperInstance.getCroppedCanvas({
        width: 400,
        height: 400,
        fillColor: '#fff',
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high',
      });

      canvas.toBlob(async (blob) => {
        try {
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) throw new Error('Not authenticated');

          const fileName = `avatar_${user.id}_${Date.now()}.${currentAvatarFileExt}`;
          const fileToUpload = new File([blob], fileName, { type: blob.type });

          const avatarUrl = await uploadFile('avatars', fileName, fileToUpload);

          // Update user auth metadata
          const { error: updateError } = await supabase.auth.updateUser({
            data: { avatar_url: avatarUrl }
          });
          if (updateError) throw updateError;
          
          // Update UI
          const profileImage = document.getElementById('profileCardImage');
          const initials = document.getElementById('profileCardInitials');
          const headerImg = document.getElementById('adminHeaderAvatarImg');
          const headerInitials = document.getElementById('adminAvatarInitials');
          const modalImage = document.getElementById('modalAvatarImage');
          const modalInitials = document.getElementById('modalAvatarInitials');
          
          if (profileImage) {
            profileImage.src = avatarUrl;
            profileImage.classList.remove('hidden');
          }
          if (initials) initials.classList.add('hidden');
          
          if (headerImg) {
            headerImg.src = avatarUrl;
            headerImg.classList.remove('hidden');
          }
          if (headerInitials) headerInitials.classList.add('hidden');

          if (modalImage) {
            modalImage.src = avatarUrl;
            modalImage.classList.remove('hidden');
          }
          if (modalInitials) modalInitials.classList.add('hidden');

          // Show success alert
          const successAlert = document.getElementById('tabProfileAlertSuccess');
          const successText = document.getElementById('tabProfileSuccessText');
          if (successAlert && successText) {
            successText.textContent = 'Profile picture updated successfully!';
            successAlert.classList.remove('hidden');
            setTimeout(() => successAlert.classList.add('hidden'), 5000);
          }

          closeAvatarCropModal();
        } catch (error) {
          console.error('Avatar upload failed:', error);
          alert('Failed to upload profile picture: ' + error.message);
        } finally {
          btn.disabled = false;
          btn.innerHTML = originalBtnHTML;
        }
      }, 'image/jpeg', 0.9);
    } catch (err) {
      console.error(err);
      btn.disabled = false;
      btn.innerHTML = originalBtnHTML;
    }
  });
}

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

window.handleWorkVideoUpload = async function (event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const btnText = document.getElementById('workVideoBtnText');
  const spinner = document.getElementById('workVideoSpinner');
  const icon = document.getElementById('workVideoIcon');
  const fileNameEl = document.getElementById('workVideoFileName');
  
  if (btnText) btnText.textContent = 'Uploading...';
  if (spinner) spinner.classList.remove('hidden');
  if (icon) icon.classList.add('hidden');
  if (fileNameEl) fileNameEl.textContent = 'Uploading to Supabase...';

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `video-${Date.now()}.${fileExt}`;
    const filePath = `videos/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('media')
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage.from('media').getPublicUrl(filePath);
    if (data && data.publicUrl) {
      document.getElementById('workVideoUrl').value = data.publicUrl;
      if (fileNameEl) fileNameEl.textContent = file.name;
      if (btnText) btnText.textContent = 'Upload Success';
    }
  } catch (error) {
    console.error('Error uploading video:', error);
    alert('Failed to upload video. Make sure the "media" bucket exists and is public.');
    if (fileNameEl) fileNameEl.textContent = 'Upload Failed';
    if (btnText) btnText.textContent = 'Retry Upload';
  } finally {
    if (spinner) spinner.classList.add('hidden');
    if (icon) icon.classList.remove('hidden');
    setTimeout(() => {
      if (btnText && btnText.textContent === 'Upload Success') {
        btnText.textContent = 'Change Video';
      }
    }, 2000);
  }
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
      image_url: '/real-precision-agriculture.png',
      technologies: techStr ? techStr.split(',').map((t) => t.trim()) : [],
      created_at: new Date().toISOString()
    };

    try {
      // 1. Handle file upload if present
      const fileInput = document.getElementById('projImageFile');
      const file = fileInput && fileInput.files && fileInput.files[0];
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `proj_${Date.now()}.${fileExt}`;
        projData.image_url = await uploadFile('project-images', fileName, file);
      }

      // 2. Save to database
      if (id && id.length > 10) {
        await supabase.from('research_projects').update(projData).eq('id', id);
      } else {
        const { data } = await supabase.from('research_projects').insert([projData]).select();
        if (data && data[0]) projData.id = data[0].id;
      }
    } catch (err) {
      console.warn('Supabase project save error, fallback to local', err);
      alert('Error uploading project: ' + err.message);
      return; // Stop if upload/save fails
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
  loadAdminProjects();
};

// ==============================================================================
// 7b. MANAGE PROJECTS TABLE — Load, Edit, Archive, Delete
// ==============================================================================

function showProjectsListAlert(msg, type = 'success') {
  const el = document.getElementById('projects-list-alert');
  if (!el) return;
  el.className = `px-5 py-3 text-xs font-bold flex items-center gap-2 ${
    type === 'success'
      ? 'bg-emerald-50 border-b border-emerald-200 text-emerald-800'
      : 'bg-rose-50 border-b border-rose-200 text-rose-800'
  }`;
  const icon = type === 'success' ? 'M5 13l4 4L19 7' : 'M6 18L18 6M6 6l12 12';
  el.innerHTML = `
    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${icon}"/>
    </svg><span>${msg}</span>`;
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), 5000);
}

window.loadAdminProjects = async function () {
  const tbody = document.getElementById('projects-list');
  if (!tbody) return;

  tbody.innerHTML = `<tr><td colspan="4" class="py-8 text-center text-slate-400 text-xs italic">
    <svg class="w-5 h-5 animate-spin inline-block mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
    </svg>Loading…</td></tr>`;

  try {
    const { data, error } = await supabase
      .from('research_projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" class="py-10 text-center text-slate-400 text-xs italic">No projects yet — create one above.</td></tr>`;
      return;
    }

    tbody.innerHTML = data.map(proj => `
      <tr class="hover:bg-slate-50/70 transition-colors ${proj.is_archived ? 'opacity-60' : ''}">
        <td class="py-3.5 px-5">
          <div class="flex items-center gap-3">
            <img src="${proj.image_url}" alt="${proj.title}"
              class="w-10 h-8 rounded-lg object-cover border border-slate-200 shrink-0"
              onerror="this.src='/real-precision-agriculture.png'" loading="lazy" decoding="async" width="40" height="32" />
            <span class="font-semibold text-slate-800 text-xs line-clamp-2 max-w-[220px]">${proj.title}</span>
          </div>
        </td>
        <td class="py-3.5 px-5 whitespace-nowrap">
          <span class="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            ${proj.badge_label || proj.category}
          </span>
        </td>
        <td class="py-3.5 px-5 whitespace-nowrap">
          <span class="inline-flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-full
            ${proj.is_archived
              ? 'bg-amber-100 text-amber-700 border border-amber-200'
              : 'bg-emerald-100 text-emerald-700 border border-emerald-200'}">
            <span class="w-1.5 h-1.5 rounded-full ${proj.is_archived ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'}"></span>
            ${proj.is_archived ? 'Archived' : 'Published'}
          </span>
        </td>
        <td class="py-3.5 px-5 whitespace-nowrap text-right">
          <div class="flex items-center justify-end gap-1.5">
            <!-- Edit -->
            <button type="button" onclick="openEditProjModal('${proj.id}')"
              class="p-2 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-xl transition-colors cursor-pointer" title="Edit">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
            </button>
            <!-- Archive / Unarchive -->
            <button type="button" onclick="toggleArchiveProject('${proj.id}', ${proj.is_archived})"
              class="p-2 rounded-xl transition-colors cursor-pointer
                ${proj.is_archived
                  ? 'text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50'
                  : 'text-amber-600 hover:text-amber-800 hover:bg-amber-50'}"
              title="${proj.is_archived ? 'Unarchive (make public)' : 'Archive (hide from public)'}">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${proj.is_archived
                  ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>'
                  : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>'}
              </svg>
            </button>
            <!-- Delete -->
            <button type="button" onclick="deleteAdminProject('${proj.id}', '${proj.title.replace(/'/g, "\\'")}')"
              class="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer" title="Delete permanently">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
              </svg>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="4" class="py-6 text-center text-rose-400 text-xs italic">Failed to load: ${err.message}</td></tr>`;
    console.error('loadAdminProjects error', err);
  }
};

// Store for edit modal
let _editProjData = null;

window.openEditProjModal = async function (id) {
  const modal = document.getElementById('edit-project-modal');
  if (!modal) return;

  // Fetch fresh from Supabase
  try {
    const { data, error } = await supabase.from('research_projects').select('*').eq('id', id).single();
    if (error) throw error;
    _editProjData = data;
  } catch (err) {
    // Fallback to local cache
    _editProjData = projects.find(p => p.id === id) || null;
  }

  if (!_editProjData) return;

  document.getElementById('edit-proj-id').value = _editProjData.id;
  document.getElementById('edit-proj-current-image').value = _editProjData.image_url || '';
  document.getElementById('edit-proj-title').value = _editProjData.title || '';
  document.getElementById('edit-proj-category').value = _editProjData.category || 'medical';
  document.getElementById('edit-proj-badge').value = _editProjData.badge_label || '';
  document.getElementById('edit-proj-desc').value = _editProjData.description || '';
  document.getElementById('edit-proj-tech').value = Array.isArray(_editProjData.technologies)
    ? _editProjData.technologies.join(', ')
    : '';

  const preview = document.getElementById('edit-proj-image-preview');
  if (preview) preview.src = _editProjData.image_url || '/real-precision-agriculture.png';
  const nameLbl = document.getElementById('edit-proj-image-name');
  if (nameLbl) nameLbl.textContent = 'No new file chosen';
  const fileInput = document.getElementById('edit-proj-image-file');
  if (fileInput) fileInput.value = '';

  const alertEl = document.getElementById('edit-proj-alert');
  if (alertEl) alertEl.classList.add('hidden');

  modal.classList.remove('hidden');
};

window.closeEditProjModal = function () {
  const modal = document.getElementById('edit-project-modal');
  if (modal) modal.classList.add('hidden');
  _editProjData = null;
};

window.handleEditProjImageUpload = function (event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const preview = document.getElementById('edit-proj-image-preview');
    if (preview) preview.src = e.target.result;
    const nameLbl = document.getElementById('edit-proj-image-name');
    if (nameLbl) nameLbl.textContent = file.name;
  };
  reader.readAsDataURL(file);
};

function showEditProjAlert(msg, type = 'success') {
  const el = document.getElementById('edit-proj-alert');
  if (!el) return;
  el.className = `p-3 rounded-2xl text-xs font-bold flex items-center gap-2 ${
    type === 'success' ? 'bg-emerald-50 border border-emerald-300 text-emerald-800' : 'bg-rose-50 border border-rose-300 text-rose-800'
  }`;
  const icon = type === 'success' ? 'M5 13l4 4L19 7' : 'M6 18L18 6M6 6l12 12';
  el.innerHTML = `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${icon}"/></svg><span>${msg}</span>`;
  el.classList.remove('hidden');
}

const editProjForm = document.getElementById('edit-project-form');
if (editProjForm) {
  editProjForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-proj-id').value;
    const currentImage = document.getElementById('edit-proj-current-image').value;
    const fileInput = document.getElementById('edit-proj-image-file');
    const newFile = fileInput && fileInput.files && fileInput.files[0];

    const saveBtn = document.getElementById('edit-proj-save-btn');
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Saving…</span>`;
    }

    try {
      let imageUrl = currentImage;
      // Handle file upload if a new file was selected
      if (newFile) {
        const fileExt = newFile.name.split('.').pop();
        const fileName = `proj_${Date.now()}.${fileExt}`;
        imageUrl = await uploadFile('project-images', fileName, newFile);
      }

      const techStr = document.getElementById('edit-proj-tech').value.trim();
      const updateData = {
        title: document.getElementById('edit-proj-title').value.trim(),
        category: document.getElementById('edit-proj-category').value,
        badge_label: document.getElementById('edit-proj-badge').value.trim(),
        description: document.getElementById('edit-proj-desc').value.trim(),
        image_url: imageUrl,
        technologies: techStr ? techStr.split(',').map(t => t.trim()).filter(Boolean) : []
      };

      const { error } = await supabase.from('research_projects').update(updateData).eq('id', id);
      if (error) throw error;

      showEditProjAlert('✅ Project updated successfully!', 'success');

      // Update local cache
      const idx = projects.findIndex(p => p.id === id);
      if (idx !== -1) projects[idx] = { ...projects[idx], ...updateData };
      setStoredData('cmac_projects', projects);

      setTimeout(() => {
        window.closeEditProjModal();
        renderDashboard();
        loadAdminProjects();
      }, 1200);
    } catch (err) {
      showEditProjAlert('Failed to save: ' + err.message, 'error');
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>Save Changes</span>`;
      }
    }
  });
}

window.toggleArchiveProject = async function (id, currentlyArchived) {
  const newState = !currentlyArchived;
  try {
    const { error } = await supabase
      .from('research_projects')
      .update({ is_archived: newState })
      .eq('id', id);
    if (error) throw error;
    showProjectsListAlert(
      newState ? '📦 Project archived — hidden from public site.' : '✅ Project unarchived — visible on public site.',
      'success'
    );
    loadAdminProjects();
    renderDashboard();
  } catch (err) {
    showProjectsListAlert('Failed to update archive status: ' + err.message, 'error');
  }
};

window.deleteAdminProject = async function (id, title) {
  if (!confirm(`Permanently delete "${title}"?\n\nThis cannot be undone.`)) return;
  try {
    const { error } = await supabase.from('research_projects').delete().eq('id', id);
    if (error) throw error;
    showProjectsListAlert('Project permanently deleted.', 'success');
    projects = projects.filter(p => p.id !== id);
    setStoredData('cmac_projects', projects);
    renderDashboard();
    loadAdminProjects();
  } catch (err) {
    showProjectsListAlert('Failed to delete: ' + err.message, 'error');
  }
};

// Hook: reload manage table when switching to projects tab
const _origSwitchTab = window.switchAdminTab;
window.switchAdminTab = function (tab) {
  _origSwitchTab(tab);
  if (tab === 'projects') loadAdminProjects();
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
    <div class="relative bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden flex flex-col group min-h-[380px] border border-emerald-500/20">
      ${w.video_url && w.video_url.trim() !== '' ? `
        <video loop muted playsinline preload="none" class="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" poster="${w.image_url || '/client-Agrotech.jpeg'}">
          <source src="${w.video_url}" type="${(w.video_url && w.video_url.endsWith('.webm')) ? 'video/webm' : 'video/mp4'}" />
        </video>
      ` : `
        <img src="${w.image_url}" alt="${w.title}" class="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" onerror="this.src='/client-Agrotech.jpeg'" loading="lazy" decoding="async" width="600" height="400" />
      `}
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
  document.getElementById('workVideoUrl').value = '';
  const vidFileName = document.getElementById('workVideoFileName');
  if (vidFileName) vidFileName.textContent = 'No video selected';
  const vidBtnText = document.getElementById('workVideoBtnText');
  if (vidBtnText) vidBtnText.textContent = 'Choose Video';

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

  document.getElementById('workVideoUrl').value = item.video_url || '';
  const vidFileName = document.getElementById('workVideoFileName');
  const vidBtnText = document.getElementById('workVideoBtnText');
  if (vidFileName) {
    if (item.video_url) {
      const parts = item.video_url.split('/');
      vidFileName.textContent = parts[parts.length - 1] || 'Existing Video';
    } else {
      vidFileName.textContent = 'No video selected';
    }
  }
  if (vidBtnText) {
    vidBtnText.textContent = item.video_url ? 'Change Video' : 'Choose Video';
  }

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
      video_url: document.getElementById('workVideoUrl').value.trim() || null,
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
    if (isModal) setTimeout(() => window.closeProfileSettingsModal && window.closeProfileSettingsModal(), 1500);
  } catch (err) {
    // If Supabase update is local or demo session, still persist
    localStorage.setItem('cmac_admin_name', newName);
    showProfileStatus('Profile name updated locally (' + (err.message || 'Saved') + ')', false, isModal);
    checkSession();
    populateProfileTabFields();
    if (isModal) setTimeout(() => window.closeProfileSettingsModal && window.closeProfileSettingsModal(), 1500);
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
    if (isModal) setTimeout(() => window.closeProfileSettingsModal && window.closeProfileSettingsModal(), 1500);
  } catch (err) {
    localStorage.setItem('cmac_admin_email', newEmail);
    showProfileStatus('Email updated in session (' + (err.message || 'Saved') + ')', false, isModal);
    checkSession();
    populateProfileTabFields();
    if (isModal) setTimeout(() => window.closeProfileSettingsModal && window.closeProfileSettingsModal(), 1500);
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
  tabFormName.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const og = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Saving...</span>`;
    await performUpdateName(document.getElementById('tabProfileFullName').value.trim(), false);
    btn.innerHTML = og;
    btn.disabled = false;
  });
}

const tabFormEmail = document.getElementById('tabProfileEmailForm');
if (tabFormEmail) {
  tabFormEmail.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const og = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Saving...</span>`;
    await performUpdateEmail(document.getElementById('tabProfileNewEmail').value.trim(), false);
    btn.innerHTML = og;
    btn.disabled = false;
  });
}

const tabFormPass = document.getElementById('tabProfilePasswordForm');
if (tabFormPass) {
  tabFormPass.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const og = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Updating...</span>`;
    const p1 = document.getElementById('tabProfileNewPass').value.trim();
    const p2 = document.getElementById('tabProfileConfirmPass').value.trim();
    await performUpdatePassword(p1, p2, false);
    btn.innerHTML = og;
    btn.disabled = false;
  });
}

// Form Listeners - Modal
const modalFormName = document.getElementById('modalProfileNameForm');
if (modalFormName) {
  modalFormName.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const og = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Saving...</span>`;
    await performUpdateName(document.getElementById('modalProfileFullName').value.trim(), true);
    btn.innerHTML = og;
    btn.disabled = false;
  });
}

const modalFormEmail = document.getElementById('modalProfileEmailForm');
if (modalFormEmail) {
  modalFormEmail.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const og = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Saving...</span>`;
    await performUpdateEmail(document.getElementById('modalProfileNewEmail').value.trim(), true);
    btn.innerHTML = og;
    btn.disabled = false;
  });
}

const modalFormPass = document.getElementById('modalProfilePasswordForm');
if (modalFormPass) {
  modalFormPass.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const og = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Updating...</span>`;
    const p1 = document.getElementById('modalProfileNewPass').value.trim();
    const p2 = document.getElementById('modalProfileConfirmPass').value.trim();
    await performUpdatePassword(p1, p2, true);
    btn.innerHTML = og;
    btn.disabled = false;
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
// 9. INBOX & NOTIFICATIONS MANAGEMENT
// ==============================================================================
window.loadInboxData = async function () {
  const inquiriesList = document.getElementById('inquiries-list');
  const mentorshipList = document.getElementById('mentorship-list');

  if (inquiriesList) inquiriesList.innerHTML = `<tr><td colspan="5" class="py-8 text-center text-slate-400 italic">Loading inquiries...</td></tr>`;
  if (mentorshipList) mentorshipList.innerHTML = `<tr><td colspan="6" class="py-8 text-center text-slate-400 italic">Loading applications...</td></tr>`;

  try {
    // 1. Fetch Inquiries
    const { data: inquiries, error: inqErr } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (inqErr) throw inqErr;

    if (inquiriesList) {
      if (!inquiries || inquiries.length === 0) {
        inquiriesList.innerHTML = `<tr><td colspan="5" class="py-8 text-center text-slate-400 italic">No inquiries found.</td></tr>`;
      } else {
        inquiriesList.innerHTML = inquiries.map(inq => `
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-4 px-6 whitespace-nowrap text-[11px] text-slate-500 font-mono">
              ${new Date(inq.created_at).toLocaleDateString()}
            </td>
            <td class="py-4 px-6">
              <div class="font-bold text-slate-900">${inq.name}</div>
              <div class="text-[10px] text-slate-500"><a href="mailto:${inq.email}" class="hover:underline text-emerald-600">${inq.email}</a></div>
            </td>
            <td class="py-4 px-6 font-semibold text-slate-700">
              ${inq.subject || 'No Subject'}
            </td>
            <td class="py-4 px-6 text-slate-600 max-w-xs" title="${inq.message}">
              <div class="line-clamp-3 text-xs leading-relaxed">${inq.message}</div>
            </td>
            <td class="py-4 px-6 text-right">
              <button type="button" onclick="deleteInquiry('${inq.id}')" class="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer" title="Delete">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </td>
          </tr>
        `).join('');
      }
    }

    // 2. Fetch Mentorship Applications
    const { data: mentorships, error: mentErr } = await supabase
      .from('mentorship_applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (mentErr) throw mentErr;

    if (mentorshipList) {
      if (!mentorships || mentorships.length === 0) {
        mentorshipList.innerHTML = `<tr><td colspan="6" class="py-8 text-center text-slate-400 italic">No applications found.</td></tr>`;
      } else {
        mentorshipList.innerHTML = mentorships.map(app => `
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-4 px-6 whitespace-nowrap text-[11px] text-slate-500 font-mono">
              ${new Date(app.created_at).toLocaleDateString()}
            </td>
            <td class="py-4 px-6">
              <div class="font-bold text-slate-900">${app.full_name}</div>
              <div class="text-[10px] text-slate-500"><a href="mailto:${app.email}" class="hover:underline text-emerald-600">${app.email}</a></div>
              <div class="text-[10px] text-slate-500 font-mono">${app.phone}</div>
            </td>
            <td class="py-4 px-6">
              <div class="text-xs font-semibold text-slate-700">${app.university}</div>
              <div class="text-[10px] text-slate-500">${app.major} • Year ${app.study_year}</div>
            </td>
            <td class="py-4 px-6">
              <span class="px-2 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-lg text-[10px] font-bold">
                ${app.interest_area}
              </span>
            </td>
            <td class="py-4 px-6 max-w-[200px]">
              <div class="flex flex-wrap gap-2 mb-1.5">
                ${app.github_url ? `<a href="${app.github_url}" target="_blank" class="text-emerald-600 hover:bg-emerald-50 px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors">GitHub</a>` : ''}
                ${app.linkedin_url ? `<a href="${app.linkedin_url}" target="_blank" class="text-blue-600 hover:bg-blue-50 px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors">LinkedIn</a>` : ''}
              </div>
              <div class="text-[10px] text-slate-600 line-clamp-2 leading-relaxed" title="${app.motivation}">
                ${app.motivation}
              </div>
            </td>
            <td class="py-4 px-6 text-right">
              <button type="button" onclick="deleteMentorshipApp('${app.id}')" class="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer" title="Delete">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </td>
          </tr>
        `).join('');
      }
    }

  } catch (error) {
    console.error('Failed to load inbox data:', error);
    if (inquiriesList) inquiriesList.innerHTML = `<tr><td colspan="5" class="py-4 text-center text-rose-500 text-xs">Error loading data.</td></tr>`;
    if (mentorshipList) mentorshipList.innerHTML = `<tr><td colspan="6" class="py-4 text-center text-rose-500 text-xs">Error loading data.</td></tr>`;
  }
};

window.deleteInquiry = async function(id) {
  if (!confirm('Delete this inquiry permanently?')) return;
  try {
    const { error } = await supabase.from('inquiries').delete().eq('id', id);
    if (error) throw error;
    loadInboxData();
  } catch (e) {
    alert('Failed to delete inquiry: ' + e.message);
  }
};

window.deleteMentorshipApp = async function(id) {
  if (!confirm('Delete this mentorship application permanently?')) return;
  try {
    const { error } = await supabase.from('mentorship_applications').delete().eq('id', id);
    if (error) throw error;
    loadInboxData();
  } catch (e) {
    alert('Failed to delete application: ' + e.message);
  }
};
