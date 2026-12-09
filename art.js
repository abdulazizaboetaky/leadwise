/* Leadwise art engine: graphic cards, ad creatives, ad video, content plans. All client-side, free, no AI, no invented facts. */
(function(){
const TH=window.SITE_TH||{};
const th=l=>TH[l.category]||TH.service;
const font=(w,s)=>`${w} ${s}px Alexandria,"IBM Plex Sans Arabic",sans-serif`;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>1-Math.pow(1-clamp(x),3);
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wrap(c,text,maxW){const ws=String(text).split(/\s+/).filter(Boolean),L=[];let cur="";for(const w of ws){const t=cur?cur+" "+w:w;if(c.measureText(t).width>maxW&&cur){L.push(cur);cur=w}else cur=t}if(cur)L.push(cur);return L}
function para(c,text,x,y,maxW,lh){const L=wrap(c,text,maxW);L.forEach((s,i)=>c.fillText(s,x,y+i*lh));return y+L.length*lh}
function base(c,W,H,t){c.fillStyle=t.bg;c.fillRect(0,0,W,H);const g=c.createRadialGradient(W*.88,H*.1,10,W*.88,H*.1,W*.85);g.addColorStop(0,t.ac+"55");g.addColorStop(1,t.ac+"00");c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle=t.ink+"22";c.lineWidth=2;c.strokeRect(W*.04,W*.04,W*.92,H-W*.08)}
function pill(c,txt,cx,cy,fs,bg,fg,pad){c.font=font(700,fs);c.direction="rtl";const w=c.measureText(txt).width+pad*2,h=fs*2.2;rr(c,cx-w/2,cy-h/2,w,h,h/2);c.fillStyle=bg;c.fill();c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";c.fillText(txt,cx,cy+fs*.05);c.textBaseline="alphabetic"}
function phoneTxt(c,l,cx,y,fs,col){c.direction="ltr";c.textAlign="center";c.font=font(700,fs);c.fillStyle=col;c.fillText("+"+l.phone,cx,y);c.direction="rtl"}
function ctx2(c){c.direction="rtl";c.textAlign="right";c.textBaseline="alphabetic"}
const svc=l=>(Array.isArray(l.services)?l.services:[]).filter(Boolean);

/* ---- static cards ---- */
function drawCard(cv,l,kind,o){o=o||{};const t=th(l),W=1080,H=kind==="story"?1920:kind==="ad"?1350:1080,s=W/1080;cv.width=W;cv.height=H;const c=cv.getContext("2d");ctx2(c);base(c,W,H,t);
 const pad=96*s,R=W-pad,mw=W-pad*2;
 if(kind==="logo"){cv.height=1080;c.clearRect(0,0,W,1080);base(c,W,1080,t);const ch=(l.name||"?").trim()[0]||"?";c.beginPath();c.arc(540,500,300,0,7);c.fillStyle=t.ac;c.fill();c.beginPath();c.arc(540,500,336,0,7);c.strokeStyle=t.ac+"88";c.lineWidth=5;c.stroke();c.fillStyle="#fff";c.textAlign="center";c.font=font(800,360);c.fillText(ch,540,610);c.fillStyle=t.ink;c.font=font(800,92);c.fillText(l.name,540,930);c.fillStyle=t.mu;c.font=font(500,44);c.fillText(t.label+(l.city?" · "+l.city:""),540,1000);return}
 c.fillStyle=t.mu;c.font=font(600,38*s);c.textAlign="right";c.fillText(t.label+(l.city?" · "+l.city:""),R,pad+30*s);c.beginPath();c.arc(R+0,pad+8*s,0,0,1);
 let y=H*(kind==="story"?.22:kind==="ad"?.17:.13);
 if(kind==="intro"||kind==="story"||kind==="ad"){
  const head=kind==="ad"&&o.headline?o.headline:null;
  c.fillStyle=t.ink;c.font=font(800,(head?92:kind==="story"?128:96)*s);c.textAlign="right";y=para(c,head||l.name,R,y+110*s,mw,(head?112:kind==="story"?148:114)*s);
  c.fillStyle=t.ac;c.font=font(800,(head?56:kind==="story"?88:64)*s);y=para(c,head?l.name:t.hero,R,y+14*s,mw,(head?76:kind==="story"?104:80)*s);
  c.fillStyle=t.mu;c.font=font(500,(kind==="intro"?36:42)*s);y=para(c,t.sub,R,y+30*s,mw,(kind==="intro"?54:64)*s);
  if(kind==="ad"&&o.offer){y+=30*s;pill(c,o.offer,W/2,y+40*s,50*s,t.ac+"22",t.ac,40*s);c.strokeStyle=t.ac+"88";c.lineWidth=3}
 }else if(kind==="services"){
  c.fillStyle=t.ac;c.font=font(800,56*s);c.textAlign="right";c.fillText(t.sec,R,y+80*s);c.fillStyle=t.ink;c.font=font(800,92*s);y=para(c,l.name,R,y+190*s,mw,110*s);y+=40*s;
  const L=svc(l).slice(0,5);(L.length?L:[""]).forEach((x,i)=>{c.strokeStyle=t.ink+"26";c.lineWidth=2;c.beginPath();c.moveTo(pad,y);c.lineTo(R,y);c.stroke();c.fillStyle=t.ink;c.font=font(700,66*s);c.textAlign="right";c.fillText(x||"أضف خدمات العميل من صفحته",R-90*s,y+86*s);c.fillStyle=t.ac;c.font=font(700,40*s);c.fillText(String(i+1).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]).padStart(2,"٠"),R,y+82*s);y+=120*s});
 }else if(kind==="text"){
  c.fillStyle=t.ink;c.font=font(700,70*s);c.textAlign="right";y=para(c,o.text||"",R,H*.26,mw,112*s);c.fillStyle=t.ac;c.font=font(800,56*s);c.fillText(l.name,R,Math.min(y+90*s,H-pad-260*s));
 }
 const by=H-pad-120*s;pill(c,"تواصل عبر واتساب",W/2,by,56*s,t.ac,"#fff",64*s);phoneTxt(c,l,W/2,by+130*s,46*s,t.mu);
}
/* ---- video ---- */
const DUR=8;
function sceneA(tm,a,b,f=.4){return clamp((tm-a)/f)*clamp((b-tm)/f)}
function drawVideo(c,W,H,l,t,tm){ctx2(c);base(c,W,H,t);const s=W/1080*1.5,pad=70,R=W-pad,mw=W-pad*2;
 let a=sceneA(tm,-1,2.8);if(a>0){c.globalAlpha=a;const k=ease(tm/.7);c.fillStyle=t.mu;c.font=font(600,34*s/1.5*1.5);c.textAlign="right";c.fillText(t.label+(l.city?" · "+l.city:""),R,H*.3-(1-k)*30);c.fillStyle=t.ink;c.font=font(800,92*s/1.5*1.5);const y=para(c,l.name,R,H*.38-(1-k)*30,mw,108*s/1.5*1.5);c.fillStyle=t.ac;c.font=font(800,64*s/1.5*1.5);para(c,t.hero,R,y+12,mw,80)}
 a=sceneA(tm,2.8,5.8);if(a>0){c.globalAlpha=a;c.fillStyle=t.ac;c.font=font(800,54);c.textAlign="right";c.fillText(t.sec,R,H*.26);const L=svc(l).slice(0,4);(L.length?L:[l.name]).forEach((x,i)=>{const k=ease((tm-2.9-i*.45)/.5),y=H*.34+i*130;c.globalAlpha=a*k;c.fillStyle=t.ink;c.font=font(700,60);c.fillText(x,R-(1-k)*-40,y+80);c.strokeStyle=t.ink+"30";c.lineWidth=2;c.beginPath();c.moveTo(pad,y);c.lineTo(R,y);c.stroke()})}
 a=sceneA(tm,5.8,9);if(a>0){c.globalAlpha=a;const k=1+Math.sin(tm*5)*.03;c.fillStyle=t.ink;c.font=font(800,78);c.textAlign="center";para(c,t.foot,W/2,H*.38,mw,96);c.save();c.translate(W/2,H*.62);c.scale(k,k);pill(c,"تواصل عبر واتساب",0,0,54,t.ac,"#fff",60);c.restore();phoneTxt(c,l,W/2,H*.62+130,48,t.mu);ctx2(c)}
 c.globalAlpha=1}
function fontsReady(){return Promise.all([document.fonts.load('800 40px Alexandria'),document.fonts.load('700 40px Alexandria'),document.fonts.load('500 40px "IBM Plex Sans Arabic"')]).catch(()=>{})}
async function recordVideo(l,onP){const t=th(l),c=document.createElement("canvas");c.width=720;c.height=1280;const x=c.getContext("2d");await fontsReady();
 const mt=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));if(!mt)throw new Error("المتصفح لا يدعم تسجيل الفيديو");
 const st=c.captureStream(30),rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:2500000}),ch=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};const done=new Promise(r=>rec.onstop=r);rec.start(200);
 const t0=performance.now();await new Promise(res=>{(function f(){const tm=(performance.now()-t0)/1000;drawVideo(x,720,1280,l,t,Math.min(tm,DUR));if(onP)onP(clamp(tm/DUR));if(tm<DUR)requestAnimationFrame(f);else res()})()});
 await new Promise(r=>setTimeout(r,250));rec.stop();await done;return{blob:new Blob(ch,{type:mt.split(";")[0]}),ext:mt.includes("mp4")?"mp4":"webm"}}
/* ---- content ---- */
function plan(l){const t=th(l),S=svc(l),n=l.name,c=l.city||"",tag=("#"+(c||"مصر").replace(/\s+/g,"_")+" #"+t.label.replace(/\s+/g,"_")),s=i=>S[i%Math.max(S.length,1)]||"خدماتنا";
 const rest=l.category==="restaurant";
 const days=[
 ["السبت","تعريف",`أهلاً بكم في ${n}${c?" في "+c:""}. ${S.length?"عندنا "+S.slice(0,3).join("، ")+".":"يسعدنا خدمتكم."} تواصلوا معنا على واتساب في أي وقت.`],
 ["الأحد","خدمة",rest?`جربوا ${s(0)} عندنا. اسألونا عن التفاصيل على واتساب.`:`${s(0)}: اسألونا عن التفاصيل وسنرد عليكم.`],
 ["الاثنين","سؤال",`إيه الحاجة اللي بتدوروا عليها؟ اكتبوا لنا في التعليقات أو على واتساب.`],
 ["الثلاثاء","خدمة",rest?`${s(1)} من ${n}. اطلبوا على واتساب.`:`${s(1)} عندنا في ${n}. كلمونا على واتساب.`],
 ["الأربعاء","مواعيد",l.hours?`مواعيدنا: ${l.hours}. في انتظاركم.`:`اسألونا عن مواعيد العمل على واتساب.`],
 ["الخميس","خدمة",`${s(2)}${c?" في "+c:""}: ${n} في خدمتكم.`],
 ["الجمعة","دعوة",`${n} في خدمتكم دائماً. أي استفسار؟ راسلونا على واتساب.`]];
 return days.map(d=>({day:d[0],type:d[1],text:d[2]+"\n"+tag}))}
function faceless(l,service){const t=th(l),c=l.city||"";return[
 ["المشهد ١ (٣ ثوانٍ)","نص على الشاشة: "+(service?"محتاج "+service+"؟":"بتدوّر على "+t.label+"؟"),"تعليق صوتي: "+(service?"لو محتاج "+service+"،":"لو بتدوّر على "+t.label+"،")+" اسمع الحل."],
 ["المشهد ٢ (٤ ثوانٍ)","نص على الشاشة: "+l.name+(c?" · "+c:""),"تعليق صوتي: ده "+l.name+(c?" في "+c:"")+"."],
 ["المشهد ٣ (٤ ثوانٍ)","نص على الشاشة: "+(service||svc(l)[0]||"خدماتنا"),"تعليق صوتي: بنقدم "+(service||svc(l).slice(0,3).join(" و")||"خدماتنا")+"."],
 ["المشهد ٤ (٣ ثوانٍ)","نص على الشاشة: كلمنا واتساب +"+l.phone,"تعليق صوتي: كلمنا على واتساب دلوقتي."]]}
/* ---- UI ---- */
window.ART=window.ART||{cid:null,kind:"intro",video:null};
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function cur(d){const L=d.leads;if(!L.length)return null;let l=L.find(x=>x.id===ART.cid);if(!l){l=L[0];ART.cid=l.id}return l}
function picker(d,fn){return `<label>العميل</label><select id="ac" onchange="ART.cid=this.value;${fn}">${d.leads.map(l=>`<option value="${l.id}"${l.id===ART.cid?" selected":""}>${E(l.name)}</option>`).join("")}</select>`}
function empty(k,txt){return `${secHead(k)}<div class="card" style="margin-top:14px"><h3 style="margin-bottom:6px">أضف عميلاً أولاً</h3><p style="color:var(--mu);font-size:13px;line-height:1.8;margin-bottom:12px">${txt}</p><div class="row"><button class="btn p" onclick="nav('find')">اعثر على عميل</button><button class="btn" onclick="nav('leads')">أضف يدوياً</button></div></div>`}
window.artDl=function(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
window.artPng=function(cv,name){cv.toBlob(b=>artDl(b,name),"image/png")};
window.artCopy=function(txt,btn){navigator.clipboard.writeText(txt).then(()=>{const o=btn.textContent;btn.textContent="تم النسخ";setTimeout(()=>btn.textContent=o,1200)}).catch(()=>alert("تعذر النسخ"))};
/* design */
window.design=function(d){const l=cur(d);if(!l)return empty("design","التصميم يبدأ من عميل حقيقي: اسمه ونشاطه ورقمه. أضف عميلاً وسيظهر هنا بتصميماته.");
 const K=[["intro","منشور تعريفي"],["services","منشور الخدمات"],["story","ستوري"],["logo","شعار بسيط"]];if(!K.find(k=>k[0]===ART.kind))ART.kind="intro";
 setTimeout(artDesignDraw,60);
 return `${secHead("design","تصميم جاهز للنشر لكل عميل: يُرسم بلون نشاطه وبياناته، وينزل صورة PNG.")}
 <div class="card" style="margin-top:14px">${picker(d,"app()")}<label>النوع</label><select id="ak" onchange="ART.kind=this.value;artDesignDraw()">${K.map(k=>`<option value="${k[0]}"${k[0]===ART.kind?" selected":""}>${k[1]}</option>`).join("")}</select>
 <canvas id="cv" style="width:100%;max-width:420px;height:auto;border-radius:16px;border:1px solid var(--line);display:block;margin:6px auto 14px"></canvas>
 <div class="row"><button class="btn p" onclick="artDesignDl()">تنزيل الصورة</button></div>
 <p style="color:var(--mu);font-size:12px;margin-top:10px">الألوان والنص من قالب نشاط العميل. أضف خدماته من صفحته لتظهر في منشور الخدمات.</p></div>${engine(d)}`};
window.artDesignDraw=async function(){const cv=document.getElementById("cv");if(!cv)return;await fontsReady();const l=cur(DB());if(l)drawCard(cv,l,ART.kind,{})};
window.artDesignDl=function(){const cv=document.getElementById("cv"),l=cur(DB());if(cv&&l)artPng(cv,"leadwise-"+ART.kind+".png")};
/* ads */
window.ads=function(d){const l=cur(d);if(!l)return empty("ads","الإعلان يخدم عميلاً حقيقياً. أضف عميلاً وسنبني له صورة إعلان وفيديو قصير وصياغات جاهزة.");
 ART.ad=ART.ad||{headline:"",offer:""};setTimeout(artAdDraw,60);
 return `${secHead("ads","صورة إعلانية وفيديو ٨ ثوانٍ وصياغات نص، لكل عميل، جاهزة للنشر.")}
 <div class="card" style="margin-top:14px">${picker(d,"app()")}
 <label>عنوان الإعلان (اختياري)</label><input id="ah" value="${E(ART.ad.headline)}" oninput="ART.ad.headline=this.value;artAdDraw()" placeholder="مثال: جرّب طواجننا اليوم">
 <label>العرض (اكتبه أنت، لا نضيف أسعاراً من عندنا)</label><input id="ao" value="${E(ART.ad.offer)}" oninput="ART.ad.offer=this.value;artAdDraw()" placeholder="مثال: خصم على الطلب الأول">
 <canvas id="cv" style="width:100%;max-width:420px;height:auto;border-radius:16px;border:1px solid var(--line);display:block;margin:6px auto 14px"></canvas>
 <div class="row"><button class="btn p" onclick="artPng(document.getElementById('cv'),'leadwise-ad.png')">تنزيل صورة الإعلان</button><button class="btn" id="avb" onclick="artVideo()">إنشاء فيديو ٨ ثوانٍ</button></div>
 <div id="avs" style="color:var(--mu);font-size:13px;margin-top:10px"></div></div>
 <div class="card" style="margin-top:14px"><h3 style="margin-bottom:10px">صياغات النص</h3>${adCopies(l).map((x,i)=>`<div style="margin-bottom:14px"><pre>${E(x)}</pre><button class="btn" style="margin-top:8px" onclick="artCopy(ART.copies[${i}],this)">نسخ</button></div>`).join("")}</div>${engine(d)}`};
function adCopies(l){const t=th(l),S=svc(l),o=(ART.ad||{}),city=l.city?" في "+l.city:"";const arr=[
 `${o.headline||t.hero}\n${l.name}${city}.\n${S.length?S.slice(0,4).join("، ")+".":""}${o.offer?"\n"+o.offer:""}\nراسلونا على واتساب: +${l.phone}`,
 `${l.name}${city}: ${S[0]||t.label}.${o.offer?" "+o.offer+".":""} كلمنا على واتساب.`,
 `${o.headline||("محتاج "+(S[0]||t.label)+"؟")}\nتواصل معنا الآن: +${l.phone}`];ART.copies=arr;return arr}
window.artAdDraw=async function(){const cv=document.getElementById("cv");if(!cv)return;await fontsReady();const l=cur(DB());if(l){drawCard(cv,l,"ad",ART.ad||{});adCopies(l)}};
window.artVideo=async function(){const l=cur(DB()),b=document.getElementById("avb"),st=document.getElementById("avs");if(!l)return;b.disabled=true;st.textContent="جارٍ إنشاء الفيديو...";
 try{const r=await recordVideo(l,p=>{st.textContent="جارٍ إنشاء الفيديو "+Math.round(p*100)+"٪"});ART.video=r;if(!r.blob.size)throw new Error("فيديو فارغ");
  st.innerHTML='<video controls playsinline style="width:100%;max-width:300px;border-radius:14px;display:block;margin:8px auto" src="'+URL.createObjectURL(r.blob)+'"></video><div class="row" style="justify-content:center"><button class="btn p" onclick="artDl(ART.video.blob,\'leadwise-ad.\'+ART.video.ext)">تنزيل الفيديو</button></div>'}catch(e){st.textContent="تعذر إنشاء الفيديو: "+e.message}b.disabled=false};
/* content */
window.content=function(d){const l=cur(d);if(!l)return empty("content","المحتوى يُكتب لنشاط حقيقي. أضف عميلاً وسنجهز له خطة أسبوع وسكربت فيديو قصير بلا وجه.");
 const P=plan(l),S=svc(l);ART.plan=P;ART.fsrv=ART.fsrv||"";
 return `${secHead("content","خطة أسبوع جاهزة للنشر، وسكربت فيديو قصير بلا وجه، من بيانات العميل نفسها.")}
 <div class="card" style="margin-top:14px">${picker(d,"app()")}<p style="color:var(--mu);font-size:12px">النصوص قوالب جاهزة تُملأ ببيانات العميل (الاسم والمدينة والخدمات والمواعيد). لا نخترع معلومات ولا أسعاراً.</p></div>
 <div class="card" style="margin-top:14px"><h3 style="margin-bottom:10px">خطة الأسبوع</h3>${P.map((x,i)=>`<div style="padding:12px 0;border-top:1px solid var(--line)"><div class="row" style="justify-content:space-between"><b>${x.day}</b><span class="tag t-built">${x.type}</span></div><pre style="margin-top:8px">${E(x.text)}</pre><div class="row" style="margin-top:8px"><button class="btn" onclick="artCopy(ART.plan[${i}].text,this)">نسخ النص</button><button class="btn" onclick="artPost(${i})">تنزيل صورة المنشور</button></div></div>`).join("")}</div>
 <div class="card" style="margin-top:14px"><h3 style="margin-bottom:6px">سكربت فيديو قصير بلا وجه</h3><label>الخدمة</label><select id="fs" onchange="ART.fsrv=this.value;app()"><option value="">عامّة</option>${S.map(x=>`<option${x===ART.fsrv?" selected":""}>${E(x)}</option>`).join("")}</select>
 ${faceless(l,ART.fsrv).map(r=>`<div style="padding:10px 0;border-top:1px solid var(--line)"><b>${r[0]}</b><p style="color:var(--mu);margin-top:4px">${E(r[1])}</p><p>${E(r[2])}</p></div>`).join("")}
 <button class="btn" style="margin-top:10px" onclick="artCopy(faceless(cur(DB()),ART.fsrv).map(r=>r.join('\\n')).join('\\n\\n'),this)">نسخ السكربت كاملاً</button></div>${engine(d)}`};
window.artPost=async function(i){const l=cur(DB());if(!l)return;await fontsReady();const cv=document.createElement("canvas");drawCard(cv,l,"text",{text:ART.plan[i].text.split("\n")[0]});artPng(cv,"leadwise-"+(i+1)+".png")};
window.faceless=faceless;window.cur=cur;window.drawCard=drawCard;window.drawVideo=drawVideo;window.recordVideo=recordVideo;
})();
