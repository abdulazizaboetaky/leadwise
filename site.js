/* Leadwise client site generator — one input, one finished site, deterministic variety. */
(function(){
const CAT={
 restaurant:{label:"مطعم",schema:"Restaurant",cta:"اطلب على واتساب",unit:["صنف","صنفان","أصناف","صنفاً"],
  tag:["طعم يستحق المشوار","من المطبخ لطاولتك","أكل يفرق عن العادة"],
  intro:"مطعم في {city}. للاستفسار عن القائمة والأسعار، اتصل بنا أو راسلنا على واتساب.",
  ask:[["القائمة والأسعار","اسألنا عن الأصناف والأسعار الحالية"],["الحجز والتوصيل","احجز طاولة أو اطلب للتوصيل"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"]],
  defaultServices:[]},
 cafe:{label:"كافيه",schema:"CafeOrCoffeeShop",cta:"اطلب على واتساب",unit:["صنف","صنفان","أصناف","صنفاً"],
  tag:["قهوة تعمل مزاجك","قعدة تستاهل","من غير استعجال"],
  intro:"كافيه في {city}. للاستفسار عن المنيو والمواعيد، اتصل بنا أو راسلنا على واتساب.",
  ask:[["المنيو والأسعار","اسألنا عن الأصناف والأسعار الحالية"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"],["الحجز والطلبات","احجز مكان أو اطلب للتوصيل"]],
  defaultServices:[]},
 clinic:{label:"عيادة",schema:"MedicalClinic",cta:"احجز على واتساب",unit:["خدمة","خدمتان","خدمات","خدمة"],
  tag:["رعاية تبدأ بالإنصات","موعدك في الوقت","اطمّن على صحتك"],
  intro:"عيادة في {city}. للحجز والاستفسار عن المواعيد، اتصل بنا أو راسلنا على واتساب.",
  ask:[["الحجز والمواعيد","احجز ميعادك أو اسأل عن الأوقات المتاحة"],["الكشف والخدمات","اعرف الخدمات المتاحة والكشف"],["الموقع والوصول","اعرف عنوان العيادة وإزاي توصل"]],
  defaultServices:[]},
 gym:{label:"جيم",schema:"ExerciseGym",cta:"احجز على واتساب",unit:["خدمة","خدمتان","خدمات","خدمة"],
  tag:["ابدأ من النهاردة","تمرين يستاهل","مكان يشدّك"],
  intro:"جيم في {city}. للاستفسار عن الاشتراكات والمواعيد، اتصل بنا أو راسلنا على واتساب.",
  ask:[["الاشتراكات والأسعار","اسأل عن أسعار الاشتراك والعروض الحالية"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"],["جلسة تجريبية","احجز جلسة تجربة قبل ما تشترك"]],
  defaultServices:[]},
 pharmacy:{label:"صيدلية",schema:"Pharmacy",cta:"راسلنا على واتساب",unit:["خدمة","خدمتان","خدمات","خدمة"],
  tag:["الدوا اللي تحتاجه","قريب منك","استفسار سريع"],
  intro:"صيدلية في {city}. للاستفسار عن التوفر، اتصل بنا أو راسلنا على واتساب.",
  ask:[["توفّر الدوا","اسأل عن دوا قبل ما تيجي"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"],["التوصيل","اسأل عن توصيل الطلبات"]],
  defaultServices:[]},
 repair:{label:"صيانة",schema:"HomeAndConstructionBusiness",cta:"كلّمنا على واتساب",unit:["خدمة","خدمتان","خدمات","خدمة"],
  tag:["نُصلحها من أول زيارة","شغل يُعتمد عليه","بدون لف ودوران"],
  intro:"صيانة في {city}. للاستفسار عن الأسعار والمواعيد، اتصل بنا أو راسلنا على واتساب.",
  ask:[["الخدمات","اعرف إيه اللي بنصلحه"],["الأسعار","اسأل عن تكلفة الإصلاح"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"]],
  defaultServices:[]},
 beauty:{label:"تجميل",schema:"BeautySalon",cta:"احجزي على واتساب",unit:["خدمة","خدمتان","خدمات","خدمة"],
  tag:["تفاصيل تُحدث فرقاً","اهتمام بالتفاصيل","نتيجة تُشبهك"],
  intro:"مركز تجميل في {city}. للحجز والاستفسار عن الخدمات، اتصل بنا أو راسلنا على واتساب.",
  ask:[["الخدمات","اعرف الخدمات المتاحة"],["الأسعار","اسأل عن أسعار الخدمات"],["الحجز","احجز ميعادك"]],
  defaultServices:[]},
 shop:{label:"معرض",schema:"Store",cta:"استفسر على واتساب",unit:["معروض","معروضان","معروضات","معروضاً"],
  tag:["اختيارك يبدأ من هنا","جودة تُلمس","تشكيلة تستاهل"],
  intro:"معرض في {city}. للاستفسار عن المعروضات والأسعار، اتصل بنا أو راسلنا على واتساب.",
  ask:[["المعروضات","اسأل عن المتوفر والأسعار"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"],["التوصيل","اسأل عن التوصيل"]],
  defaultServices:[]},
 showroom:{label:"معرض",schema:"Store",cta:"استفسر على واتساب",unit:["معروض","معروضان","معروضات","معروضاً"],
  tag:["اختيارك يبدأ من هنا","جودة تُلمس","تشكيلة تستاهل"],
  intro:"معرض في {city}. للاستفسار عن المعروضات والأسعار، اتصل بنا أو راسلنا على واتساب.",
  ask:[["المعروضات","اسأل عن المتوفر والأسعار"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"],["زيارة","حدد ميعاد للزيارة"]],
  defaultServices:[]},
 service:{label:"خدمة",schema:"LocalBusiness",cta:"تواصل على واتساب",unit:["خدمة","خدمتان","خدمات","خدمة"],
  tag:["شغل يُطمئن","من أول زيارة","بدون لف ودوران"],
  intro:"خدمة في {city}. للاستفسار عن الأسعار والمواعيد، اتصل بنا أو راسلنا على واتساب.",
  ask:[["الخدمات","اعرف الخدمات المتاحة"],["الأسعار","اسأل عن التكلفة"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"]],
  defaultServices:[]}
};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ar=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const cnt=(n,f)=>n===1?f[0]:n===2?f[1]:ar(String(n))+" "+(n>=3&&n<=10?f[2]:f[3]);
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return Math.abs(h)};
const WA='<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.2s-.7.9-.9 1.1c-.2.2-.4.2-.7.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.1-.2.2-.3.3-.5 0-.2 0-.4-.1-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.8 3.3.7.5 0 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4z"/><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2m0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.2.9.9-3.1-.2-.3A8.2 8.2 0 1 1 12 20.2"/></svg>';
const PH='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6.5 3.5h2.2l1.6 4-2 1.4a12 12 0 0 0 5.8 5.8l1.4-2 4 1.6v2.2a2.5 2.5 0 0 1-2.7 2.5C10.6 18.4 5.6 13.4 4 6.2A2.5 2.5 0 0 1 6.5 3.5z"/></svg>';

const PAL={
 restaurant:[
  {bg:"#FBF7EF",ink:"#1B2A20",mu:"#6B6552",ac:"#B4552D",card:"#FFFFFF",dark:"#1F251D",band:"#241A12"},
  {bg:"#F7EFE2",ink:"#221A14",mu:"#6E6154",ac:"#8A3B24",card:"#FFFCF5",dark:"#2A1E16",band:"#2C1D14"},
  {bg:"#14100C",ink:"#F3EADA",mu:"#A79A88",ac:"#E8A317",card:"#1D1813",dark:"#0B0906",band:"#1A140D",darkTheme:1},
  {bg:"#F2F1EA",ink:"#182420",mu:"#5F6B63",ac:"#2F6B4F",card:"#FFFFFF",dark:"#14201B",band:"#17251F"}],
 clinic:[
  {bg:"#F3F8F7",ink:"#0F2420",mu:"#5E6F6A",ac:"#2E7D6B",card:"#FFFFFF",dark:"#0E2B26",band:"#0F2E28"},
  {bg:"#F5F7FA",ink:"#12202E",mu:"#5E6B78",ac:"#2B5F8A",card:"#FFFFFF",dark:"#0E1B26",band:"#112436"},
  {bg:"#FBF6F4",ink:"#241816",mu:"#6E615D",ac:"#A24C3C",card:"#FFFFFF",dark:"#261512",band:"#2A1915"}],
 pharmacy:[
  {bg:"#F1F8F6",ink:"#0E2620",mu:"#5A6F68",ac:"#1E7A66",card:"#FFFFFF",dark:"#0C221C",band:"#0D2A22"},
  {bg:"#F4F6FB",ink:"#131E2C",mu:"#5F6A79",ac:"#33589B",card:"#FFFFFF",dark:"#101A28",band:"#132340"}],
 cafe:[
  {bg:"#F7F1E7",ink:"#241B12",mu:"#6E6152",ac:"#7A4B2A",card:"#FFFBF3",dark:"#221A12",band:"#2A1E14"},
  {bg:"#12100E",ink:"#F2E9DC",mu:"#A29788",ac:"#C99A5B",card:"#1C1815",dark:"#0A0908",band:"#191411",darkTheme:1},
  {bg:"#F1F2EC",ink:"#1C231B",mu:"#616B60",ac:"#4B6B3A",card:"#FFFFFF",dark:"#182016",band:"#1B241A"}],
 gym:[
  {bg:"#121316",ink:"#F2F4F7",mu:"#9AA3AE",ac:"#E4572E",card:"#1B1D22",dark:"#0A0B0D",band:"#17181C",darkTheme:1},
  {bg:"#F4F4F2",ink:"#15181C",mu:"#5F656D",ac:"#1F6FEB",card:"#FFFFFF",dark:"#12161B",band:"#191E24"},
  {bg:"#101012",ink:"#F5F5F3",mu:"#A0A0A0",ac:"#C6F24E",card:"#191A1C",dark:"#08080A",band:"#141416",darkTheme:1}],
 repair:[
  {bg:"#14110E",ink:"#F1E8D6",mu:"#A39683",ac:"#E8A317",card:"#1C1713",dark:"#0B0906",band:"#241B0C",darkTheme:1},
  {bg:"#F6F4F0",ink:"#1A1A1A",mu:"#63635F",ac:"#B0451F",card:"#FFFFFF",dark:"#161616",band:"#1E1C19"}],
 beauty:[
  {bg:"#FBF4F6",ink:"#2A1A20",mu:"#7A626A",ac:"#C2455A",card:"#FFFFFF",dark:"#2A1A20",band:"#33161F"},
  {bg:"#F7F2EC",ink:"#241C18",mu:"#6E625C",ac:"#9B5E42",card:"#FFFFFF",dark:"#221A16",band:"#2A1E18"}],
 shop:[
  {bg:"#F6F1E5",ink:"#1E1B16",mu:"#6E6656",ac:"#8C5A2B",card:"#FFFCF4",dark:"#1E1B16",band:"#2A2117"},
  {bg:"#F2F4F6",ink:"#161B21",mu:"#5E6771",ac:"#2F5D7C",card:"#FFFFFF",dark:"#121820",band:"#16202A"}],
 service:[
  {bg:"#F4F5F7",ink:"#141A22",mu:"#5E6773",ac:"#3A5A8C",card:"#FFFFFF",dark:"#101620",band:"#141C28"},
  {bg:"#FBF6EC",ink:"#221C10",mu:"#6C6350",ac:"#9A6B1E",card:"#FFFDF6",dark:"#211A0F",band:"#271E11"},
  {bg:"#12151A",ink:"#EDF0F4",mu:"#98A1AD",ac:"#5B9BD5",card:"#1A1F26",dark:"#0A0D11",band:"#161B21",darkTheme:1}]
};

function motif(kind,ac,ink){
 const pat={
  dots:`<pattern id="m" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="${ac}" opacity=".55"/></pattern>`,
  grid:`<pattern id="m" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0v34" fill="none" stroke="${ac}" stroke-width=".9" opacity=".5"/></pattern>`,
  arcs:`<pattern id="m" width="120" height="120" patternUnits="userSpaceOnUse"><g fill="none" stroke="${ac}" stroke-width="1.1" opacity=".5"><circle cx="0" cy="120" r="46"/><circle cx="0" cy="120" r="74"/><circle cx="0" cy="120" r="102"/></g></pattern>`,
  rings:`<pattern id="m" width="90" height="90" patternUnits="userSpaceOnUse"><g fill="none" stroke="${ink}" stroke-width=".9" opacity=".28"><circle cx="45" cy="45" r="30"/><circle cx="45" cy="45" r="18"/></g></pattern>`
 }[kind]||'';
 return `<svg class="motif" aria-hidden="true" preserveAspectRatio="none"><defs>${pat}</defs><rect width="100%" height="100%" fill="url(#m)"/></svg>`;
}

function pick(name,city){
 const h=hash(name+"|"+city);
 return {pal:h%997, hero:h%3, motif:(h>>3)%4, radius:(h>>5)%2, scale:(h>>7)%2, svc:(h>>9)%3, bar:(h>>11)%2, h};
}

function css(t,p){
 const rad=t.radius?22:3, rad2=t.radius?14:2;
 return `@font-face{font-family:'Alexandria';font-weight:800;font-display:block;src:url('fonts/alexandria-800-arabic.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:'Alexandria';font-weight:800;font-display:block;src:url('fonts/alexandria-800-latin.woff2') format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:'Alexandria';font-weight:700;font-display:block;src:url('fonts/alexandria-700-arabic.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:'Plex';font-weight:400;font-display:optional;src:url('fonts/ibmplexsansa-400-arabic.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:'Plex';font-weight:400;font-display:optional;src:url('fonts/ibmplexsansa-400-latin.woff2') format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:'Plex';font-weight:600;font-display:optional;src:url('fonts/ibmplexsansa-600-arabic.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF}
:root{--bg:${p.bg};--ink:${p.ink};--mu:${p.mu};--ac:${p.ac};--card:${p.card};--dark:${p.dark};--band:${p.band};--r:${rad}px;--r2:${rad2}px;--line:color-mix(in srgb,var(--ink) 13%,transparent)}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body.hasdock{padding-bottom:calc(80px + env(safe-area-inset-bottom))}
body{background:var(--bg);color:var(--ink);font:17px/1.8 Plex,system-ui,'Segoe UI',Tahoma,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
h1,h2,h3,.brand,.num{font-family:Alexandria,Plex,system-ui,Tahoma,sans-serif;font-weight:800;letter-spacing:-.02em;line-height:1.24}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
.wrap{max-width:1080px;margin:auto;padding:0 20px}
.top{position:sticky;top:0;z-index:30;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:62px;gap:12px}
.brand{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62%}
.call{display:inline-flex;align-items:center;gap:7px;border:1px solid color-mix(in srgb,var(--ink) 20%,transparent);border-radius:99px;padding:7px 14px;font-size:13.5px;font-weight:600;white-space:nowrap}
.hero{position:relative;overflow:hidden;padding:34px 0 46px}
.hero.center{text-align:center}
.hero.center .lead{max-width:26em;margin-inline:auto}
.hero .wrap{position:relative;z-index:2}
h1{font-size:clamp(32px,${t.scale?'9.4vw':'7.8vw'},${t.scale?'78px':'60px'})}
h1 em{font-style:normal;color:var(--ac);display:block;font-size:.72em;margin-top:.1em}
.lead{color:var(--mu);font-size:clamp(16px,4.2vw,20px);max-width:27em;margin-top:16px}
.eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:13px;color:var(--mu);border:1px solid var(--line);border-radius:99px;padding:6px 14px;margin-bottom:20px}
.eyebrow i{width:7px;height:7px;border-radius:50%;background:var(--ac);display:block}
.cta{display:flex;flex-wrap:wrap;gap:11px;margin-top:26px}
.hero.center .cta{justify-content:center}
.b1,.b2{display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:99px;padding:15px 26px;font-weight:600;font-size:15.5px;transition:transform .18s ease}
.b1{background:var(--ac);color:#fff;box-shadow:0 8px 22px color-mix(in srgb,var(--ac) 30%,transparent)}
.b2{border:1px solid color-mix(in srgb,var(--ink) 22%,transparent)}
.b1:active,.b2:active{transform:scale(.975)}
.panel{position:relative;border-radius:var(--r);overflow:hidden;background:linear-gradient(150deg,color-mix(in srgb,var(--ac) 90%,#000),color-mix(in srgb,var(--ac) 40%,var(--dark)));min-height:210px;display:grid;place-items:center;margin-top:30px}
.panel .motif{position:absolute;inset:0;width:100%;height:100%}
.panel .word{position:relative;font-family:Alexandria;font-weight:800;color:color-mix(in srgb,var(--bg) 80%,transparent);font-size:clamp(28px,10vw,64px);letter-spacing:-.03em;text-align:center;padding:0 14px}
.panel img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}
.split{display:grid;gap:22px}
@media(min-width:820px){.split{grid-template-columns:1.05fr .95fr;align-items:center;gap:40px}.split .panel{margin-top:0;min-height:380px}}
.band{background:var(--band);color:#F6F1E5;position:relative;overflow:hidden;padding:64px 0 58px}
.band .motif{position:absolute;inset:0;width:100%;height:100%;opacity:.55}
.band .bandimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5}
.band:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,color-mix(in srgb,var(--band) 55%,transparent),color-mix(in srgb,var(--band) 88%,transparent))}
.band .wrap{position:relative;z-index:2}
.band h1{color:#F8F3E8}
.band .lead{color:#F6F1E5b8}
.band .b2{border-color:#F6F1E544;color:#F6F1E5}
section{padding:52px 0}
.sec-h{display:flex;align-items:baseline;justify-content:space-between;gap:14px;margin-bottom:22px}
.sec-h h2{font-size:clamp(24px,6.6vw,40px)}
.sec-h span{font-size:12.5px;color:var(--mu);white-space:nowrap}
ul{list-style:none}
.sv li{display:flex;align-items:center;gap:16px;padding:17px 0;border-top:1px solid var(--line)}
.sv li:last-child{border-bottom:1px solid var(--line)}
.sv .n{font-family:Alexandria;font-size:12.5px;color:var(--ac);min-width:30px;font-weight:700}
.sv b{font-family:Alexandria;font-weight:700;font-size:clamp(17px,4.4vw,22px)}
.grid{display:grid;gap:12px;grid-template-columns:1fr 1fr}
@media(min-width:760px){.grid{grid-template-columns:repeat(3,1fr)}}
.tile{background:var(--card);border:1px solid var(--line);border-radius:var(--r2);padding:20px 18px;display:block}
.tile b{font-family:Alexandria;font-weight:700;font-size:17px;display:block}
.tile i{display:block;width:26px;height:3px;background:var(--ac);border-radius:9px;margin-bottom:12px}
.ask{display:grid;gap:12px}
@media(min-width:760px){.ask{grid-template-columns:repeat(3,1fr)}}
.ask a{background:var(--card);border:1px solid var(--line);border-radius:var(--r2);padding:22px 18px;display:block}
.ask b{font-family:Alexandria;font-weight:700;font-size:18px;display:block}
.ask span{color:var(--mu);font-size:14px;display:block;margin-top:6px}
.chips{display:flex;flex-wrap:wrap;gap:9px}
.chip{border:1px solid var(--line);border-radius:99px;padding:10px 18px;font-size:15px;color:var(--ink);background:var(--card)}
.photos{display:grid;gap:10px;grid-template-columns:1fr 1fr}
.photos figure{border-radius:var(--r2);overflow:hidden;aspect-ratio:1;background:var(--card);position:relative}
.photos figure:first-child{grid-column:1/-1;aspect-ratio:4/3}
.photos img{width:100%;height:100%;object-fit:cover}
@media(min-width:760px){.photos{grid-template-columns:repeat(4,1fr)}.photos figure:first-child{grid-column:span 2;grid-row:span 2;aspect-ratio:auto}}
.about{font-size:clamp(17px,4.4vw,21px);max-width:34em;line-height:1.7}
.info{display:grid;gap:12px;grid-template-columns:1fr}
@media(min-width:760px){.info{grid-template-columns:1fr 1fr}}
.box{background:var(--card);border:1px solid var(--line);border-radius:var(--r2);padding:22px}
.box h3{font-size:13.5px;color:var(--mu);font-family:Plex,sans-serif;font-weight:600;margin-bottom:8px}
.box p{font-size:17px}
.box a{color:var(--ac);font-weight:600}
.ctaBand{background:var(--band);color:#F6F1E5;border-radius:var(--r);padding:40px 24px;text-align:center;margin-top:44px;position:relative;overflow:hidden}
.ctaBand .motif{position:absolute;inset:0;width:100%;height:100%;opacity:.45}
.ctaBand h2{font-size:clamp(24px,6.8vw,42px);position:relative}
.ctaBand p{color:#F6F1E5b0;margin-top:10px;position:relative}
.ctaBand .b1{margin-top:24px;position:relative}
footer{padding:30px 0 ${t.bar?'104px':'92px'};color:var(--mu);font-size:13px}
footer .wrap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
.dock{position:fixed;inset-block-end:0;inset-inline:0;z-index:40;display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(14px);border-top:1px solid var(--line)}
.dock a{display:flex;align-items:center;justify-content:center;gap:8px;padding:14px;border-radius:99px;font-weight:600;font-size:15px}
.dock .w{background:#1FAF54;color:#fff}
.dock .c{background:var(--card);border:1px solid var(--line)}
.fab{position:fixed;inset-block-end:16px;inset-inline-start:16px;z-index:40;width:58px;height:58px;display:grid;place-items:center;background:#1FAF54;color:#fff;border-radius:99px;box-shadow:0 10px 28px #0005}
.fab:after{content:"";position:absolute;inset:0;border-radius:99px;box-shadow:0 0 0 0 #1FAF5488;animation:ring 2.8s ease-out infinite}
@keyframes ring{70%{box-shadow:0 0 0 15px #1FAF5400}100%{box-shadow:0 0 0 0 #1FAF5400}}
.js [data-rv]{opacity:0;transform:translateY(15px);transition:opacity .65s cubic-bezier(.2,.7,.2,1),transform .65s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0) * 60ms)}
.js [data-rv].in{opacity:1;transform:none}
.up{animation:up .8s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0s)}
@keyframes up{from{opacity:0;transform:translateY(13px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.js [data-rv]{opacity:1;transform:none}}
`;
}

function build(l){
 const cat=CAT[l.activity]||CAT.service;
 const v=pick(l.name,l.city);
 if(l.hero!=null)v.hero=+l.hero; if(l.pal!=null)v.pal=+l.pal; if(l.motif!=null)v.motif=+l.motif; if(l.svc!=null)v.svc=+l.svc;
 const pool=PAL[l.activity]||PAL.service;
 const p=pool[v.pal%pool.length];
 const ph=String(l.phone||"").replace(/\D/g,"");
 const ph2=String(l.phone2||"").replace(/\D/g,"");
 const intl=x=>x?("20"+x.replace(/^0/,"")):"";
 const isMob=/^01[0125]\d{8}$/.test(ph);
 const waTxt=t=>"https://wa.me/"+intl(ph)+"?text="+encodeURIComponent(t);
 const wa=(ph&&isMob)?waTxt("السلام عليكم، أريد الاستفسار عن "+l.name):"";
 const wa2=(ph2&&/^01[0125]\d{8}$/.test(ph2))?"https://wa.me/"+intl(ph2)+"?text="+encodeURIComponent("السلام عليكم، أريد الاستفسار عن "+l.name):"";
 const tel=ph?"tel:+"+intl(ph):"";
 const map="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent((l.name+" "+(l.city||"")).trim());
 const mapQ=(l.name+" "+(l.address||l.city||"")).trim();
 const mapEmbed="https://maps.google.com/maps?q="+encodeURIComponent(mapQ)+"&hl=ar&z=15&output=embed";
 const given=Array.isArray(l.services)?l.services.filter(Boolean):[];
 const svc=given.length?given:null;
 const stock=(typeof window!=="undefined"&&window.STOCK&&window.STOCK[l.activity])||[];
 const photos=((Array.isArray(l.photos)&&l.photos.length)?l.photos:stock).concat(l.photo?[l.photo]:[]).filter(Boolean);
 const tag=cat.tag[v.svc%cat.tag.length];
 const ctaLbl=isMob?cat.cta:cat.cta.replace(" على واتساب","");
 const intro=cat.intro.replace("{city}",l.city||"مصر").replace("، اتصل بنا أو راسلنا على واتساب.",isMob?"، اتصل بنا أو راسلنا على واتساب.":(ph?"، اتصل بنا على الرقم الظاهر.":"."));
 const url=l.url||"";
 const title=l.name+(l.city?" — "+cat.label+" في "+l.city:" — "+cat.label);
 const desc=(l.name+": "+cat.label+(l.city?" في "+l.city:"")+"."+(ph?" اتصل: "+ph:"")).slice(0,158);
 const motifSvg=motif(["dots","grid","arcs","rings"][v.motif],p.ac,p.ink);
 const heroMedia=`<div class="panel">${photos[0]?`<img src="${esc(photos[0])}" alt="${esc(l.name)}" fetchpriority="high" decoding="async">`:motifSvg+`<span class="word">${esc(cat.label)}</span>`}</div>`;
 const ask=(Array.isArray(cat.ask)&&cat.ask.length)?cat.ask:[["الخدمات","اعرف الخدمات المتاحة"],["الأسعار","اسأل عن التكلفة"],["المواعيد","اعرف مواعيد العمل قبل ما تيجي"]];
 const svcBlock = svc
  ? (v.svc===1
     ? `<div class="grid">${svc.map((s,i)=>`<div class="tile" data-rv style="--i:${i%6}"><i></i><b>${esc(s)}</b></div>`).join("")}</div>`
     : v.svc===2
      ? `<div class="chips">${svc.map((s,i)=>`<span class="chip" data-rv style="--i:${i%6}">${esc(s)}</span>`).join("")}</div>`
      : `<ul class="sv">${svc.map((s,i)=>`<li data-rv style="--i:${i%6}"><span class="n">${ar(String(i+1).padStart(2,"0"))}</span><b>${esc(s)}</b></li>`).join("")}</ul>`)
  : `<div class="ask">${ask.map((a,i)=>`<a data-rv style="--i:${i}" href="${!ph?"#contact":(isMob?waTxt("السلام عليكم، عايز أعرف "+a[0]+" بتاع "+l.name):tel)}"><b>${a[0]}</b><span>${a[1]}</span></a>`).join("")}</div>`;
 const heroInner=`<span class="eyebrow up"><i></i>${esc(cat.label)}${l.city?" · "+esc(l.city):""}</span>
 <h1 class="up" style="--d:.06s"><bdi>${esc(l.name)}</bdi><em>${esc(tag)}</em></h1>
 <p class="lead up" style="--d:.14s">${esc(intro)}</p>
 <div class="cta up" style="--d:.22s">${ph?(isMob?`<a class="b1" href="${wa}">${WA}${esc(cat.cta)}</a><a class="b2" href="${tel}" dir="ltr">${esc(ph)}</a>`:`<a class="b1" href="${tel}" dir="ltr">${PH}${esc(ph)}</a>`):`<a class="b1" href="#contact">${esc(ctaLbl)}</a>`}</div>`;
 const hero = v.hero===0
  ? `<div class="hero center"><div class="wrap">${heroInner}${heroMedia}</div></div>`
  : v.hero===1
   ? `<div class="hero"><div class="wrap split"><div>${heroInner}</div>${heroMedia}</div></div>`
   : `<div class="band">${photos[0]?`<img class="bandimg" src="${esc(photos[0])}" alt="${esc(l.name)}" fetchpriority="high" decoding="async">`:motifSvg}<div class="wrap">${heroInner}</div></div>`;
 const ld={"@context":"https://schema.org","@type":cat.schema,name:l.name,description:intro};
 if(ph)ld.telephone="+"+intl(ph);
 ld.address={"@type":"PostalAddress",streetAddress:l.address||"",addressLocality:l.city||"",addressCountry:"EG"};
 if(url)ld.url=url; if(photos[0])ld.image=photos[0]; if(l.hours)ld.openingHours=l.hours;
 const dock=isMob?`<div class="dock"><a class="w" href="${wa}">${WA}واتساب</a><a class="c" href="${tel}" dir="ltr">${PH}${esc(ph)}</a></div>`:`<div class="dock" style="grid-template-columns:1fr"><a href="${tel}" dir="ltr" style="background:var(--ac);color:#0C0C0C;font-weight:700">${PH}${esc(ph)}</a></div>`;
 const fab=`<a class="fab" href="${wa}" aria-label="واتساب">${WA}</a>`;
 return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="${p.bg}">
${url?`<link rel="canonical" href="${esc(url)}">`:""}
<meta property="og:type" content="website"><meta property="og:locale" content="ar_EG">
<meta property="og:site_name" content="${esc(l.name)}"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">${url?`<meta property="og:url" content="${esc(url)}">`:""}
${photos[0]?`<meta property="og:image" content="${esc(photos[0])}">`:""}
${photos[0]?`<link rel="preload" as="image" href="${esc(photos[0])}" fetchpriority="high">`:""}
<meta name="twitter:card" content="summary_large_image">
<script>document.documentElement.className+=' js'</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link rel="preload" as="font" type="font/woff2" href="fonts/alexandria-800-arabic.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="fonts/ibmplexsansa-400-arabic.woff2" crossorigin>
<style>${css(v,p)}</style></head><body${(ph&&((v.bar||!svc)||!isMob))?' class="hasdock"':''}>
<header class="top"><div class="wrap"><div class="brand"><bdi>${esc(l.name)}</bdi></div>${ph?`<a class="call" href="${tel}" dir="ltr">${esc(ph)}</a>`:""}</div></header>
${hero}
<section id="services"><div class="wrap"><div class="sec-h" data-rv><h2>${svc?"الخدمات":"اسألنا عن"}</h2><span>${svc?cnt(svc.length,cat.unit):(isMob?"واتساب أو تليفون":(ph?"اتصل بنا":"تواصل معنا"))}</span></div>${svcBlock}</div></section>
${photos.length?`<section style="padding-top:6px"><div class="wrap"><div class="sec-h" data-rv><h2>من عندنا</h2><span>${cnt(photos.length,["صورة واحدة","صورتان","صور","صورة"])}</span></div></div><div class="photos">${photos.map((s,i)=>`<figure data-rv style="--i:${i%4}"><img src="${esc(s)}" alt="${esc(l.name)} ${ar(String(i+1))}" ${i?'loading="lazy"':''} decoding="async"></figure>`).join("")}</div></section>`:""}
<section id="contact"><div class="wrap"><div class="sec-h" data-rv><h2>تواصل معنا</h2><span>نرد بسرعة</span></div>
<div class="info">
 ${(ph||ph2)?`<div class="box" data-rv><h3>${isMob?"الهاتف وواتساب":"الهاتف"}</h3>${ph?`<p dir="ltr" style="text-align:right"><a href="${tel}">${esc(ph)}</a></p>${isMob?`<p style="margin-top:6px"><a href="${wa}">راسلنا على واتساب</a></p>`:""}`:""}${ph2?`<p dir="ltr" style="text-align:right;margin-top:4px"><a href="${wa2}">${esc(ph2)}</a></p>`:""}</div>`:""}
 <div class="box" data-rv style="--i:1"><h3>الموقع</h3><p>${esc(l.address||l.city||"مصر")}</p><div style="margin-top:10px;border-radius:14px;overflow:hidden;border:1px solid rgba(0,0,0,.10)"><iframe src="${mapEmbed}" title="${esc(l.name)} على الخريطة" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:240px;border:0;display:block;background:#eee"></iframe></div><p style="margin-top:8px;font-size:13px"><a href="${map}" target="_blank" rel="noopener">الاتجاهات على خرائط جوجل</a></p></div>
 ${l.hours?`<div class="box" data-rv><h3>مواعيد العمل</h3><p>${esc(l.hours)}</p></div>`:""}
</div>
<div class="ctaBand" data-rv>${motifSvg}<h2>${esc(tag)}</h2><p>${isMob?"اتصل أو راسلنا على واتساب":(ph?"اتصل بنا":"تواصل معنا")}</p>${ph?`<a class="b1" href="${isMob?wa:tel}" ${isMob?"":"dir=\"ltr\""}>${isMob?WA:PH}${isMob?"ابدأ المحادثة":esc(ph)}</a>`:""}</div>
</div></section>
<footer><div class="wrap"><span><bdi>${esc(l.name)}</bdi>${l.city?" · "+esc(l.city):""}</span><span>تصميم Leadwise</span></div></footer>
${ph?((v.bar||!svc)?dock:(isMob?fab:dock)):""}
<script>(function(){var e=document.querySelectorAll("[data-rv]");if(!("IntersectionObserver"in window)){e.forEach(function(x){x.classList.add("in")});return}var o=new IntersectionObserver(function(a){a.forEach(function(b){if(b.isIntersecting){b.target.classList.add("in");o.unobserve(b.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.12});e.forEach(function(x){o.observe(x)})})()</script>
</body></html>`;
};
window.siteHTML=build;
window.siteFiles=function(l){
 const base=(l.url||"").replace(/\/$/,"");
 const sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>'+base+'/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n';
 const rb='User-agent: *\nAllow: /\n\nSitemap: '+base+'/sitemap.xml\n';
 return {sitemap:sm,robots:rb,domain:base};
};
})();
