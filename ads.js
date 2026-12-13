/* Leadwise — خانات الإعلانات: جزء من التصميم، وبتتحول لإعلانات حقيقية بمجرد إضافة كود الشبكة في LW_ADS.units */
(function(){
  function hideLbl(){ if(document.getElementById('lwadlbl'))return; var st=document.createElement('style'); st.id='lwadlbl'; st.textContent='.adslot[data-filled="1"]::before,.adslot[data-filled="1"]::after{content:none!important;display:none!important}'; document.head.appendChild(st); }
  var ADSTERRA={page:'/adframe.html',w:300,h:250};
  function adsterraFrame(){
    return '<iframe title="إعلان" width="'+ADSTERRA.w+'" height="'+ADSTERRA.h+'" style="border:0;max-width:100%;display:block" scrolling="no" loading="lazy" src="'+ADSTERRA.page+'"></iframe>';
  }
  var ADCASH={page:'/adframe-ac.html',w:300,h:250};
  function adcashFrame(){
    return '<iframe title="إعلان" width="'+ADCASH.w+'" height="'+ADCASH.h+'" style="border:0;max-width:100%;display:block" scrolling="no" loading="lazy" src="'+ADCASH.page+'"></iframe>';
  }
  /* شبكات إضافية — الكود بيتحط هنا أول ما الشبكة تقبل الموقع.
     mg = Monetag، ht = HilltopAds. طول ما code فاضي مفيش أي خانة بتظهر على الموقع. */
  var NET={
    mg:{page:'/adframe-mg.html',w:300,h:250,code:''},
    ht:{page:'/adframe-ht.html',w:300,h:250,code:''}
  };
  function netFrame(k){
    var n=NET[k]; if(!n||!n.code) return '';
    return '<iframe title="إعلان" width="'+n.w+'" height="'+n.h+'" style="border:0;max-width:100%;display:block" scrolling="no" loading="lazy" src="'+n.page+'"></iframe>';
  }
  /* خانات الشبكات الجديدة: المقالات وأسفل الصفحات بس — مش الرئيسية ولا صفحة المساعد */
  function netBottom(){
    var keys=Object.keys(NET).filter(function(k){return NET[k].code});
    if(!keys.length) return;
    var host=document.querySelector('article .wrap')||document.querySelector('main.wrap')||document.querySelector('.wrap');
    if(!host) return;
    keys.forEach(function(k){
      if(document.querySelector('[data-lwnet="'+k+'"]')) return;
      var d=document.createElement('div');
      d.className='adslot end'; d.setAttribute('data-lwnet',k); d.setAttribute('aria-label','مساحة إعلانية');
      d.innerHTML='<span class="lbl">إعلان</span>'+netFrame(k);
      host.appendChild(d);
    });
  }
  var LW0 = window.LW_ADS = window.LW_ADS || {network:'', units:{}};
  if(!LW0.network && !Object.keys(LW0.units||{}).length){
    var F=adsterraFrame(), FAC=adcashFrame();
    LW0.network='adsterra+adcash';
    ['landing_lead','landing_side','landing_end','app','article_lead','article_side','article_end'].forEach(function(k){LW0.units[k]=(k==='article_end')?FAC:F});
  }
  if(!document.getElementById('root')){
    var MAP={'ad-lead':'landing_lead','ad-end':'landing_end','ad-side':'landing_side','lead':'article_lead','end':'article_end','side':'article_side'};
    function fill(){
      document.querySelectorAll('.adslot').forEach(function(el){
        var k=null;
        Object.keys(MAP).forEach(function(c){ if(el.classList.contains(c)) k=MAP[c]; });
        var code=k&&LW0.units&&LW0.units[k];
        if(!code||el.getAttribute('data-filled')==='1') return;
        el.setAttribute('data-filled','1');
        el.style.border='0'; el.style.background='transparent';
        try{el.style.setProperty('height','auto','important');el.style.setProperty('min-height','250px','important');el.style.setProperty('display','flex','important');el.style.setProperty('align-items','center','important');el.style.setProperty('justify-content','center','important');el.style.setProperty('padding','10px 0','important')}catch(e){}
        hideLbl(); el.innerHTML=code;
        /* الخانة بتتقفل لو مفيش كرييتف، وبترجع تظهر لو الإعلان نزل بعدين */
        (function(el){
          var fr=el.querySelector('iframe');
          if(!fr) return;
          var band=el.closest?el.closest('.adband'):null;
          var hidden=false;
          function show(){
            if(!hidden) return; hidden=false;
            el.style.removeProperty('display'); el.style.removeProperty('margin');
            if(band){ band.style.removeProperty('display'); band.style.removeProperty('margin'); }
            el.removeAttribute('data-empty');
          }
          function hide(){
            if(hidden) return; hidden=true;
            el.setAttribute('data-empty','1');
            el.style.setProperty('display','none','important');
            el.style.setProperty('margin','0','important');
            if(band){ band.style.setProperty('display','none','important'); band.style.setProperty('margin','0','important'); }
          }
          function hasAd(){
            try{ var d=fr.contentDocument; return !!(d&&d.querySelector('iframe')); }catch(e){ return true; }
          }
          try{
            var d=fr.contentDocument;
            if(d&&window.MutationObserver){
              new MutationObserver(function(){ if(hasAd()) show(); }).observe(d.documentElement,{childList:true,subtree:true});
            }
          }catch(e){}
          fr.addEventListener('load',function(){ if(hasAd()) show(); });
          setTimeout(function(){ if(!hasAd()) hide(); },10000);
          var n=0,t=setInterval(function(){ n++; if(hasAd()){ show(); clearInterval(t); } else if(n>=30){ clearInterval(t); } },2000);
        })(el);
      });
    }
    function fillAll(){ fill(); netBottom(); }
    if(document.readyState!=='loading') fillAll(); else document.addEventListener('DOMContentLoaded',fillAll);
    return;
  }
  var LW = window.LW_ADS = window.LW_ADS || {network:'', units:{}};
  var CSS = [
    '.lwad{position:relative;border:1px solid var(--line,#f1e8d61a);border-radius:16px;background:linear-gradient(180deg,#1c1612 0%,#181310 100%);overflow:hidden;margin:0 auto}',
    '.lwad>.lbl{position:absolute;top:7px;inset-inline-start:12px;font:500 10px/1 "IBM Plex Sans Arabic",sans-serif;letter-spacing:.08em;color:#A39683;opacity:.7;text-transform:uppercase}',
    '.lwad .in{display:flex;align-items:center;justify-content:center;padding:0;width:100%;height:100%}',
    '.lwad[data-sz="970x90"]{width:100%;max-width:970px;min-height:90px}',
    '.lwad[data-sz="300x600"]{width:300px;height:600px}',
    '.lwad[data-sz="auto"]{width:100%;max-width:340px;min-height:250px}',
    '@media (max-width:760px){.lwad[data-sz="970x90"]{max-width:320px;min-height:100px}.lwad[data-sz="300x600"]{width:100%;max-width:320px;height:100px}}',
    '.lwad .house{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;padding:26px 20px;text-align:center}',
    '.lwad .house b{font-family:Alexandria,sans-serif;font-size:15px;color:#F1E8D6;font-weight:600}',
    '.lwad .house span{color:#A39683;font-size:13px;max-width:34em;line-height:1.7}',
    '.lwad .house a{flex:none;border:1px solid #e8a31755;color:#E8A317;border-radius:99px;padding:7px 16px;font-size:13px;font-weight:600;text-decoration:none}',
    '.lwad .house a:hover{background:#e8a31718}',
    '.adslot[data-filled="1"]{height:auto!important;min-height:250px;display:flex!important;align-items:center;justify-content:center;padding:10px 0;overflow:visible!important}',
    '.adslot[data-filled="1"] iframe{max-width:100%}',
    '.lw-wrap{max-width:1180px;margin:0 auto;padding:0 6vw 40px}',
    '.lw-wrap.app{padding:26px 0 10px}',
    '.lwad-lbl{position:absolute;top:7px;inset-inline-start:12px;font:500 10px/1 "IBM Plex Sans Arabic",sans-serif;letter-spacing:.08em;color:#A39683;opacity:.7;text-transform:uppercase}',
    '.lwlegal{border-top:1px solid var(--line,#f1e8d61a);margin-top:10px;padding:22px 6vw;display:flex;gap:16px;flex-wrap:wrap;justify-content:space-between;align-items:center;color:#A39683;font-size:12.5px}',
    '.lwlegal a{color:#A39683;text-decoration:none;border-bottom:1px solid #f1e8d62e;padding-bottom:1px}',
    '.lwlegal a:hover{color:#F1E8D6}',
    '.lwlegal .links{display:flex;gap:16px;flex-wrap:wrap}'
  ].join('');
  function style(){ if(document.getElementById('lwadcss'))return; var s=document.createElement('style'); s.id='lwadcss'; s.textContent=CSS; document.head.appendChild(s); }
  function unit(key,label,sz){
    var code=LW.units&&LW.units[key];
    var body=code?code:'<div class="house"><b>مساحة إعلانية</b><span>'+label+'</span><a href="mailto:abdulazezmmm89@gmail.com?subject=%D8%A5%D8%B9%D9%84%D8%A7%D9%86%20%D8%B9%D9%84%D9%89%20Leadwise">أعلن هنا</a></div>';
    return '<div class="lwad" data-lwad="'+key+'" data-sz="'+(sz||'970x90')+'"><span class="lbl">إعلان</span><div class="in">'+body+'</div></div>';
  }
  function has(key){ return !!document.querySelector('[data-lwad="'+key+'"]'); }
  function put(key,label,where,pos,sz){
    if(has(key)||!where) return;
    var w=document.createElement('div'); w.className='lw-wrap'+(where.closest('.main')?' app':'');
    w.innerHTML=unit(key,label,sz);
    where.insertAdjacentHTML(pos,w.outerHTML);
  }
  function legal(){
    if(document.querySelector('.lwlegal')) return;
    var land=document.querySelector('#root .land'); if(!land) return;
    land.insertAdjacentHTML('afterend','<div class="lwlegal"><span>© 2026 Leadwise — أداة عربية للعملاء والمواقع</span><span class="links"><a href="/privacy.html">سياسة الخصوصية</a><a href="/terms.html">الشروط والأحكام</a><a href="mailto:abdulazezmmm89@gmail.com">تواصل معنا</a></span></div>');
  }
  var SLOTS=[['landing_lead','.adslot.ad-lead'],['landing_side','.adslot.ad-side'],['landing_end','.adslot.ad-end']];
  function fillSlots(){
    SLOTS.forEach(function(pair){
      var key=pair[0], el=document.querySelector('#root '+pair[1]);
      var code=LW.units&&LW.units[key];
      if(!el||!code||el.getAttribute('data-filled')==='1') return;
      el.setAttribute('data-filled','1');
      try{el.style.setProperty('height','auto','important');el.style.setProperty('min-height','250px','important');el.style.setProperty('display','flex','important');el.style.setProperty('align-items','center','important');el.style.setProperty('justify-content','center','important');el.style.setProperty('padding','10px 0','important')}catch(e){}
      hideLbl(); el.innerHTML='<span class="lwad-lbl">إعلان</span>'+code;
    });
    if(document.querySelector('#root .land')) legal();
  }
  function scan(){
    style();
    fillSlots();
    var main=document.querySelector('#root .main');
    if(main){ put('app','تظهر لكل مستخدم داخل لوحة Leadwise.',main,'beforeend','auto'); }
  }
  var queued=false;
  function kick(){ if(queued)return; queued=true; requestAnimationFrame(function(){ queued=false; try{scan()}catch(e){} }); }
  new MutationObserver(kick).observe(document.getElementById('root'),{childList:true,subtree:true});
  if(document.readyState!=='loading') kick(); else document.addEventListener('DOMContentLoaded',kick);
})();
