/* Leadwise — خرائط جوجل داخل الموقع (بلا مفتاح API، وبلا تحويل العميل لرابط خارجي) */
(function(){
  if(!document.getElementById('root')) return;
  var enc = encodeURIComponent;
  function src(q,z){ return 'https://maps.google.com/maps?q='+enc(q)+'&hl=ar&z='+(z||13)+'&output=embed'; }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]}); }
  function card(q,title,sub,id){
    return '<div class="card lwmap" id="'+(id||'lwmap')+'" style="padding:0;overflow:hidden;margin:0 0 16px">'+
      '<div style="padding:14px 16px 10px"><h3 style="margin:0;font-size:16px">'+esc(title)+'</h3>'+
      (sub?'<p style="color:var(--mu);font-size:13px;margin:4px 0 0">'+esc(sub)+'</p>':'')+'</div>'+
      '<iframe src="'+src(q,13)+'" title="'+esc(title)+'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" '+
      'style="width:100%;height:360px!important;max-height:none!important;border:0;display:block;background:#fff"></iframe></div>';
  }
  function kindLabel(k){
    try{ if(typeof kindOf==='function'){ var t=kindOf(k); if(t&&t[1]) return t[1]; } }catch(e){}
    return k||'نشاط';
  }
  function findQuery(){
    var c=(document.getElementById('fc')||{}).value||'';
    var k=(document.getElementById('fk')||{}).value||'';
    return {q:(kindLabel(k)+' في '+c).trim(), city:c.trim(), label:kindLabel(k)};
  }
  function ensureFindMap(scroll){
    var host=document.getElementById('fr');
    if(!host) return null;
    var f=findQuery();
    if(!f.city) return null;
    var old=document.getElementById('lwmap');
    if(old) old.remove();
    host.insertAdjacentHTML('beforebegin', card(f.q,'خريطة '+f.label+' في '+f.city,'اضغط على أي مكان على الخريطة لعرضه، ثم أضف النشاط من النموذج تحت.','lwmap'));
    var n=document.getElementById('lwmap');
    if(scroll&&n&&n.scrollIntoView) n.scrollIntoView({behavior:'smooth',block:'center'});
    return n;
  }
  function refreshMap(){
    var n=document.getElementById('lwmap');
    if(!n) return;
    var f=findQuery();
    if(!f.city) return;
    var h=n.querySelector('h3'), sub=n.querySelector('p'), ifr=n.querySelector('iframe');
    if(ifr && ifr.getAttribute('src')!==src(f.q,13)) ifr.src=src(f.q,13);
    if(h) h.textContent='خريطة '+f.label+' في '+f.city;
    if(sub) sub.textContent='الخريطة بتتحدّث مع خانة المدينة. اضغط على أي مكان على الخريطة لعرضه، ثم أضف النشاط من النموذج تحت.';
  }
  var wired=false;
  function watchFields(){
    if(wired) return;
    var fc=document.getElementById('fc'), fk=document.getElementById('fk');
    if(!fc) return;
    wired=true;
    var t=null;
    function on(){ clearTimeout(t); t=setTimeout(refreshMap,450); }
    ['input','change','keyup'].forEach(function(ev){ fc.addEventListener(ev,on); if(fk) fk.addEventListener(ev,on); });
  }
  window.mapsOpen=function(){ ensureFindMap(true); };
  window.mapsGo=function(){ ensureFindMap(true); };
  if(typeof doFind==='function'){
    var _doFind=window.doFind;
    window.doFind=async function(){ var r=await _doFind.apply(this,arguments); try{ ensureFindMap(false); }catch(e){} return r; };
  }
  if(typeof detail==='function'){
    var _detail=window.detail;
    window.detail=function(d){
      var h=_detail.apply(this,arguments);
      try{
        var l=(typeof CACHE!=='undefined'&&CACHE)?CACHE.find(function(x){return x.id===sel}):null;
        if(!l) return h;
        var q=(l.name+' '+(l.address||l.city||'')).trim();
        h+='<div class="card" style="padding:0;overflow:hidden;margin-top:14px"><div style="padding:14px 16px 10px"><h3 style="margin:0;font-size:16px">موقع '+esc(l.name)+' على الخريطة</h3><p style="color:var(--mu);font-size:13px;margin:4px 0 0">'+esc(l.address||l.city||'')+'</p></div><iframe src="'+src(q,15)+'" title="'+esc(l.name)+'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:300px!important;max-height:none!important;border:0;display:block;background:#fff"></iframe></div>';
      }catch(e){}
      return h;
    };
  }
  function relabel(){
    var b=document.querySelector('#root .main button[onclick*="mapsOpen"]');
    if(b&&b.textContent.indexOf('افتح')===0) b.textContent='اعرض الخريطة هنا';
    var p=document.querySelector('#root .main p[style*="خرائط جوجل مجانية"]');
    if(p) p.textContent='الخريطة تُعرض داخل الصفحة باسم النشاط والمدينة، بلا فتح تاب خارجي. تنسخ الرقم من المكان ثم تضيفه تحت.';
  }
  var t=setInterval(function(){ relabel(); watchFields(); },700); setTimeout(function(){clearInterval(t)},20000);
})();
