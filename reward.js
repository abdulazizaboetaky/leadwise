/* Leadwise — إعلان مقابل توكن (LW_AD_REWARDED): بيفتح إعلان حقيقي ويستنى ١٥ ثانية قبل ما يسلّم */
(function(){
  var SECONDS = 15;
  window.LW_AD_REWARDED = function(){
    return new Promise(function(resolve){
      var wrap = document.createElement('div');
      wrap.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(10,8,6,.9);display:flex;align-items:center;justify-content:center;padding:16px';
      wrap.innerHTML =
        '<div style="max-width:340px;width:100%;background:#1c1612;border:1px solid #f1e8d61a;border-radius:18px;padding:16px;text-align:center;color:#F1E8D6">'
        + '<div style="font-weight:600;font-size:15px;margin-bottom:4px">إعلان مقابل توكن</div>'
        + '<div style="font-size:12.5px;color:#A39683;margin-bottom:12px">استنى <b id="lwAdLeft">'+SECONDS+'</b> ثانية لحد ما الإعلان يخلص، والتوكن بيتضاف لوحده.</div>'
        + '<div id="lwAdSlot" style="min-height:250px;display:flex;align-items:center;justify-content:center"></div>'
        + '<button id="lwAdBtn" disabled style="margin-top:12px;width:100%;padding:11px;border-radius:12px;border:1px solid #e8a31755;background:#e8a31718;color:#E8A317;font-weight:600;font-size:14px;opacity:.5">استنى شوية…</button>'
        + '</div>';
      document.body.appendChild(wrap);

      var loaded = false, left = SECONDS, done = false, finished = false;
      var fr = document.createElement('iframe');
      fr.title = 'إعلان'; fr.width = 300; fr.height = 250; fr.scrolling = 'no'; fr.loading = 'eager';
      fr.style.cssText = 'border:0;max-width:100%;display:block';
      fr.src = 'adframe-ac.html';
      fr.addEventListener('load', function(){ loaded = true; });
      wrap.querySelector('#lwAdSlot').appendChild(fr);

      var tick = setInterval(function(){
        left--;
        var el = document.getElementById('lwAdLeft');
        if (el) el.textContent = left > 0 ? left : 0;
        if (left <= 0) { clearInterval(tick); finish(); }
      }, 1000);

      function finish(){
        finished = true;
        var b = document.getElementById('lwAdBtn');
        if (!b) return;
        b.disabled = false; b.style.opacity = '1';
        b.textContent = loaded ? 'استلم التوكن' : 'الإعلان ماوصلش — إغلاق';
      }

      wrap.querySelector('#lwAdBtn').onclick = function(){
        if (!this.disabled) {
          var ok = loaded && finished;
          wrap.remove();
          resolve(ok);
        }
      };
      var x = document.createElement('button');
      x.textContent = '×';
      x.setAttribute('aria-label','إغلاق');
      x.style.cssText = 'position:absolute;top:14px;inset-inline-end:18px;background:none;border:0;color:#A39683;font-size:24px;cursor:pointer';
      x.onclick = function(){ wrap.remove(); resolve(false); };
      wrap.appendChild(x);
    });
  };
})();
