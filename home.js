// home.js — 🎯 我的日语表达力：五步表达路线＋今日生活表达＋今日30分钟
(function(){
const SENT=[
 {req:["masu"],sc:"便利店",ja:"これを ください。",zh:"请给我这个。",it:"想要某样东西",gr:"〜をください",ch:"不用变形，名词直接用",bd:"これ ＋ を ＋ ください",tr:"＿＿を ください。"},
 {req:["masu"],sc:"学校",ja:"毎日 日本語を 勉強します。",zh:"我每天学日语。",it:"说自己的习惯",gr:"〜ます（礼貌）",ch:"勉強する → 勉強します",bd:"毎日 ＋ 日本語を ＋ 勉強します",tr:"毎日 ＿＿を ＿＿ます。"},
 {req:["masen"],sc:"便利店",ja:"袋は いりません。",zh:"不需要袋子。",it:"拒绝",gr:"〜ません",ch:"要る → 要ります → 要りません（一类）",bd:"袋 ＋ は ＋ いりません",tr:"お箸は ＿＿ません。"},
 {req:["mashita"],sc:"和朋友",ja:"昨日 映画を 見ました。",zh:"昨天看了电影。",it:"说做过的事",gr:"〜ました（过去）",ch:"見る → 見ます → 見ました",bd:"昨日 ＋ 映画を ＋ 見ました",tr:"昨日 ＿＿を ＿＿ました。"},
 {req:["mashou"],sc:"和朋友",ja:"いっしょに 帰りましょう。",zh:"一起回去吧。",it:"邀请别人",gr:"〜ましょう",ch:"帰る → 帰ります → 帰りましょう（一类）",bd:"いっしょに ＋ 帰りましょう",tr:"いっしょに ＿＿ましょう。"},
 {req:["te"],sc:"便利店",ja:"これ、温めて ください。",zh:"请帮我加热这个。",it:"请别人做事",gr:"〜てください",ch:"温める → 温めて（二类：去掉る＋て）",bd:"これ ＋ 温めて ＋ ください",tr:"ちょっと ＿＿て ください。"},
 {req:["te"],sc:"服装店",ja:"ちょっと 見ても いいですか。",zh:"我可以看一下吗？",it:"请求许可",gr:"〜てもいいですか",ch:"見る → 見て（二类：去掉る＋て）",bd:"ちょっと ＋ 見て ＋ もいいですか",tr:"この服を ＿＿ても いいですか。"},
 {req:["teiru"],sc:"家里",ja:"今 ご飯を 食べて います。",zh:"现在正在吃饭。",it:"说正在做的事",gr:"〜ています",ch:"食べる → 食べて → 食べています",bd:"今 ＋ ご飯を ＋ 食べています",tr:"今 ＿＿を ＿＿て います。"},
 {req:["nai"],sc:"图书馆",ja:"ここで 話さないで ください。",zh:"请不要在这里说话。",it:"请别人不要做",gr:"〜ないでください",ch:"話す → 話さない（す→さ＋ない）",bd:"ここで ＋ 話さないで ＋ ください",tr:"ここで ＿＿ないで ください。"},
 {req:["naku"],sc:"学校",ja:"宿題を しなければ なりません。",zh:"必须做作业。",it:"说必须做的事",gr:"〜なければなりません",ch:"する → しない → しなければ",bd:"宿題を ＋ しなければ ＋ なりません",tr:"明日 早く ＿＿なければ なりません。"},
 {req:["ta"],sc:"和朋友",ja:"富士山に 登った ことが あります。",zh:"我爬过富士山。",it:"说经历",gr:"〜たことがあります",ch:"登る → 登った（促音便）",bd:"富士山に ＋ 登った ＋ ことが あります",tr:"＿＿を ＿＿た ことが あります。"},
 {req:["tara"],sc:"车站",ja:"駅に 着いたら、電話して ください。",zh:"到车站后请打电话。",it:"说……之后请做",gr:"〜たら",ch:"着く → 着いた → 着いたら（イ音便）",bd:"駅に ＋ 着いたら ＋ 電話して ください",tr:"家に ＿＿たら、連絡して ください。"},
 {req:["pot"],sc:"餐厅",ja:"カードで 払えますか。",zh:"可以刷卡吗？",it:"问能不能做",gr:"可能形＋ますか",ch:"払う → 払える（う段→え段＋る）",bd:"カードで ＋ 払えますか",tr:"この電車で 新宿まで ＿＿ますか。"},
 {req:["vol"],sc:"和朋友",ja:"週末、海へ 行こうと 思って います。",zh:"打算周末去海边。",it:"说打算",gr:"〜ようと思っています",ch:"行く → 行こう（う段→お段＋う）",bd:"週末 ＋ 海へ ＋ 行こうと 思っています",tr:"来年 ＿＿ようと 思って います。"},
 {req:["ba"],sc:"药店",ja:"この 薬を 飲めば、治りますよ。",zh:"吃了这个药就会好。",it:"说只要……就……",gr:"〜ば",ch:"飲む → 飲めば（う段→え段＋ば）",bd:"この薬を ＋ 飲めば ＋ 治ります",tr:"先生に ＿＿ば いいですよ。"},
 {req:["pas"],sc:"学校",ja:"先生に ほめられました。",zh:"被老师表扬了。",it:"说被别人怎么样",gr:"被动形",ch:"ほめる → ほめられる（二类）",bd:"先生に ＋ ほめられました",tr:"母に ＿＿られました。"},
 {req:["cau"],sc:"家里",ja:"母は 弟に 野菜を 食べさせます。",zh:"妈妈让弟弟吃蔬菜。",it:"说让别人做",gr:"使役形",ch:"食べる → 食べさせる（二类）",bd:"母は ＋ 弟に ＋ 野菜を ＋ 食べさせます",tr:"先生は 学生に 作文を ＿＿せます。"}
];
const TASKS=[["🔁","回顾：不看笔记，念口诀",5],["💡","理解新知识：一个新规律",8],["🔄","变形推导：去做题",7],["💬","实际应用：今日生活表达",7],["📒","总结错题：写下错在哪",3]];

function ready(){return typeof setup!=="undefined"&&!setup&&typeof S==="object"&&!!S&&typeof pid==="string";}
function hh(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");}
function learned(){
  try{if(typeof isPath==="function"&&isPath()&&typeof PATH!=="undefined"&&typeof curItem==="function"){
    const s=new Set();PATH.slice(0,curItem()+1).forEach(p=>p.tpl.forEach(t=>t.forEach(o=>s.add(o))));return s;}}catch(e){}
  return null;
}
function todaySent(){
  const lo=learned(),pool=SENT.filter(x=>!lo||x.req.some(o=>lo.has(o)));

  const n=Math.floor(Date.parse(today())/86400000);
  return pool[((n%pool.length)+pool.length)%pool.length];
}
function acc7(){
  let c=0,ok=0;const t=today();
  for(let i=0;i<7;i++){const k=addDays(t,-i);c+=(S.days||{})[k]||0;ok+=(S.daysOk||{})[k]||0;}
  return c?Math.round(ok/c*100):0;
}
function hxCount(){return Object.keys(S.hxd||{}).length;}

document.head.insertAdjacentHTML("beforeend",`<style>
.hx-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:8px 0}
.hx-st{border-radius:10px;padding:8px 4px;text-align:center;font-size:13px;line-height:1.4;background:#f3f8ff}
.hx-st.v{background:#e8f5ee}.hx-st.o{background:#fff0ee}
.hx-bar{height:5px;border-radius:3px;background:#e2e2e2;margin-top:5px;overflow:hidden}
.hx-bar i{display:block;height:100%;background:var(--accent)}
.hx-g{display:grid;grid-template-columns:84px 1fr;row-gap:5px;font-size:14px;margin-top:8px}
.hx-g span:nth-child(odd){color:#888}
.hx-t{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px dashed var(--line);font-size:14px;cursor:pointer}
.hx-t.done{color:#888;text-decoration:line-through}
</style>`);

let KEY="";
function render(){
  if(!ready()) return;
  const units=Array.prototype.find.call(document.querySelectorAll(".card"),c=>/的课程单元/.test(c.textContent)&&c.id!=="hx-card");
  const dash=document.getElementById("dash");
  const anchor=units||dash;if(!anchor) return;
  let el=document.getElementById("hx-card");
  if(!el){el=document.createElement("div");el.id="hx-card";el.className="card";KEY="";}
  if(units){if(el.nextElementSibling!==units) units.parentNode.insertBefore(el,units);}
  else if(el.previousElementSibling!==dash) dash.parentNode.insertBefore(el,dash.nextSibling);

  const t=today(),x=todaySent(),done=!!(S.hxd||{})[t],td=(S.todo||{})[t]||{};
  if((S.days||{})[t]>=10) td[2]=1;
  if(done) td[3]=1;
  const a=acc7(),hc=Math.min(100,Math.round(hxCount()/30*100));
  const key=JSON.stringify([pid,t,x&&x.ja,done,td,a,hc]);
  if(key===KEY) return;KEY=key;
  const step=(cls,ic,name,p,note)=>`<div class="hx-st ${cls}">${ic}<br><b>${name}</b><div class="hx-bar"><i style="width:${p}%"></i></div><div style="font-size:11px;color:#888">${note}</div></div>`;
  el.innerHTML=`<h3 style="margin-top:0">🎯 我的日语表达力</h3><div class="muted">目标：自然地用日语表达出来</div>
  <div class="hx-steps">
   ${step("","💡","① 想表达什么",hc,"生活表达")}
   ${step("","🧭","② 选什么语法",hc,"生活表达")}
   ${step("v","🔄","③ 动词怎么变",a,"近7天 "+a+"%")}
   ${step("v","🧩","④ 组成句子",hc,"换词说一句")}
   ${step("o","💬","⑤ 自然说出来",0,"即将开放")}
  </div>
  ${x?`<div class="box" style="margin-top:10px"><div class="muted">今日生活表达 · ${hh(x.sc)}</div>
   <div style="font-size:21px;margin:6px 0">${hh(x.ja)} <button class="mini" onclick="speak('${hh(x.ja).replace(/'/g,"")}')">🔊</button></div>
   <div class="hx-g"><span>① 想表达</span><span>${hh(x.zh)}（${hh(x.it)}）</span>
   <span>② 选语法</span><span>${hh(x.gr)}</span>
   <span>③ 怎么变</span><span>${hh(x.ch)}</span>
   <span>④ 组句子</span><span>${hh(x.bd)}</span>
   <span>⑤ 换词说</span><span>${hh(x.tr)}</span></div>
   <div class="btns">${done?`<span class="ok-h">✓ 今天已经说过了</span>`:`<button class="btn main" id="hx-ok">我换词说出来了 ✓</button>`}</div></div>`:""}
  <div style="margin-top:10px"><b>今日 30 分钟</b>${TASKS.map((k,i)=>`<div class="hx-t${td[i]?" done":""}" data-i="${i}">${td[i]?"✅":"⬜"} ${k[0]} <span style="flex:1">${k[1]}</span><span class="muted">${k[2]} 分</span></div>`).join("")}</div>`;
  const ok=document.getElementById("hx-ok");
  if(ok) ok.onclick=function(){S.hxd=S.hxd||{};S.hxd[t]=1;if(typeof save==="function") save();KEY="";render();};
  el.querySelectorAll(".hx-t").forEach(r=>{r.onclick=function(){
    S.todo=S.todo||{};const d=S.todo[t]=S.todo[t]||{},i=+r.dataset.i;
    if(d[i]) delete d[i]; else d[i]=1;
    if(typeof save==="function") save();KEY="";render();
  };});
}

setInterval(function(){try{render();}catch(e){console.error(e);}},1000);
})();
