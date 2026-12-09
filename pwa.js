/* Leadwise — تثبيت الموقع على الشاشة + ٥ توكنز عند أول تثبيت */
(function(){
  var SB_URL = 'https://pyzkyadxhutrodvotczz.supabase.co';
  var SB_KEY = 'sb_publishable_IQ1GPJQixAarCoDhjskVvw_bt3k_N0-';
  var deferred = null;

  if ('serviceWorker' in navigator) {
    addEventListener('load', function(){ navigator.serviceWorker.register('/sw.js').catch(function(){}); });
  }

  function token(){
    try {
      for (var i=0;i<localStorage.length;i++){
        var k = localStorage.key(i);
        if (/^sb-.*-auth-token$/.test(k)) {
          var v = JSON.parse(localStorage.getItem(k));
          return (v && (v.access_token || (v.currentSession && v.currentSession.access_token))) || null;
        }
      }
    } catch(e){}
    return null;
  }

  async function reward(){
    if (localStorage.getItem('lw_pwa_rewarded')) return;
    var t = token();
    if (!t) return;                       /* الضيف بيسجّل دخول بعدين */
    try {
      var r = await fetch(SB_URL + '/rest/v1/rpc/token_pwa_install', {
        method:'POST',
        headers:{'content-type':'application/json', apikey:SB_KEY, authorization:'Bearer '+t},
        body:'{}'
      });
      var j = await r.json();
      if (j && j.ok) {
        localStorage.setItem('lw_pwa_rewarded','1');
        alert(j.duplicate ? 'التطبيق متثبت عندك خلاص.' : 'تم تثبيت Leadwise على شاشتك، واتضافت 5 توكنز لرصيدك.');
        if (window.lwTokRefresh) window.lwTokRefresh();
      }
    } catch(e){}
  }

  addEventListener('appinstalled', function(){ reward(); });

  function btn(){
    var b = document.getElementById('lwpwa');
    if (b) return b;
    b = document.createElement('button');
    b.id = 'lwpwa';
    b.type = 'button';
    b.style.cssText = 'position:fixed;inset-inline-start:14px;bottom:14px;z-index:9998;display:none;align-items:center;gap:8px;padding:10px 14px;border-radius:99px;border:1px solid #e8a31755;background:#1c1612;color:#E8A317;font:600 13px/1 inherit;cursor:pointer;box-shadow:0 8px 24px #0008';
    b.innerHTML = '<span style="font-size:15px">↓</span> ثبّت Leadwise وخد <b style="font-size:15px;color:#F1E8D6">5</b> توكنز';
    b.onclick = async function(){
      if (deferred) { deferred.prompt(); var r = await deferred.userChoice; deferred = null; b.style.display='none'; if (r && r.outcome === 'accepted') reward(); }
      else alert('من قائمة المتصفح اختار «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».');
    };
    document.body.appendChild(b);
    return b;
  }

  addEventListener('beforeinstallprompt', function(e){
    e.preventDefault(); deferred = e;
    if (matchMedia('(display-mode: standalone)').matches) return;
    var b = btn(); b.style.display = 'inline-flex';
  });

  addEventListener('load', function(){
    if (matchMedia('(display-mode: standalone)').matches) { reward(); return; }
    setTimeout(function(){
      if (!deferred && /iPhone|iPad|iPod/.test(navigator.userAgent) && !localStorage.getItem('lw_pwa_rewarded')) {
        var b = btn(); b.style.display = 'inline-flex';
      }
    }, 2500);
  });
})();
