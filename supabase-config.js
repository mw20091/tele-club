// The project URL and publishable key are public browser credentials.
// Never put a secret key, database password, or provider secret in this file.
window.TELECTRO_CONFIG = {
  url: "https://suvtzgzdpgyletvdwded.supabase.co",
  anonKey: "sb_publishable_2MjVsx94J9roW6DxMURS4Q_FV4KQQWb"
};

// Apply shared white styling and muted color refinements across the site.
if (document.head) {
  if (!document.querySelector('link[data-telectro-theme]')) {
    const theme = document.createElement('link');
    theme.rel = 'stylesheet';
    theme.href = '/light-theme.css';
    theme.dataset.telectroTheme = 'true';
    document.head.appendChild(theme);
  }
  if (!document.querySelector('link[data-telectro-refinements]')) {
    const refinements = document.createElement('link');
    refinements.rel = 'stylesheet';
    refinements.href = '/theme-refinements.css';
    refinements.dataset.telectroRefinements = 'true';
    document.head.appendChild(refinements);
  }
}

// Load dashboard enhancements without document.write. The old document.write call
// emitted a malformed script closing tag, which could stop the page parser and leave
// the full-screen boot spinner visible indefinitely.
if (['/', '/index.html', '/member-payout-details.html'].includes(location.pathname) &&
    !document.querySelector('script[data-dashboard-enhancements]')) {
  const enhancements = document.createElement('script');
  enhancements.src = '/dashboard-enhancements.js';
  enhancements.dataset.dashboardEnhancements = 'true';
  enhancements.async = false;
  document.head.appendChild(enhancements);
}

// Keep a valid public referral code while a visitor moves through the signup flow.
// The database trigger records the referrer at account creation; client metadata is
// only an attribution hint, never proof that a reward is payable.
const referralStorageKey = 'telectro_referral_code';
const referralPattern = /^[A-Z0-9]{6,16}$/;
try {
  const urlCode = new URLSearchParams(location.search).get('ref');
  if (urlCode && referralPattern.test(urlCode.trim().toUpperCase())) {
    localStorage.setItem(referralStorageKey, urlCode.trim().toUpperCase());
  }
} catch (_) {}
function getReferralCode() {
  try {
    const code = localStorage.getItem(referralStorageKey) || '';
    return referralPattern.test(code) ? code : '';
  } catch (_) { return ''; }
}

// Capture the page's Supabase client for dashboard enhancements.
if (window.supabase?.createClient) {
  const originalCreateClient = window.supabase.createClient.bind(window.supabase);
  window.supabase.createClient = (...args) => {
    const client = originalCreateClient(...args);
    const authForm = document.getElementById('af');
    if (authForm) authForm.__telectroSupabase = client;
    return client;
  };
}

window.addEventListener('load', () => {
  // Ten quick taps on the TELECTRO logo open the dedicated admin sign-in page.
  const logo = document.querySelector('.logo');
  let logoTaps = 0;
  let logoTapTimer = null;
  if (logo) {
    logo.addEventListener('click', event => {
      event.preventDefault();
      logoTaps += 1;
      clearTimeout(logoTapTimer);
      logoTapTimer = setTimeout(() => { logoTaps = 0; }, 3000);
      if (logoTaps >= 10) {
        logoTaps = 0;
        window.location.assign('/admin-payouts.html');
      }
    });
  }

  const openAuth = window.openAuth;
  if (typeof openAuth === 'function') {
    window.openAuth = function (mode, isAdmin) {
      if (isAdmin) {
        window.location.assign('/admin-payouts.html');
        return;
      }
      return openAuth.apply(this, arguments);
    };
  }

});
