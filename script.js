// داده‌های ثابت: حوزه‌ها، علایق و سطح‌ها
const domains=[
 {id:"web",name:"برنامه‌نویسی وب",en:"Web Development",icon:"</>",color:"#7054d8",bg:"#eee8ff",category:"programming",categoryName:"برنامه‌نویسی",duration:"۴ تا ۶ ماه",description:"طراحی و توسعه وب‌سایت‌ها و وب‌اپلیکیشن‌های تعاملی با فناوری‌های مدرن.",skills:["HTML & CSS","JavaScript","React","Git"],interests:["ساخت وب‌سایت","حل مسئله","طراحی دیجیتال"],steps:[
  ["مبانی وب","شناخت ساختار صفحات و طراحی رابط با HTML و CSS.","HTML & CSS"],
  ["جاوا اسکریپت","متغیرها، توابع، رویدادها و تعامل با صفحه.","JavaScript"],
  ["توسعه فرانت‌اند","ساخت رابط‌های پویا و مدیریت داده‌ها با React.","React"],
  ["کنترل نسخه","مدیریت تغییرات پروژه و همکاری با Git.","Git"],
  ["پروژه نهایی","ساخت و انتشار یک وب‌سایت واکنش‌گرا.",null]
 ]},
 {id:"ai",name:"هوش مصنوعی",en:"Artificial Intelligence",icon:"✦",color:"#168b83",bg:"#e1f7f3",category:"data",categoryName:"داده و هوش مصنوعی",duration:"۶ تا ۹ ماه",description:"ساخت سیستم‌های هوشمند، مدل‌های یادگیری ماشین و حل مسائل با داده.",skills:["Python","Math","Machine Learning","Deep Learning"],interests:["هوش مصنوعی","تحلیل داده","حل مسئله"],steps:[
  ["پایتون","یادگیری مبانی برنامه‌نویسی و کار با داده‌ها.","Python"],
  ["ریاضیات کاربردی","جبر خطی، احتمال و آمار مقدماتی.","Math"],
  ["یادگیری ماشین","مدل‌های طبقه‌بندی، رگرسیون و ارزیابی.","Machine Learning"],
  ["یادگیری عمیق","آشنایی با شبکه‌های عصبی و چارچوب‌های مرتبط.","Deep Learning"],
  ["پروژه نهایی","ساخت و ارزیابی یک مدل روی مجموعه‌داده آموزشی.",null]
 ]},
 {id:"game",name:"بازی‌سازی",en:"Game Development",icon:"✚",color:"#d88734",bg:"#fff1df",category:"programming",categoryName:"برنامه‌نویسی",duration:"۴ تا ۸ ماه",description:"خلق دنیاهای تعاملی و طراحی بازی با کدنویسی، داستان و خلاقیت.",skills:["C#","Unity","Game Design","Git"],interests:["بازی و سرگرمی","حل مسئله","طراحی دیجیتال"],steps:[
  ["مبانی برنامه‌نویسی","شناخت متغیرها، منطق و شی‌گرایی با C#.","C#"],
  ["موتور بازی‌سازی","کار با صحنه‌ها، اشیا و اسکریپت‌ها در Unity.","Unity"],
  ["طراحی بازی","ساخت مکانیک، قواعد و تجربه بازیکن.","Game Design"],
  ["مدیریت پروژه","کنترل نسخه دارایی‌ها و کدها با Git.","Git"],
  ["پروژه نهایی","ساخت یک بازی دوبعدی کوچک و قابل اجرا.",null]
 ]},
 {id:"data",name:"علم داده",en:"Data Science",icon:"▥",color:"#467ddb",bg:"#e8f1ff",category:"data",categoryName:"داده و هوش مصنوعی",duration:"۵ تا ۸ ماه",description:"تحلیل اطلاعات، کشف الگوها و تصمیم‌گیری بر اساس داده‌های واقعی.",skills:["Python","SQL","Math","Data Analysis"],interests:["تحلیل داده","ریاضیات","حل مسئله"],steps:[
  ["پایتون مقدماتی","نوشتن برنامه و کار با انواع داده‌ها.","Python"],
  ["پایگاه داده","جست‌وجو، ترکیب و استخراج اطلاعات با SQL.","SQL"],
  ["آمار و احتمال","توصیف داده‌ها و استنباط آماری.","Math"],
  ["تحلیل و مصورسازی","پاک‌سازی، تحلیل و ترسیم نمودارها.","Data Analysis"],
  ["پروژه نهایی","تحلیل یک مجموعه‌داده و ارائه گزارش.",null]
 ]},
 {id:"mobile",name:"برنامه‌نویسی موبایل",en:"Mobile Development",icon:"▯",color:"#d4578a",bg:"#fce9f0",category:"programming",categoryName:"برنامه‌نویسی",duration:"۴ تا ۶ ماه",description:"ساخت اپلیکیشن‌های کاربردی برای موبایل با رابط کاربری روان و زیبا.",skills:["Dart","Flutter","UI Design","API"],interests:["ساخت اپلیکیشن","طراحی دیجیتال","حل مسئله"],steps:[
  ["زبان دارت","مفاهیم اصلی برنامه‌نویسی با Dart.","Dart"],
  ["فلاتر","ساخت صفحات و مدیریت وضعیت با Flutter.","Flutter"],
  ["طراحی رابط","پیاده‌سازی رابط سازگار با اندازه‌های مختلف.","UI Design"],
  ["ارتباط با سرور","مدیریت درخواست‌ها و داده‌ها با API.","API"],
  ["پروژه نهایی","ساخت یک اپلیکیشن چندصفحه‌ای.",null]
 ]},
 {id:"design",name:"طراحی رابط کاربری",en:"UI/UX Design",icon:"◈",color:"#8756c6",bg:"#f2e7fb",category:"design",categoryName:"طراحی",duration:"۳ تا ۵ ماه",description:"طراحی تجربه‌های دیجیتال ساده، زیبا و کاربردی برای کاربران.",skills:["Figma","UI Design","UX Research","Prototyping"],interests:["طراحی دیجیتال","ساخت وب‌سایت","ساخت اپلیکیشن"],steps:[
  ["اصول طراحی","رنگ‌شناسی، تایپوگرافی و چیدمان بصری.","UI Design"],
  ["ابزار فیگما","ساخت کامپوننت‌ها و صفحات طراحی.","Figma"],
  ["تحقیق کاربر","شناخت نیازها و طراحی سفر کاربر.","UX Research"],
  ["نمونه اولیه","ساخت پروتوتایپ و آزمون کاربردپذیری.","Prototyping"],
  ["پروژه نهایی","طراحی یک محصول کامل و ساخت نمونه کار.",null]
 ]}
];
const interests=["ساخت وب‌سایت","هوش مصنوعی","بازی و سرگرمی","تحلیل داده","ساخت اپلیکیشن","طراحی دیجیتال","ریاضیات","حل مسئله"];
const allSkills=[...new Set(domains.flatMap(d=>d.skills))];
const levels={beginner:"تازه‌کار",intermediate:"متوسط",advanced:"پیشرفته"};

function read(key,fallback){
 try{const v=JSON.parse(localStorage.getItem(key));return v??fallback}catch{return fallback}
}
function persist(){
 try{
  localStorage.setItem("masirino-profile",JSON.stringify(profile));
  localStorage.setItem("masirino-saved",JSON.stringify(saved));
  localStorage.setItem("masirino-progress",JSON.stringify(progress));
 }catch{}
}
const getDomain=id=>domains.find(d=>d.id===id);
// داده خراب یا دستکاری‌شده در مرورگر نباید سایت را از کار بیندازد
const strings=v=>Array.isArray(v)?v.filter(x=>typeof x==="string"):[];
function cleanProfile(p){
 return {name:typeof p?.name==="string"?p.name:"",interests:strings(p?.interests),skills:strings(p?.skills),level:Object.hasOwn(levels,p?.level)?p.level:"beginner"};
}
function cleanProgress(p){
 const out={};
 domains.forEach(d=>{
  if(Array.isArray(p?.[d.id]))out[d.id]=[...new Set(p[d.id])].filter(i=>Number.isInteger(i)&&i>=0&&i<d.steps.length);
 });
 return out;
}
let profile=cleanProfile(read("masirino-profile",null));
let saved=[...new Set(strings(read("masirino-saved",[])))].filter(getDomain);
let progress=cleanProgress(read("masirino-progress",null));
let view="home",category="all",query="",sortMode="default",activeDetail=null;
const content=document.getElementById("content");
const profileDialog=document.getElementById("profile-dialog");
const detailDialog=document.getElementById("detail-dialog");
const fa=n=>Number(n).toLocaleString("fa-IR");
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const hasProfile=()=>Boolean(profile.name.trim()&&(profile.interests.length||profile.skills.length));
function match(d){
 const i=d.interests.filter(x=>profile.interests.includes(x)).length;
 const s=d.skills.filter(x=>profile.skills.includes(x)).length;
 return {value:i*3+s*2,interests:i,skills:s};
}
function matchLabel(d){
 const m=match(d);
 if(m.value>=7)return "تناسب زیاد با پروفایل شما";
 if(m.value>=3)return "تناسب متوسط با پروفایل شما";
 if(m.value>0)return "مهارت مشترک با شما";
 return "";
}
function icon(d){return `<div class="domain-icon" style="background:${d.bg};color:${d.color}">${esc(d.icon)}</div>`}
function card(d,showMatch=true){
 const isSaved=saved.includes(d.id),label=hasProfile()&&showMatch?matchLabel(d):"";
 return `<article class="domain-card">
  <div class="card-top">${icon(d)}
  <button class="bookmark ${isSaved?"saved":""}" data-action="save" data-id="${d.id}" aria-label="${isSaved?"حذف از مسیرها":"ذخیره مسیر"}" title="${isSaved?"حذف از مسیرها":"ذخیره مسیر"}">${isSaved?"★":"☆"}</button></div>
  <h3 class="card-title">${d.name}</h3>
  <span class="english">${d.en}</span>
  <p class="card-description">${d.description}</p>
  ${label?`<span class="match">✦ ${label}</span>`:""}
  <div class="skills">${d.skills.slice(0,3).map(s=>`<span class="skill">${esc(s)}</span>`).join("")}</div>
  <div class="card-footer"><span class="duration">◷ ${d.duration}</span><button class="detail-btn" data-action="detail" data-id="${d.id}">مشاهده مسیر ←</button></div>
 </article>`;
}
function stats(){
 const completed=Object.values(progress).reduce((sum,list)=>sum+(Array.isArray(list)?list.length:0),0);
 return `<div class="stats">
  <div class="stat"><div class="stat-icon" style="background:#eee9ff;color:#7256db">◈</div><div><strong>${fa(domains.length)}</strong><small>حوزه قابل یادگیری</small></div></div>
  <div class="stat"><div class="stat-icon" style="background:#e1f7ef;color:#339b71">☆</div><div><strong>${fa(saved.length)}</strong><small>مسیر ذخیره‌شده</small></div></div>
  <div class="stat"><div class="stat-icon" style="background:#fff1dc;color:#d29137">✓</div><div><strong>${fa(completed)}</strong><small>مرحله تکمیل‌شده</small></div></div>
 </div>`;
}
function empty(title,message,action,label,ico="✧"){
 return `<div class="empty"><div class="empty-icon">${ico}</div><h3>${title}</h3><p>${message}</p>${action?`<button class="secondary" data-action="${action}">${label}</button>`:""}</div>`;
}
function home(){
 return `<section class="hero">
  <div class="hero-text">
   <div class="kicker">✦ سامانه هوشمند کشف مهارت</div>
   <h1>${profile.name?`سلام ${esc(profile.name)}! 👋`:"علاقه‌ات را کشف کن،"}<br><span>${profile.name?"آماده قدم بعدی هستی؟":"آینده‌ات را بساز."}</span></h1>
   <p>با شناخت علایق و توانایی‌هایت، مسیر یادگیری مناسب خودت را پیدا کن و قدم‌به‌قدم به هدفت نزدیک‌تر شو.</p>
   <button class="hero-button" data-action="${hasProfile()?"recommend":"profile"}">${hasProfile()?"مشاهده پیشنهادهای من":"کشف مسیر من"} <span>←</span></button>
  </div>
  <div class="hero-art" aria-hidden="true"><div class="orbit"></div><div class="route-line"></div><div class="art-node art-one">⌁</div><div class="art-node art-two">✦</div><div class="art-node art-three">✓</div><span class="sparkle">✧</span><span class="sparkle second">✦</span></div>
 </section>
 ${stats()}
 <section>
  <div class="section-head"><div><h2>حوزه‌های یادگیری</h2><p>مسیر موردعلاقه‌ات را از بین حوزه‌های مختلف انتخاب کن.</p></div></div>
  <div class="controls">
   <label class="search"><span>⌕</span><input id="search" type="search" placeholder="جست‌وجوی حوزه یا مهارت..." value="${esc(query)}" aria-label="جست‌وجوی حوزه"></label>
   <select id="sort" aria-label="مرتب‌سازی"><option value="default">مرتب‌سازی</option><option value="match" ${sortMode==="match"?"selected":""}>بیشترین تناسب</option><option value="name" ${sortMode==="name"?"selected":""}>نام حوزه</option></select>
  </div>
  <div class="filters">
   ${[["all","همه حوزه‌ها"],["programming","برنامه‌نویسی"],["data","داده و هوش مصنوعی"],["design","طراحی"]].map(([key,title])=>`<button class="filter ${category===key?"active":""}" data-action="filter" data-id="${key}">${title}</button>`).join("")}
  </div>
  <div class="cards" id="domain-grid"></div>
 </section>`;
}
function updateGrid(){
 const grid=document.getElementById("domain-grid");if(!grid)return;
 const q=query.trim().toLowerCase().replace(/ي/g,"ی").replace(/ك/g,"ک");
 let items=domains.filter(d=>(category==="all"||d.category===category)&&[d.name,d.en,d.description,d.categoryName,...d.skills,...d.interests].join(" ").toLowerCase().includes(q));
 if(sortMode==="match")items.sort((a,b)=>match(b).value-match(a).value);
 if(sortMode==="name")items.sort((a,b)=>a.name.localeCompare(b.name,"fa"));
 grid.innerHTML=items.length?items.map(d=>card(d)).join(""):empty("حوزه‌ای پیدا نشد","عبارت دیگری جست‌وجو کن یا فیلترها را تغییر بده.",null,null,"⌕");
}
function recommendations(){
 if(!hasProfile())return `<div class="page-heading"><h1>پیشنهادهای من</h1><p>مسیرهایی متناسب با علاقه‌ها و مهارت‌های تو.</p></div>${empty("بیا بیشتر با هم آشنا بشیم!","پروفایلت را تکمیل کن تا حوزه‌های مناسب تو پیشنهاد شوند.","profile","تکمیل پروفایل","✦")}`;
 const items=domains.map(d=>({d,m:match(d)})).filter(x=>x.m.value>0).sort((a,b)=>b.m.value-a.m.value);
 return `<div class="page-heading"><h1>پیشنهادهای مخصوص ${esc(profile.name)}</h1><p>این حوزه‌ها براساس علاقه‌ها و مهارت‌های فعلی تو مرتب شده‌اند.</p></div>
  <div class="tip">✦ پیشنهادها با مقایسه علایق و مهارت‌های ثبت‌شده با نیازهای هر حوزه محاسبه می‌شوند؛ با تغییر پروفایل، نتایج نیز تغییر می‌کنند.</div>
  <div class="section-head"><h2>مسیرهای پیشنهادی</h2><button class="secondary" data-action="profile">ویرایش علایق</button></div>
  <div class="cards">${items.length?items.map(x=>card(x.d)).join(""):empty("پیشنهاد متناسبی یافت نشد","علایق یا مهارت‌های بیشتری انتخاب کن.","profile","ویرایش پروفایل")}</div>`;
}
function savedView(){
 const items=saved.map(getDomain).filter(Boolean);
 return `<div class="page-heading"><h1>مسیرهای یادگیری من</h1><p>مسیرهای ذخیره‌شده‌ات را دنبال کن و پیشرفت خودت را ببین.</p></div>
  ${stats()}
  <div class="saved-list">${items.length?items.map(d=>{
   let count=(progress[d.id]||[]).length,percent=Math.round(count/d.steps.length*100);
   return `<article class="saved-card">${icon(d)}<div class="saved-info"><h3>${d.name}</h3><div class="progress-row"><div class="progress-bar"><div class="progress-fill" style="width:${percent}%"></div></div><span class="progress-text">${fa(percent)}٪</span></div><div class="progress-text" style="margin-top:7px">${fa(count)} از ${fa(d.steps.length)} مرحله</div></div><button class="secondary" data-action="detail" data-id="${d.id}">ادامه مسیر</button><button class="bookmark saved" data-action="save" data-id="${d.id}" title="حذف مسیر" aria-label="حذف مسیر">★</button></article>`;
  }).join(""):empty("هنوز مسیری ذخیره نکرده‌ای","از بخش کشف حوزه‌ها یک مسیر را انتخاب و ذخیره کن.","home","کشف حوزه‌ها","☆")}</div>`;
}
function profileView(){
 return `<div class="page-heading"><h1>پنل شخصی</h1><p>اطلاعات، علایق و مهارت‌های خودت را مدیریت کن.</p></div>
 <div class="profile-card">
  <div class="profile-header"><div class="profile-head-info"><div class="avatar">${profile.name?esc(profile.name[0]):"♙"}</div><div><h2>${esc(profile.name||"کاربر مهمان")}</h2><p>سطح تجربه: ${levels[profile.level]||"تازه‌کار"}</p></div></div><button class="secondary" data-action="profile">ویرایش</button></div>
  <div class="profile-items"><div><h3>علایق من</h3><div class="profile-tags">${profile.interests.length?profile.interests.map(x=>`<span class="profile-tag">${esc(x)}</span>`).join(""):"<span style='color:var(--muted)'>هنوز ثبت نشده</span>"}</div></div><div><h3>مهارت‌های من</h3><div class="profile-tags">${profile.skills.length?profile.skills.map(x=>`<span class="profile-tag">${esc(x)}</span>`).join(""):"<span style='color:var(--muted)'>مهارتی ثبت نشده</span>"}</div></div></div>
 </div>
 ${stats()}
 <div class="section-head"><h2>حوزه‌های انتخاب‌شده</h2><button class="detail-btn" data-action="saved">همه مسیرها ←</button></div>
 <div class="cards">${saved.length?saved.map(getDomain).filter(Boolean).map(d=>card(d)).join(""):empty("هنوز حوزه‌ای انتخاب نکرده‌ای","به حوزه‌های یادگیری برو و مسیر دلخواهت را ذخیره کن.","home","انتخاب حوزه","☆")}</div>
 <div class="form-note">اطلاعات و پیشرفت در همین مرورگر ذخیره می‌شوند. این نسخه از الگوریتم پیشنهاددهی مبتنی بر قوانین استفاده می‌کند و به سرور نیاز ندارد.</div>`;
}
function render(){
 content.classList.toggle("no-entrance",content.dataset.view===view);
 content.dataset.view=view;
 document.getElementById("user-name").textContent=profile.name||"مهمان";
 document.getElementById("avatar").textContent=profile.name?profile.name[0]:"♙";
 document.getElementById("user-status").textContent=hasProfile()?"پروفایل من":"تکمیل پروفایل";
 const titles={home:"کشف حوزه‌ها",recommend:"پیشنهادهای من",saved:"مسیرهای من",profile:"پنل شخصی"};
 document.getElementById("breadcrumb").textContent=titles[view];
 document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 content.innerHTML=view==="home"?home():view==="recommend"?recommendations():view==="saved"?savedView():profileView();
 if(view==="home")updateGrid();
}
let navigationToken=0;
let pageTransition=null;
let targetView=view;
function navigate(v){
 if(!["home","recommend","saved","profile"].includes(v) || v===targetView)return;
 targetView=v;
 const token=++navigationToken;
 const reduceMotion=false; // انیمیشن‌ها روی همه دستگاه‌ها یکسان اجرا می‌شوند
 // Cancel any in-flight transition before starting another one.
 if(pageTransition){pageTransition.cancel();pageTransition=null;}
 content.getAnimations().forEach(animation=>animation.cancel());
 const switchPage=()=>{
  if(token!==navigationToken)return;
  view=v;
  render();
  window.scrollTo({top:0,behavior:"auto"});
  if(reduceMotion || !content.animate)return;
  pageTransition=content.animate(
   [{opacity:0,transform:"translate3d(0,10px,0)"},{opacity:1,transform:"translate3d(0,0,0)"}],
   {duration:300,easing:"cubic-bezier(.2,.7,.25,1)",fill:"both"}
  );
  pageTransition.onfinish=()=>{if(token===navigationToken){pageTransition=null;content.style.removeProperty("opacity");content.style.removeProperty("transform");}};
 };
 if(reduceMotion || !content.animate){switchPage();return;}
 pageTransition=content.animate(
  [{opacity:1,transform:"translate3d(0,0,0)"},{opacity:0,transform:"translate3d(0,-7px,0)"}],
  {duration:130,easing:"ease-in",fill:"forwards"}
 );
 pageTransition.onfinish=()=>{
  if(token!==navigationToken)return;
  pageTransition=null;
  switchPage();
 };
}
function closeDialog(d){
 if(!d.open||d.classList.contains("closing"))return;
 d.classList.add("closing");
 d.closeTimer=setTimeout(()=>{d.classList.remove("closing");d.close()},180);
}
function cancelClose(d){clearTimeout(d.closeTimer);d.classList.remove("closing")}
function openProfile(){
 cancelClose(profileDialog);
 if(detailDialog.open)detailDialog.close();
 profileDialog.innerHTML=`<form class="dialog-content" id="profile-form">
 <div class="dialog-header"><div><h2>مسیر مناسب تو کدام است؟</h2><p>اطلاعاتت را وارد کن تا پیشنهادهای شخصی‌سازی‌شده دریافت کنی.</p></div><button type="button" class="close" data-action="close-profile" aria-label="بستن">×</button></div>
 <label class="form-label" for="name">نام شما</label><input class="field" id="name" name="name" placeholder="مثلاً آرتین" required maxlength="45" value="${esc(profile.name)}">
 <label class="form-label" for="level">سطح تجربه</label><select class="field" name="level" id="level">${Object.entries(levels).map(([v,t])=>`<option value="${v}" ${profile.level===v?"selected":""}>${t}</option>`).join("")}</select>
 <span class="form-label">به چه موضوعاتی علاقه داری؟</span><div class="choice-grid">${interests.map(x=>`<label class="choice"><input type="checkbox" name="interests" value="${esc(x)}" ${profile.interests.includes(x)?"checked":""}>${esc(x)}</label>`).join("")}</div>
 <span class="form-label">چه مهارت‌هایی را بلدی؟ <small style="font-weight:normal;color:var(--muted)">(اختیاری)</small></span><div class="choice-grid">${allSkills.map(x=>`<label class="choice"><input type="checkbox" name="skills" value="${esc(x)}" ${profile.skills.includes(x)?"checked":""}>${esc(x)}</label>`).join("")}</div>
 <p class="form-note">اطلاعات تنها در فضای ذخیره‌سازی مرورگر نگهداری می‌شوند.</p>
 <div class="form-actions"><button type="submit" class="primary">دریافت پیشنهادهای من ←</button><button type="button" class="secondary" data-action="close-profile">انصراف</button></div>
 </form>`;
 profileDialog.showModal();
}
function detail(id){
 const d=getDomain(id);if(!d)return;
 activeDetail=id;
 cancelClose(detailDialog);
 const oldBar=detailDialog.open&&detailDialog.dataset.id===id?detailDialog.querySelector(".progress-fill")?.style.width:null;
 detailDialog.dataset.id=id;
 const done=progress[id]||[];
 const count=done.length;
 const matched=d.skills.filter(s=>profile.skills.includes(s));
 const remaining=d.skills.filter(s=>!profile.skills.includes(s));
 let approach=profile.level==="advanced"?"مراحل پایه را سریع مرور کن و روی پروژه پیشرفته تمرکز کن.":profile.level==="intermediate"?"مهارت‌های آشنا را مرور کن و زمان بیشتری به تمرین‌های پروژه‌ای اختصاص بده.":"از مبانی شروع کن و بعد از هر مرحله یک تمرین کوچک انجام بده.";
 detailDialog.innerHTML=`<div class="dialog-content">
  <div class="dialog-header"><div class="detail-overview">${icon(d)}<div><h2>${d.name}</h2><p>${d.en}</p></div></div><button class="close" data-action="close-detail" aria-label="بستن">×</button></div>
  <p class="detail-desc">${d.description}</p>
  <div class="skills" style="justify-content:flex-start;direction:rtl">${d.skills.map(s=>`<span class="skill" dir="ltr">${esc(s)}</span>`).join("")}</div>
  ${hasProfile()?`<div class="tip"><strong>مسیر شخصی‌سازی‌شده برای ${esc(profile.name)}</strong><div>${approach}</div>${matched.length?`<div>مهارت‌های آشنا: <span dir="ltr">${matched.join("، ")}</span></div>`:""}${remaining.length?`<div>تمرکز یادگیری: <span dir="ltr">${remaining.join("، ")}</span></div>`:""}</div>`:""}
  <div class="section-head" style="margin-top:25px"><h2 style="font-size:17px">نقشه راه یادگیری</h2><span class="duration">◷ حدود ${d.duration}</span></div>
  <div class="progress-row"><div class="progress-bar"><div class="progress-fill" style="width:${count/d.steps.length*100}%"></div></div><span class="progress-text">${fa(count)} از ${fa(d.steps.length)} مرحله</span></div>
  <div class="route-steps">${d.steps.map((s,i)=>{
   const completed=done.includes(i),known=s[2]&&profile.skills.includes(s[2]);
   const task=known?"مرور کوتاه · "+s[1]:s[1];
   const project= i===d.steps.length-1&&hasProfile()&&profile.level==="advanced"?" در پروژه، یک ویژگی پیشرفته نیز پیاده‌سازی کن.":"";
   return `<div class="step ${completed?"completed":""}"><div class="step-num">${completed?"✓":fa(i+1)}</div><div class="step-content"><h4>${s[0]} ${known?'<span style="font-size:10px;color:#27865b"> · مهارت آشنا</span>':""}</h4><p>${task}${project}</p></div><button class="step-check" data-action="step" data-id="${id}" data-step="${i}" role="checkbox" aria-checked="${completed}" aria-label="${esc(s[0])}">${completed?"✓":""}</button></div>`;
  }).join("")}</div>
  <div class="form-actions"><button class="primary" data-action="save" data-id="${id}">${saved.includes(id)?"★ حذف از مسیرهای من":"☆ ذخیره این مسیر"}</button><button class="secondary" data-action="close-detail">بستن</button></div>
 </div>`;
 if(!detailDialog.open)detailDialog.showModal();
 const bar=detailDialog.querySelector(".progress-fill");
 if(oldBar){const width=bar.style.width;bar.style.width=oldBar;bar.offsetWidth;bar.style.width=width}
}
let toastTimer;
function notify(msg){
 const el=document.getElementById("toast");
 el.removeAttribute("popover");
 if((detailDialog.open||profileDialog.open)&&el.showPopover){el.setAttribute("popover","manual");el.showPopover()}
 el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function toggleSave(id){
 if(!getDomain(id))return;
 const adding=!saved.includes(id);
 saved=adding?[...saved,id]:saved.filter(x=>x!==id);
 persist();render();
 if(detailDialog.open&&!detailDialog.classList.contains("closing"))detail(id);
 notify(adding?"مسیر به پنل شخصی اضافه شد.":"مسیر از فهرست شخصی حذف شد.");
}
document.addEventListener("pointerdown",e=>{
 const button=e.target.closest("button");
 if(!button || button.disabled)return;
 const rect=button.getBoundingClientRect();
 const diameter=Math.max(rect.width,rect.height)*1.15;
 const ripple=document.createElement("span");
 ripple.className="ripple-effect";
 ripple.style.width=diameter+"px";
 ripple.style.height=diameter+"px";
 ripple.style.left=(e.clientX-rect.left-diameter/2)+"px";
 ripple.style.top=(e.clientY-rect.top-diameter/2)+"px";
 button.appendChild(ripple);
 ripple.addEventListener("animationend",()=>ripple.remove(),{once:true});
});

document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.view){navigate(b.dataset.view);return}
 const a=b.dataset.action,id=b.dataset.id;
 if(a==="home"||a==="recommend"||a==="saved")navigate(a);
 if(a==="profile")openProfile();
 if(a==="close-profile")closeDialog(profileDialog);
 if(a==="close-detail"){closeDialog(detailDialog);activeDetail=null}
 if(a==="detail")detail(id);
 if(a==="save")toggleSave(id);
 if(a==="filter"){
  category=id;
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.id===category));
  updateGrid();
 }
 if(a==="step"){
  const i=Number(b.dataset.step),arr=progress[id]||[];
  progress[id]=arr.includes(i)?arr.filter(x=>x!==i):[...arr,i];
  if(!saved.includes(id))saved.push(id);
  persist();render();detail(id);
  detailDialog.querySelector(`[data-step="${i}"]`)?.focus({preventScroll:true});
  if(progress[id].length===getDomain(id).steps.length)notify("آفرین! تمام مراحل این مسیر را تکمیل کردی 🎉");
 }
});
document.addEventListener("input",e=>{
 if(e.target.id==="search"){query=e.target.value;updateGrid()}
});
document.addEventListener("change",e=>{
 if(e.target.id==="sort"){sortMode=e.target.value;updateGrid()}
});
document.addEventListener("submit",e=>{
 if(e.target.id!=="profile-form")return;
 e.preventDefault();
 const form=new FormData(e.target);
 if(!String(form.get("name")).trim()){notify("لطفاً نام خود را وارد کن.");return}
 if(!form.getAll("interests").length&&!form.getAll("skills").length){notify("حداقل یک علاقه یا مهارت انتخاب کن.");return}
 profile={name:String(form.get("name")).trim(),level:form.get("level"),interests:form.getAll("interests"),skills:form.getAll("skills")};
 persist();profileDialog.close();
 if(view==="recommend"&&targetView==="recommend")render();else navigate("recommend");notify("پروفایل به‌روز شد؛ مسیرهای پیشنهادی آماده‌اند!");
});
[profileDialog,detailDialog].forEach(d=>{
 let pressedOutside=false;
 d.addEventListener("pointerdown",e=>{pressedOutside=e.target===d});
 d.addEventListener("click",e=>{if(e.target===d&&pressedOutside)closeDialog(d)});
});
render();

// دستیار هوشمند (بعد از data.js و app.js بارگذاری شود)
(()=>{
 const KEY="masirino-chat",$=id=>document.getElementById(id);
 const panel=$("mc-panel"),log=$("mc-log"),input=$("mc-input"),send=$("mc-send"),launch=$("mc-launch");
 const load=()=>{const v=read(KEY,[]);return Array.isArray(v)?v.filter(m=>m&&typeof m.content==="string"&&(m.role==="user"||m.role==="assistant")):[]};
 let history=load(),busy=false,error="",controller=null,storageFailed=false;
 function store(){
  history=history.slice(-100);
  try{localStorage.setItem(KEY,JSON.stringify(history));storageFailed=false}catch{storageFailed=true}
 }
 function add(cls,text){const el=document.createElement("div");el.className=cls;el.textContent=text;log.appendChild(el);return el}
 function button(parent,label,fn){const b=document.createElement("button");b.type="button";b.className="secondary";b.textContent=label;b.onclick=fn;parent.appendChild(b)}
 let shown=Infinity;
 function draw(){
  log.textContent="";
  const ready=hasProfile();
  input.disabled=!ready;send.disabled=!ready||busy;
  if(!ready){
   const n=add("mc-note","برای استفاده از دستیار، اول باید پروفایلت را کامل کنی.");
   button(n,"تکمیل پروفایل",()=>{close();openProfile()});
   return;
  }
  if(!history.length)add("mc-msg assistant",`سلام ${profile.name}! پروفایلت را می‌بینم. درباره مسیر یادگیری، مشکل درسی یا قدم بعدی‌ات بپرس.`);
  history.forEach((m,i)=>add("mc-msg "+m.role+(i>=shown?" mc-new":""),m.content));
  shown=history.length;
  const waiting=history.length&&history[history.length-1].role==="user";
  if(busy)add("mc-note","در حال فکر کردن…");
  else if(error||waiting){
   const n=add("mc-note error",error||"این پیام هنوز جواب نگرفته است.");
   if(waiting)button(n,"تلاش دوباره",ask);
  }
  if(storageFailed)add("mc-note error","حافظه مرورگر در دسترس نیست؛ این گفتگو بعد از رفرش نمی‌ماند.");
  log.scrollTop=log.scrollHeight;
 }
 function profileData(){
  return {name:profile.name,level:levels[profile.level]||"تازه‌کار",interests:profile.interests,skills:profile.skills,
   paths:saved.map(getDomain).filter(Boolean).map(d=>{const done=progress[d.id]||[];
    return {name:d.name,done:d.steps.filter((s,i)=>done.includes(i)).map(s=>s[0]),remaining:d.steps.filter((s,i)=>!done.includes(i)).map(s=>s[0])}})};
 }
 async function ask(){
  if(busy||!hasProfile())return;
  busy=true;error="";draw();
  const mine=controller=new AbortController();
  const timer=setTimeout(()=>mine.abort("timeout"),190000);
  try{
   const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},signal:mine.signal,
    body:JSON.stringify({profile:profileData(),messages:history.slice(-12)})});
   const data=await res.json().catch(()=>({}));
   if(mine!==controller)return;
   if(!res.ok||!data.reply)throw new Error(data.error||(res.status===404?"بک‌اند پیدا نشد (خطای 404). پوشه api باید کنار index.html در مخزن باشد.":`سرور جواب درستی نداد (خطای ${res.status}).`));
   history.push({role:"assistant",content:data.reply});store();
  }catch(e){
   if(mine!==controller)return;
   error=mine.signal.aborted?"پاسخ خیلی طول کشید. دوباره تلاش کن.":e instanceof TypeError?"به سرور وصل نشدم. اینترنتت را بررسی کن و دوباره تلاش کن.":e.message;
  }finally{
   clearTimeout(timer);
   if(mine===controller){busy=false;controller=null;draw()}
  }
 }
 function open(){panel.hidden=false;launch.setAttribute("aria-expanded","true");draw();if(!input.disabled)input.focus()}
 function close(){panel.hidden=true;launch.setAttribute("aria-expanded","false")}
 launch.onclick=()=>panel.hidden?open():close();
 $("mc-close").onclick=close;
 $("mc-clear").onclick=()=>{
  if(!history.length||!confirm("همه گفتگو پاک شود؟"))return;
  if(controller){controller.abort();controller=null}
  busy=false;error="";history=[];store();draw();
 };
 $("mc-form").addEventListener("submit",e=>{
  e.preventDefault();
  const text=input.value.trim();
  if(!text||busy||!hasProfile())return;
  history.push({role:"user",content:text});store();
  input.value="";ask();
 });
 input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();$("mc-form").requestSubmit()}});
 panel.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
 // بعد از ذخیره پروفایل، وضعیت چت به‌روز می‌شود
 document.addEventListener("submit",e=>{if(e.target.id==="profile-form")setTimeout(draw)});
 window.addEventListener("storage",e=>{if(e.key===KEY){history=load();draw()}});
})();
