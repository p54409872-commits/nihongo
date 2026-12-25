// tabs.js — 分成 4 个标签：做题 / 宠物 / 旅行 / 记录（只管显示，不改数据）
(function(){
const TABS=[["do","✏️","做题"],["pet","🐾","宠物"],["trip","🎲","旅行"],["rec","📊","记录"]];
const FIX={profiles:"all",greet:"rec",dash:"dash",tabs:"do",q:"do",res:"do",pk:"pk",mastery:"rec",cal:"rec",units:"units",plan:"rec","pt-box":"pet"};
const TRIP=/大富翁|雪人|降临节|领先 ?\d+ ?格/,TRIP_ID=/mono|travel|snow/i;
let now="do",click=0,from="",more=false,lineHtml="";
const open={dash:false,units:false,home:false};
const $id=x=>document.getElementById(x);
function ready(){return typeof setup!=="undefined"&&!setup&&typeof S==="object"&&!!S;}

document.head.insertAdjacentHTML("beforeend",`<style>
body{background:#f7f6f2!important}
#title{font-size:17px;margin:0 0 4px}
.wrap{padding-top:14px}
.card{border-color:#ece9e1;border-radius:14px}
.tb-hide{display:none!important}
#tb-bar{position:sticky;top:0;z-index:50;display:flex;gap:4px;background:#f7f6f2;padding:8px 0;margin-bottom:6px}
#tb-bar button{flex:1;position:relative;border:none;border-radius:12px;background:transparent;color:#777;font-size:14px;padding:9px 2px;cursor:pointer;white-space:nowrap}
#tb-bar button.on{background:#0f6e56;color:#fff;font-weight:bold}
#tb-bar i{position:absolute;top:5px;right:10%;width:8px;height:8px;border-radius:50%;background:#e2574c}
#tb-line{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;font-size:14px;margin-bottom:12px}
#tb-line b{margin-right:auto}
#tb-line button{border:1px solid #e4e1d8;background:#fff;color:#555;border-radius:14px;padding:4px 11px;font-size:13px;cursor:pointer}
#tb-line button.on{background:#e1f5ee;color:#0f6e56;border-color:#0f6e56}
#tb-line:empty{display:none}
body:not(.tb-do) #nextbar,body:not(.tb-do) #pt-mini,body:not(.tb-do) #mk-pill{display:none!important}
body:not(.tb-more) #pt-box .pt-chip[onclick^="petDo"]:nth-child(n+5){display:none}
</style>`);

function kind(el){
  if(FIX[el.id]) return FIX[el.id];
  const t=(el.textContent||"").slice(0,200);
  if(/我的日语表达力/.test(t)) return "home";
  if(TRIP_ID.test(el.id+" "+el.className)||TRIP.test(t)) return "trip";
  return "do";                       // 不认识的一律留在做题页，不会丢
}
function hide(el,x){if(el.classList.contains("tb-hide")!==x) el.classList.toggle("tb-hide",x);}
function kids(el){return [...el.children].filter(x=>!/^(STYLE|SCRIPT)$/.test(x.tagName));}

function apply(){
  const main=$id("main");
  if(!main||!ready()) return;
  let bar=$id("tb-bar"),line=$id("tb-line");
  if(!bar){
    bar=document.createElement("div");bar.id="tb-bar";
    bar.innerHTML=TABS.map(t=>`<button data-t="${t[0]}" onclick="tbGo('${t[0]}')">${t[1]} ${t[2]}</button>`).join("");
    main.insertBefore(bar,main.firstChild);
  }
  if(!line){line=document.createElement("div");line.id="tb-line";bar.after(line);lineHtml="";}

  let hasTrip=false,hasHome=false,pkTrip=false;
  const pk=$id("pk");
  if(pk) kids(pk).forEach(el=>{
    const trip=!el.classList.contains("mk-box")&&!el.classList.contains("pkrow")&&
      (TRIP_ID.test(el.id+" "+el.className)||TRIP.test((el.textContent||"").slice(0,200)));
    if(trip) pkTrip=true;
    hide(el,trip?now!=="trip":now==="trip");
  });
  kids(main).forEach(el=>{
    if(el===bar||el===line) return;
    const k=kind(el);
    if(k==="trip") hasTrip=true;
    if(k==="home") hasHome=true;
    let show;
    if(k==="all") show=true;
    else if(k==="pk") show=now==="rec"||(now==="trip"&&pkTrip);
    else if(k in open) show=now==="do"&&open[k];
    else show=k===now;
    hide(el,!show);
  });
  hasTrip=hasTrip||pkTrip;
  document.body.classList.toggle("tb-do",now==="do");
  document.body.classList.toggle("tb-more",more);

  const dot={
    pet:!S.pet||!!document.querySelector("#pt-box .pt-msg"),
    rec:!!document.querySelector('#pk [onclick^="mkStart"]')
  };
  bar.querySelectorAll("button").forEach(b=>{
    const t=b.dataset.t;
    b.classList.toggle("on",t===now);
    if(t==="trip") hide(b,!hasTrip);
    const i=b.querySelector("i");
    if(dot[t]&&t!==now){if(!i) b.appendChild(document.createElement("i"));}
    else if(i) i.remove();
  });

  let s="";
  if(now==="do"){
    const x=dayStat(S,today()),n=x.c+(x.b||0),c=S.pet&&S.pet.care&&S.pet.care[today()];
    const btn=(k,l)=>`<button class="${open[k]?"on":""}" onclick="tbFold('${k}')">${l} ${open[k]?"▴":"▾"}</button>`;
    s=`<b>今天 ${n}/${x.g}${n>=x.g?" ✓":""}${S.pet?(c&&c.f?" · 🍚 吃饱了":" · 🍚 还没吃"):""}</b>`+
      btn("dash","学习设置")+(hasHome?btn("home","表达力"):"")+btn("units","课程");
  }else if(now==="pet"&&S.pet){
    s=`<b></b><button onclick="tbMore()">${more?"收起动作":"更多动作"}</button>`;
  }
  if(s!==lineHtml){lineHtml=s;line.innerHTML=s;}
}
function safe(){try{apply();}catch(e){console.error(e);}}

window.tbGo=function(t){
  now=t;safe();
  if(t==="trip"){
    try{if(typeof renderPK==="function") renderPK();}catch(e){console.error(e);}
    safe();window.dispatchEvent(new Event("resize"));
  }
  window.scrollTo(0,0);
};
window.tbFold=function(k){open[k]=!open[k];safe();};
window.tbMore=function(){more=!more;safe();};

// 点小宠物 → 宠物页；点「开始补题」→ 做题页
document.addEventListener("click",function(e){
  const a=e.target;
  if(!a||!a.closest) return;
  if(!a.closest("#tb-bar")){click=Date.now();from=now;}
  if(a.closest("#pt-mini")) tbGo("pet");
  else if(a.closest('[onclick*="mkStart"]')) setTimeout(()=>tbGo("do"),50);
  setTimeout(safe,0);
},true);

// 在「记录」里点了练习，题目换了就自动回到做题页
const q=$id("q"),pk0=$id("pk"),m0=$id("main");
if(q) new MutationObserver(()=>{if(now==="rec"&&from==="rec"&&Date.now()-click<1500) tbGo("do");}).observe(q,{childList:true});
[pk0,m0].forEach(x=>{if(x) new MutationObserver(safe).observe(x,{childList:true});});
setInterval(safe,600);
safe();
})();
