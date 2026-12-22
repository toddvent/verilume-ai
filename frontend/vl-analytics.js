/* Verilume public-site analytics (GA4 property verilume.ai, Measurement ID G-FLXHYWG1S5).
   One file, loaded once per page with: <script async src="/vl-analytics.js"></script>
   Sends page views, plus three events without touching page code:
   generate_lead (Enterprise inquiry, assessment lead capture), sign_up (new account), login (signed in). */
(function(){
  if (window.__vlGa) return; window.__vlGa = 1;
  var ID = 'G-FLXHYWG1S5';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', ID);

  function once(key, fn){
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) {}
    fn();
  }
  function fire(name, params){ try { gtag('event', name, params || {}); } catch (e) {} }

  // A visitor who is already signed in counts as one login per browser session (retention).
  try {
    if (localStorage.getItem('verilume_active_account')) once('vl_ga_login', function(){ fire('login', { method: 'site' }); });
  } catch (e) {}

  // Watch the page's own API calls. Only successful ones are counted. The response is cloned, never altered.
  var realFetch = window.fetch;
  if (typeof realFetch !== 'function') return;
  window.fetch = function(input, init){
    var p = realFetch.apply(this, arguments);
    try {
      var url = String(typeof input === 'string' ? input : (input && input.url) || '');
      var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      var path = url.replace(/^https?:\/\/[^\/]+/, '').split('?')[0];
      if (method === 'POST') {
        var kind = null;
        if (path === '/api/public/enterprise-inquiry') kind = 'enterprise';
        else if (path === '/api/leads') kind = 'assessment';
        else if (path === '/api/auth/register-admin') kind = 'signup';
        else if (path === '/api/auth/login-user' || path === '/api/auth/verify-login-code') kind = 'login';
        if (kind) {
          p.then(function(r){
            if (!r || !r.ok) return;
            if (kind === 'enterprise') fire('generate_lead', { lead_type: 'enterprise' });
            else if (kind === 'assessment') once('vl_ga_lead_assessment', function(){ fire('generate_lead', { lead_type: 'assessment' }); });
            else if (kind === 'signup') fire('sign_up', { method: 'email' });
            else r.clone().json().then(function(j){
              if (j && j.token && !j.mfaRequired) once('vl_ga_login', function(){ fire('login', { method: 'password' }); });
            }).catch(function(){});
          }).catch(function(){});
        }
      }
    } catch (e) {}
    return p;
  };
})();
