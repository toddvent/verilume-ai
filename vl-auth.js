/* Verilume sign-in shell. Wraps the page's .login-card in the standard split layout (brand panel left, form right).
   Page markup: <body data-vl-brand-sub="..." data-vl-back="/"> <div class="login-card"> ...steps... </div> <script src="/vl-auth.js"></script>
   Optional body attributes: data-vl-headline (HTML), data-vl-brand-sub (text), data-vl-back (href), data-vl-back-label. */
(function(){
  var b=document.body, card=document.querySelector('.login-card');
  if(!card||document.querySelector('.split-wrap')) return;
  var sub=b.getAttribute('data-vl-brand-sub')||'Sign in to see what’s working, and what isn’t yet. Your team keeps every decision; the AI does the always-on work in between.';
  var head=b.getAttribute('data-vl-headline')||'Humans <span class="hl-cx">decide.</span> AI <span class="hl-media">recommends.</span>';
  var back=b.getAttribute('data-vl-back')||'/'; var backLabel=b.getAttribute('data-vl-back-label')||'← Back to site';
  var LOGO='/vl-auth-logo.png';
  var wrap=document.createElement('div'); wrap.className='split-wrap';
  wrap.innerHTML='<div class="login-brand-panel">'
   +'<div class="glow" style="left:-180px;top:-160px;width:560px;height:560px;background:radial-gradient(circle, rgba(201,147,46,0.14) 0%, rgba(201,147,46,0) 70%);"></div>'
   +'<div class="glow" style="right:-220px;bottom:-200px;width:600px;height:600px;background:radial-gradient(circle, rgba(10,88,204,0.08) 0%, rgba(10,88,204,0) 70%);"></div>'
   +'<div class="brand-body"><a href="/" aria-label="Verilume home"><img class="brand-logo" alt="Verilume" src="'+LOGO+'"></a>'
   +'<p class="eyebrow"><span class="dot"></span> Truth &amp; Light</p><h1>'+head+'</h1><p class="brand-sub"></p></div>'
   +'<p class="brand-footnote">Veri, Latin for truth. Lume, light.</p></div>'
   +'<div class="login-form-panel"><a class="back-site" href="'+back+'"></a></div>';
  wrap.querySelector('.brand-sub').textContent=sub;
  var a=wrap.querySelector('.back-site'); a.textContent=backLabel;
  var logo=document.createElement('a'); logo.href='/'; logo.setAttribute('aria-label','Verilume home'); logo.innerHTML='<img class="mobile-logo" alt="Verilume" src="'+LOGO+'">';
  card.insertBefore(logo,card.firstChild);
  wrap.querySelector('.login-form-panel').appendChild(card);
  b.insertBefore(wrap,b.firstChild);
})();
