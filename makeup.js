// makeup.js — 🔁 补题 ＋ 📅 本周全勤
// 补题：没达标的日子 3 天内可以补，题量 = 还差的题数 × 1.5；补题时做的题不算今天的；PK 输赢不变，也不送特权
// 补题奖励：补完一天 +2 骰子；那天补题正确率 90% 以上再 +1；全部补完再 +3（12 月再送 5 ❄️）
// 全勤奖励：周一到周日 7 天都达标 +3 骰子（WEEK_MAKEUP_OK=true 时补达标也算）
(function(){
const MUL=1.5,WIN=3;
const R_DAY=2,R_ACC=1,R_ALL=3,R_SNOW=5;
const R_WEEK=3,WEEK_MAKEUP_OK=true;
const WD=["一","二","三","四","五","六","日"];

function ready(){return typeof setup!=="undefined"&&!setup&&typeof S==="object"&&!!S;}
function mk(){if(!S.mkd) S.mkd={};return S.mkd;}
function dd(k){return typeof md==="function"?md(k):k.slice(5);}

// 现在能补的日子（最近 3 天里没达标、还没补完的）
function eligible(){
  const t=today(),out=[];
  for(let i=1;i<=WIN;i++){
    const k=addDays(t,-i);
    if(S.start&&k<S.start) continue;
    const r=mk()[k];
    if(r&&r.done) continue;
    const x=dayStat(S,k),short=x.g-x.c-(x.b||0);
    if(short<=0) continue;
    out.push({k,need:r?r.need:Math.ceil(short*MUL),n:r?r.n:0,left:WIN-i});
  }
  return out;
}

// 某一天算不算达标：1 = 当天达标，2 = 补达标，0 = 没达标
function metDay(k){
  const x=dayStat(S,k);

  if(x.c>0&&x.c+(x.b||0)>=x.g) return 1;
  const m=mk()[k];
  if(m&&m.done) return 2;
  return 0;
}
function weekStart(k){const d=new Date(k+"T00:00:00").getDay();return addDays(k,-((d+6)%7));}

window.mkStart=function(k){
  if(!ready()) return;
  const x=eligible().find(e=>e.k===k);
  if(!x){alert("这一天已经不能补了。");return;}
  if(!mk()[k]) mk()[k]={need:x.need,n:0,ok:0,done:false};
  S.mk=k;
  if(typeof save==="function") save();
  if(typeof renderAll==="function") renderAll();
  const q=document.getElementById("q");
  if(q) q.scrollIntoView({behavior:"smooth",block:"start"});
};
window.mkStop=function(){
  if(!ready()) return;
  S.mk=null;
  if(typeof save==="function") save();
  if(typeof renderAll==="function") renderAll();
};

// ===== 奖励：先记在 S 里，大富翁连上了就发 =====
function addReward(dice,snow,why){
  S.mkRw=S.mkRw||{dice:0,snow:0,why:[]};
  S.mkRw.dice+=dice;S.mkRw.snow+=snow;S.mkRw.why.push(why);
}
function payReward(){
  const rw=S.mkRw;

  if(!rw||(!rw.dice&&!rw.snow)) return;
  if(!window.MONO||!MONO.ready||!MONO.ready()) return;
  const M=MONO.me();if(!M) return;
  if(rw.dice) MONO.addDice(rw.dice,rw.why.join("、"));
  if(rw.snow&&M.snow&&new Date().getMonth()===11){M.snow.coins=(M.snow.coins||0)+rw.snow;MONO.toast("❄️ 奖励 +"+rw.snow+" 雪花币");}
  MONO.log("🎁 奖励："+rw.why.join("、"));
  MONO.save();
  S.mkRw=null;
  if(typeof save==="function") save();
}

// ===== 全勤检查：上周、上上周（补题可能跨到下一周）=====
function checkWeeks(){
  const ws=weekStart(today());
  S.wkRw=S.wkRw||{};
  [addDays(ws,-7),addDays(ws,-14)].forEach(w=>{
    if(S.wkRw[w]) return;
    if(S.start&&w<S.start) return;   // 不满 7 天的第一周不算
    for(let i=0;i<7;i++){
      const m=metDay(addDays(w,i));
      if(!m||(m===2&&!WEEK_MAKEUP_OK)) return;
    }
    S.wkRw[w]=1;
    S.wkMsg={w,t:today()};
    addReward(R_WEEK,0,`🏅 ${dd(w)} 那周全勤 +${R_WEEK}🎲`);
    if(typeof save==="function") save();
    if(typeof confetti==="function") confetti();
  });
}

// ===== 补题时：把这题从「今天」挪到「补的那天」=====
let hooked=false;

function hook(){
  if(hooked||typeof window.record!=="function") return;
  const orig=window.record;
  const w=function(ok,cats){
    if(!ready()||!S.mk) return orig.apply(this,arguments);
    const t=today(),k=S.mk;
    const b0=(S.days||{})[t]||0,o0=(S.daysOk||{})[t]||0;
    const ch=orig.apply(this,arguments)||[];
    try{
      const dn=((S.days||{})[t]||0)-b0,dok=((S.daysOk||{})[t]||0)-o0;
      if(dn>0&&mk()[k]){
        S.days[t]-=dn;
        if(S.daysOk&&dok>0) S.daysOk[t]-=dok;
        const r=mk()[k];
        r.n+=dn;r.ok+=Math.max(0,dok);
        if(r.n>=r.need){
          r.done=true;S.mk=null;
          const acc=r.n?r.ok/r.n:0;
          let dice=R_DAY,snow=0,msg=`🎉 ${dd(k)} 补达标了！补了 ${r.n} 题，正确率 ${Math.round(acc*100)}%。奖励 🎲 +${R_DAY}`;
          if(acc>=0.9){dice+=R_ACC;msg+=`，正确率 90% 以上再 +${R_ACC}`;}
          if(!eligible().length){
            dice+=R_ALL;msg+=`。🏆 欠的题全部补完了！再 +${R_ALL}`;
            if(new Date().getMonth()===11){snow=R_SNOW;msg+=`，还有 ${R_SNOW} ❄️`;}
          }
          addReward(dice,snow,dd(k)+" 补达标 +"+dice+"🎲"+(snow?" +"+snow+"❄️":""));
          ch.push(msg+"！接下来做的题又算今天的啦。");
          if(typeof confetti==="function") confetti();
          checkWeeks();
          payReward();
        }
        if(typeof save==="function") save();
      }

    }catch(e){console.error(e);}
    return ch;
  };
  w.__mk=true;w.__mono=!!orig.__mono;
  window.record=w;hooked=true;
}

// ===== 题目上方显示「正在补题」=====
const _tl=window.topLabel;
if(typeof _tl==="function"){
  window.topLabel=function(){
    const s=_tl.apply(this,arguments);
    if(ready()&&S.mk&&mk()[S.mk]){const r=mk()[S.mk];return `🔁 补 ${dd(S.mk)}（${r.n}/${r.need}）· `+s;}
    return s;
  };
}

// ===== PK 记录里显示「补达标」（输赢不变）=====
const _st=window.statusText;
if(typeof _st==="function"){
  window.statusText=function(d,k){
    const r=_st.apply(this,arguments);
    const m=d&&d.mkd&&d.mkd[k];
    if(m&&m.done&&r.cls!=="okd"){
      const x=dayStat(d,k);
      return {txt:`🔁 补达标 ✓（当天 ${x.c} 题＋补 ${m.n} 题）`,cls:"okd"};
    }
    return r;
  };
}

// ===== 「今日PK」下面：本周全勤进度 ＋ 补题 =====

document.head.insertAdjacentHTML("beforeend",`<style>
.mk-box{margin-top:10px;background:#f3f8ff;border:1px solid #d6e6f5;border-radius:10px;padding:8px 12px}
.mk-row{padding:5px 0;font-size:14px;border-top:1px dashed #d6e6f5}
.mk-row.on{color:#1f6b45;font-weight:bold}
.mk-rw{font-size:13px;color:#8a5a00;margin-top:4px}
.mk-wk{display:flex;gap:6px;margin:6px 0 2px;flex-wrap:wrap}
.mk-d{flex:1;min-width:36px;text-align:center;background:#fff;border:1px solid #d6e6f5;border-radius:8px;padding:3px 0;font-size:12px;line-height:1.5}
.mk-d.today{border-color:#1f6b45;box-shadow:0 0 0 1px #1f6b45}
#mk-pill{position:fixed;right:12px;bottom:84px;z-index:55;background:#1f6b45;color:#fff;border-radius:20px;padding:6px 8px 6px 12px;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.2)}
#mk-pill button{margin-left:6px;border:none;border-radius:12px;padding:2px 8px;font-size:12px;cursor:pointer}
</style>`);
const _pk=window.renderPK;
if(typeof _pk==="function"){
  window.renderPK=function(){
    const r=_pk.apply(this,arguments);
    try{addUI();}catch(e){console.error(e);}
    return r;
  };
}
function weekHtml(list){
  const t=today(),ws=weekStart(t);
  let miss=false,cnt=0;
  const cells=WD.map((n,i)=>{
    const k=addDays(ws,i);
    let ic;
    if(S.start&&k<S.start) ic="—";
    else if(k>t) ic="⬜";
    else{
      const m=metDay(k);
      if(m===1){ic="✅";cnt++;}
      else if(m===2){ic="🔁";if(WEEK_MAKEUP_OK) cnt++; else miss=true;}
      else if(k===t) ic="⏳";

      else if(list.some(e=>e.k===k)) ic="⚠️";
      else{ic="❌";miss=true;}
    }
    return `<span class="mk-d${k===t?" today":""}">${n}<br>${ic}</span>`;
  }).join("");
  let note;
  if(S.start&&ws<S.start) note="这是第一周，从下周一开始算全勤。";
  else if(miss) note="这周有一天没赶上，下周一重新开始，加油！";
  else note=`7 天都达标${WEEK_MAKEUP_OK?"（补达标也算）":""}，就 🎲 +${R_WEEK}。现在 ${cnt}/7。`;
  let got="";
  if(S.wkMsg&&addDays(S.wkMsg.t,7)>t) got=`<div class="cheer">🏅 ${dd(S.wkMsg.w)} 那周全勤！🎲 +${R_WEEK} 已经发到大富翁了。</div>`;
  return `<b>📅 本周全勤</b>${got}<div class="mk-wk">${cells}</div><div class="muted">${note}</div>`;
}
function addUI(){
  const el=document.getElementById("pk");
  if(!el||!ready()) return;
  const list=eligible(),cur=S.mk?mk()[S.mk]:null;
  let h=`<div class="mk-box">`+weekHtml(list);
  if(list.length||cur){
    h+=`<div style="margin-top:10px"><b>🔁 我的补题</b></div><div class="muted">没达标的日子，3 天内可以补，题量是「还差的题数 × 1.5」。补题时做的题不算今天的。补完显示「补达标」，PK 输赢不变。</div>`+
      `<div class="mk-rw">🎁 奖励：补完一天 🎲 +${R_DAY}；那天补题正确率 90% 以上再 +${R_ACC}；欠的全部补完再 +${R_ALL}${new Date().getMonth()===11?`，还送 ${R_SNOW} ❄️`:""}</div>`;
    if(cur) h+=`<div class="mk-row on">正在补 ${dd(S.mk)}：${cur.n} / ${cur.need} 题（正确率 ${cur.n?Math.round(cur.ok/cur.n*100)+"%":"—"}） <button class="mini" onclick="mkStop()">暂停补题</button></div>`;
    list.forEach(x=>{
      if(x.k===S.mk) return;
      h+=`<div class="mk-row">${dd(x.k)}：要补 ${x.need} 题${x.n?`（已经补了 ${x.n} 题）`:""} · ${x.left?`还剩 ${x.left} 天`:"今天是最后一天"} <button class="mini" onclick="mkStart('${x.k}')">${S.mk?"改补这一天":"开始补题"}</button></div>`;
    });
  }
  el.insertAdjacentHTML("beforeend",h+`</div>`);
}

// ===== 定时：全勤检查、发奖励、补题小标签、过期自动停止 =====
setInterval(function(){

  hook();
  if(!ready()) return;
  try{checkWeeks();payReward();}catch(e){console.error(e);}
  if(S.mk&&(addDays(S.mk,WIN)<today()||!mk()[S.mk])){S.mk=null;if(typeof save==="function") save();}
  let p=document.getElementById("mk-pill");
  if(!S.mk){if(p) p.remove();return;}
  const r=mk()[S.mk],txt=`🔁 补 ${dd(S.mk)}：${r.n}/${r.need}`;
  if(!p){
    p=document.createElement("div");p.id="mk-pill";
    p.innerHTML=`<span></span><button>暂停</button>`;
    p.querySelector("button").onclick=window.mkStop;
    document.body.appendChild(p);
  }
  const sp=p.querySelector("span");
  if(sp.textContent!==txt) sp.textContent=txt;
},700);
})();
