// home.js — 🎯 我的日语表达力：五步表达路线＋今日生活表达（五步亲手做一遍）＋今日30分钟
(function(){
const SENT=[
 {req:["masu"],sc:"便利店",ja:"これを ください。",zh:"请给我这个。",it:"想要某样东西",gr:"〜をください",ch:"名词直接用，不用变形",bd:"これ ＋ を ＋ ください",
  q2:["〜をください","〜てください","〜ましょう"],v:null,parts:["これ","を","ください"],t5:{zh:"在面包店，想要那个面包（パン）",k:["をください"],m:"そのパンを ください。"}},
 {req:["masu"],sc:"学校",ja:"毎日 日本語を 勉強します。",zh:"我每天学日语。",it:"说自己的习惯",gr:"〜ます（礼貌）",ch:"する → します",bd:"毎日 ＋ 日本語を ＋ 勉強します",
  q2:["〜ます（礼貌）","〜ました（过去）","〜ません（否定）"],v:["勉強する","勉強します","べんきょうします"],parts:["毎日","日本語を","勉強します"],t5:{zh:"说：我每天喝牛奶（牛乳・飲む）",k:["飲みます","のみます"],m:"毎日 牛乳を 飲みます。"}},
 {req:["masen"],sc:"便利店",ja:"袋は いりません。",zh:"不需要袋子。",it:"拒绝",gr:"〜ません（不做）",ch:"要る（一类）→ 要ります → 要りません",bd:"袋は ＋ いりません",
  q2:["〜ません（不做）","〜ました（做了）","〜ましょう（一起吧）"],v:["要る","要りません","いりません"],parts:["袋は","いりません"],t5:{zh:"在便利店说：不需要筷子（お箸）",k:["いりません","要りません"],m:"お箸は いりません。"}},
 {req:["mashita"],sc:"和朋友",ja:"昨日 映画を 見ました。",zh:"昨天看了电影。",it:"说做过的事",gr:"〜ました（过去）",ch:"見る（二类）→ 見ます → 見ました",bd:"昨日 ＋ 映画を ＋ 見ました",
  q2:["〜ました（过去）","〜ます（现在）","〜ませんでした（那时没）"],v:["見る","見ました","みました"],parts:["昨日","映画を","見ました"],t5:{zh:"说：昨天读了书（本・読む）",k:["読みました","よみました"],m:"昨日 本を 読みました。"}},
 {req:["mashou"],sc:"和朋友",ja:"いっしょに 帰りましょう。",zh:"一起回去吧。",it:"邀请别人",gr:"〜ましょう",ch:"帰る（一类）→ 帰ります → 帰りましょう",bd:"いっしょに ＋ 帰りましょう",
  q2:["〜ましょう（一起吧）","〜ません（不做）","〜ました（做了）"],v:["帰る","帰りましょう","かえりましょう"],parts:["いっしょに","帰りましょう"],t5:{zh:"邀请朋友：一起吃吧（食べる）",k:["食べましょう","たべましょう"],m:"いっしょに 食べましょう。"}},
 {req:["te"],sc:"便利店",ja:"これ、温めて ください。",zh:"请帮我加热这个。",it:"请别人做事",gr:"〜てください",ch:"温める（二类）→ 去掉る＋て → 温めて",bd:"これ ＋ 温めて ＋ ください",
  q2:["〜てください（请做）","〜てもいいですか（可以吗）","〜ないでください（请别做）"],v:["温める","温めて","あたためて"],parts:["これ","温めて","ください"],t5:{zh:"说：请稍等（待つ）",k:["待ってください","まってください"],m:"ちょっと 待って ください。"}},
 {req:["te"],sc:"服装店",ja:"ちょっと 見ても いいですか。",zh:"我可以看一下吗？",it:"请求许可",gr:"〜てもいいですか",ch:"見る（二类）→ 去掉る＋て → 見て",bd:"ちょっと ＋ 見ても ＋ いいですか",
  q2:["〜てもいいですか（可以吗）","〜てください（请做）","〜たことがあります（做过）"],v:["見る","見て","みて"],parts:["ちょっと","見ても","いいですか"],t5:{zh:"在服装店问：可以试穿吗？（試着する）",k:["試着してもいいですか","しちゃくしてもいいですか"],m:"試着しても いいですか。"}},
 {req:["teiru"],sc:"家里",ja:"今 ご飯を 食べて います。",zh:"现在正在吃饭。",it:"说正在做的事",gr:"〜ています（正在）",ch:"食べる（二类）→ 食べて → 食べています",bd:"今 ＋ ご飯を ＋ 食べています",
  q2:["〜ています（正在）","〜てください（请做）","〜ました（做了）"],v:["食べる","食べて","たべて"],parts:["今","ご飯を","食べています"],t5:{zh:"说：现在正在看电视（テレビ・見る）",k:["見ています","みています","見てい","みてい"],m:"今 テレビを 見て います。"}},
 {req:["nai"],sc:"图书馆",ja:"ここで 話さないで ください。",zh:"请不要在这里说话。",it:"请别人不要做",gr:"〜ないでください",ch:"話す（一类）→ す变さ＋ない → 話さない",bd:"ここで ＋ 話さないで ＋ ください",
  q2:["〜ないでください（请别做）","〜てください（请做）","〜なければなりません（必须）"],v:["話す","話さない","はなさない"],parts:["ここで","話さないで","ください"],t5:{zh:"说：请不要在这里拍照（写真を撮る）",k:["撮らないでください","とらないでください"],m:"ここで 写真を 撮らないで ください。"}},
 {req:["naku"],sc:"学校",ja:"宿題を しなければ なりません。",zh:"必须做作业。",it:"说必须做的事",gr:"〜なければなりません",ch:"する → しない → しなければ",bd:"宿題を ＋ しなければ ＋ なりません",
  q2:["〜なければなりません（必须）","〜なくてもいいです（不用）","〜ないでください（请别做）"],v:["する","しなければ","しなければ"],parts:["宿題を","しなければ","なりません"],t5:{zh:"说：明天必须早起（早く起きる）",k:["起きなければ","おきなければ"],m:"明日 早く 起きなければ なりません。"}},
 {req:["ta"],sc:"和朋友",ja:"富士山に 登った ことが あります。",zh:"我爬过富士山。",it:"说经历",gr:"〜たことがあります",ch:"登る（一类，る结尾）→ 促音便 → 登った",bd:"富士山に ＋ 登った ＋ ことが ＋ あります",
  q2:["〜たことがあります（做过）","〜ています（正在）","〜たら（如果）"],v:["登る","登った","のぼった"],parts:["富士山に","登った","ことが","あります"],t5:{zh:"说：我吃过寿司（すし・食べる）",k:["食べたことがあります","たべたことがあります"],m:"すしを 食べた ことが あります。"}},
 {req:["tara"],sc:"车站",ja:"駅に 着いたら、電話して ください。",zh:"到车站后请打电话。",it:"说……之后请做",gr:"〜たら（……之后）",ch:"着く（く结尾）→ イ音便 → 着いた → 着いたら",bd:"駅に ＋ 着いたら ＋ 電話して ＋ ください",
  q2:["〜たら（……之后）","〜ば（只要就）","〜ないで（不要）"],v:["着く","着いたら","ついたら"],parts:["駅に","着いたら","電話して","ください"],t5:{zh:"说：回到家以后请联系我（家に帰る・連絡する）",k:["帰ったら","かえったら"],m:"家に 帰ったら、連絡して ください。"}},
 {req:["pot"],sc:"餐厅",ja:"カードで 払えますか。",zh:"可以刷卡吗？",it:"问能不能做",gr:"可能形＋ますか（能不能）",ch:"払う（一类）→ う段变え段＋る → 払える",bd:"カードで ＋ 払えますか",
  q2:["可能形＋ますか（能不能）","〜ましょう（一起吧）","〜ませんでした（那时没）"],v:["払う","払える","はらえる"],parts:["カードで","払えますか"],t5:{zh:"在车站问：坐这趟电车能到新宿吗？（この電車で・新宿まで・行く）",k:["行けますか","いけますか"],m:"この電車で 新宿まで 行けますか。"}},
 {req:["vol"],sc:"和朋友",ja:"週末、海へ 行こうと 思って います。",zh:"打算周末去海边。",it:"说自己的打算",gr:"〜ようと思っています（打算）",ch:"行く（一类）→ う段变お段＋う → 行こう",bd:"週末 ＋ 海へ ＋ 行こうと ＋ 思っています",
  q2:["〜ようと思っています（打算）","〜てください（请做）","被动形（被…）"],v:["行く","行こう","いこう"],parts:["週末","海へ","行こうと","思っています"],t5:{zh:"说：打算明年去日本（来年・日本へ）",k:["行こうと思","いこうとおも"],m:"来年 日本へ 行こうと 思って います。"}},
 {req:["ba"],sc:"药店",ja:"この 薬を 飲めば、治りますよ。",zh:"吃了这个药就会好。",it:"说只要……就……",gr:"〜ば（只要……就）",ch:"飲む（一类）→ う段变え段＋ば → 飲めば",bd:"この薬を ＋ 飲めば ＋ 治りますよ",

  q2:["〜ば（只要……就）","〜ないで（不要）","〜ている（正在）"],v:["飲む","飲めば","のめば"],parts:["この薬を","飲めば","治りますよ"],t5:{zh:"给建议：问老师就好了（先生に聞く・いいですよ）",k:["聞けばいい","きけばいい"],m:"先生に 聞けば いいですよ。"}},
 {req:["pas"],sc:"学校",ja:"先生に ほめられました。",zh:"被老师表扬了。",it:"说被别人怎么样",gr:"被动形（被……）",ch:"ほめる（二类）→ 去掉る＋られる → ほめられる",bd:"先生に ＋ ほめられました",
  q2:["被动形（被……）","使役形（让……）","可能形（能……）"],v:["ほめる","ほめられる","ほめられる"],parts:["先生に","ほめられました"],t5:{zh:"说：被妈妈骂了（母・しかる）",k:["しかられました","叱られました"],m:"母に しかられました。"}},
 {req:["cau"],sc:"家里",ja:"母は 弟に 野菜を 食べさせます。",zh:"妈妈让弟弟吃蔬菜。",it:"说让别人做",gr:"使役形（让……）",ch:"食べる（二类）→ 去掉る＋させる → 食べさせる",bd:"母は ＋ 弟に ＋ 野菜を ＋ 食べさせます",
  q2:["使役形（让……）","被动形（被……）","〜てもいい（可以……）"],v:["食べる","食べさせる","たべさせる"],parts:["母は","弟に","野菜を","食べさせます"],t5:{zh:"说：老师让学生写作文（先生・学生・作文を書く）",k:["書かせます","かかせます"],m:"先生は 学生に 作文を 書かせます。"}}
];
const TASKS=[["🔁","回顾：不看笔记，念口诀",5],["💡","理解新知识：一个新规律",8],["🔄","变形推导：去做题",7],["💬","实际应用：今日生活表达五步",7],["📒","总结错题：写下错在哪",3]];
const STEP=["","① 想表达什么","② 选什么语法","③ 动词怎么变","④ 组成句子","⑤ 换个场景，自己说"];

function ready(){return typeof setup!=="undefined"&&!setup&&typeof S==="object"&&!!S&&typeof pid==="string";}
function hh(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");}
function norm(s){return String(s||"").replace(/[\s\u3000。、，,.？?！!「」]/g,"").replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));}
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function learned(){
  try{if(typeof isPath==="function"&&isPath()&&typeof PATH!=="undefined"&&typeof curItem==="function"){
    const s=new Set();PATH.slice(0,curItem()+1).forEach(p=>p.tpl.forEach(t=>t.forEach(o=>s.add(o))));return s;}}catch(e){}
  return null;
}
function rec(d){const r=(S.hxd||{})[d];return r&&typeof r==="object"?r:null;}
function pick(){
  const t=today(),r=rec(t);
  if(r){const f=SENT.find(x=>x.ja===r.ja);if(f) return {x:f,redo:false};}
  const ry=rec(addDays(t,-1));
  if(ry&&!ry.ok){const f=SENT.find(x=>x.ja===ry.ja);if(f) return {x:f,redo:true};}
  const lo=learned(),pool=SENT.filter(x=>!lo||x.req.some(o=>lo.has(o)));
  const n=Math.floor(Date.parse(t)/86400000);
  return {x:pool[((n%pool.length)+pool.length)%pool.length],redo:false};
}
function acc7(){let c=0,ok=0;const t=today();for(let i=0;i<7;i++){const k=addDays(t,-i);c+=(S.days||{})[k]||0;ok+=(S.daysOk||{})[k]||0;}return c?Math.round(ok/c*100):0;}
function okCount(){return Object.values(S.hxd||{}).filter(v=>v&&v.ok).length;}

document.head.insertAdjacentHTML("beforeend",`<style>

.hx-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:8px 0}
.hx-st{border-radius:10px;padding:8px 4px;text-align:center;font-size:13px;line-height:1.4;background:#f3f8ff}
.hx-st.v{background:#e8f5ee}.hx-st.o{background:#fff0ee}
.hx-bar{height:5px;border-radius:3px;background:#e2e2e2;margin-top:5px;overflow:hidden}
.hx-bar i{display:block;height:100%;background:var(--accent)}
.hx-prog{display:flex;gap:6px;margin:8px 0}
.hx-prog span{width:24px;height:24px;border-radius:50%;border:2px solid var(--line);text-align:center;line-height:20px;font-size:13px}
.hx-prog span.d{background:var(--accent);color:#fff;border-color:var(--accent)}
.hx-prog span.c{border-color:var(--accent);color:var(--accent);font-weight:bold}
.hx-q{font-size:20px;margin:8px 0}
.hx-ch{display:inline-block;margin:4px;padding:6px 12px;border:2px solid var(--line);border-radius:10px;background:#fff;font-size:17px;cursor:pointer}
.hx-line{min-height:40px;border-bottom:2px dashed var(--line);font-size:20px;padding:6px 0;margin:6px 0}
.hx-g{display:grid;grid-template-columns:84px 1fr;row-gap:5px;font-size:14px;margin:8px 0}
.hx-g span:nth-child(odd){color:#888}
.hx-t{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px dashed var(--line);font-size:14px;cursor:pointer}
.hx-t.done{color:#888;text-decoration:line-through}
.hx-in{flex:1;min-width:0;font-size:18px;padding:8px 10px;border:1px solid var(--line);border-radius:8px}
</style>`);

function recap(x){
  return `<div class="hx-q">${hh(x.ja)} <button class="mini" onclick="speak('${hh(x.ja).replace(/'/g,"")}')">🔊</button></div>
  <div class="hx-g"><span>① 想表达</span><span>${hh(x.zh)}（${hh(x.it)}）</span><span>② 选语法</span><span>${hh(x.gr)}</span>
  <span>③ 怎么变</span><span>${hh(x.ch)}</span><span>④ 组句子</span><span>${hh(x.bd)}</span><span>⑤ 换场景</span><span>${hh(x.t5.m)}</span></div>`;
}

// ===== 五步练习 =====
let P=null;
function px(){
  const box=document.getElementById("hx-px");if(!box) return;
  const t=today(),pk=pick(),x=pk.x,r=rec(t);
  const head=`<div class="muted">今日生活表达 · ${hh(x.sc)}${pk.redo?" · 🔁 昨天这句有错，再来一次":""}</div>`;
  if(r){box.innerHTML=head+recap(x)+(r.ok?`<div class="ok-h">✅ 五步全对！</div>`:`<div class="ng-h">今天错在：${hh(r.errs.join("、"))}。明天这句会再来一次。</div>`);return;}

  if(!P||P.ja!==x.ja||P.d!==t) P={ja:x.ja,d:t,step:1,errs:[],pk:[],fb:"",wait:false,o2:shuf(x.q2),o4:shuf(x.parts)};
  let h=head+`<div class="hx-prog">${[1,2,3,4,5].map(i=>`<span class="${i<P.step?"d":i===P.step?"c":""}">${i}</span>`).join("")}</div><b>${STEP[P.step]}</b>`;
  if(P.wait){
    h+=`<div style="margin-top:8px">${P.fb}</div><div class="btns"><button class="btn main" data-a="next">${P.step===5?"完成":"下一步 →"}</button></div>`;
  } else if(P.step===1){
    h+=`<div class="hx-q">「${hh(x.zh)}」</div><div class="muted">场景：${hh(x.sc)}，${hh(x.it)}。先在心里用日语说一遍，再往下走。</div><div class="btns"><button class="btn main" data-a="next">想好了 →</button></div>`;
  } else if(P.step===2){
    h+=`<div class="muted">想说「${hh(x.zh)}」，要用哪个语法？</div>`+P.o2.map((o,i)=>`<button class="opt" data-a="c2:${i}">${hh(o)}</button>`).join("");
  } else if(P.step===3){
    if(!x.v) h+=`<div style="margin:8px 0">这句不用变形：${hh(x.ch)}</div><div class="btns"><button class="btn main" data-a="next">下一步 →</button></div>`;
    else h+=`<div class="muted">把「${hh(x.v[0])}」变成这句要用的形式（${hh(x.gr)}）</div><div style="display:flex;gap:6px;margin-top:6px"><input class="hx-in" id="hx-i3" autocomplete="off"><button class="btn main" data-a="c3">确定</button></div>`;
  } else if(P.step===4){
    const used=new Set(P.pk);
    h+=`<div class="muted">点词块，排成「${hh(x.zh)}」</div><div class="hx-line">${P.pk.map(i=>hh(P.o4[i])).join(" ")||"&nbsp;"}</div>`+
      P.o4.map((w,i)=>used.has(i)?"":`<button class="hx-ch" data-a="p4:${i}">${hh(w)}</button>`).join("")+
      `<div><button class="mini" data-a="r4">重来</button></div>`;
  } else if(P.step===5){
    h+=`<div class="hx-q" style="font-size:17px">${hh(x.t5.zh)}</div><div class="muted">用刚才的语法，自己写一句日语</div><div style="display:flex;gap:6px;margin-top:6px"><input class="hx-in" id="hx-i5" autocomplete="off"><button class="btn main" data-a="c5">确定</button></div>`;
  }
  box.innerHTML=h;
  box.querySelectorAll("[data-a]").forEach(b=>{b.onclick=function(){act(b.dataset.a);};});
  ["hx-i3","hx-i5"].forEach(id=>{const i=document.getElementById(id);if(i){i.focus();i.onkeydown=function(e){if(e.key==="Enter"&&!e.isComposing){e.preventDefault();act(id==="hx-i3"?"c3":"c5");}};}});
}
function act(a){
  const x=pick().x,[c,arg]=a.split(":");
  const err=s=>{if(P.errs.indexOf(s)<0) P.errs.push(s);};
  if(c==="next"){
    if(P.step===5){
      S.hxd=S.hxd||{};S.hxd[today()]={ja:x.ja,ok:!P.errs.length,errs:P.errs.slice()};
      if(typeof save==="function") save();KEY="";render();return;
    }
    P.step++;P.fb="";P.wait=false;return px();

  }
  if(c==="c2"){
    const ok=P.o2[+arg]===x.q2[0];if(!ok) err("② 选语法");
    P.fb=(ok?`<div class="ok-h">✅ 对！</div>`:`<div class="ng-h">❌ 应该用「${hh(x.q2[0])}」</div>`)+`<div class="muted">想${hh(x.it)}，就用「${hh(x.gr)}」。</div>`;
    P.wait=true;return px();
  }
  if(c==="c3"){
    const v=norm(document.getElementById("hx-i3").value);if(!v) return;
    const ok=v===norm(x.v[1])||v===norm(x.v[2]);if(!ok) err("③ 变形");
    P.fb=(ok?`<div class="ok-h">✅ 对！「${hh(x.v[1])}」</div>`:`<div class="ng-h">❌ 正确是「${hh(x.v[1])}」</div>`)+`<div class="muted">规则：${hh(x.ch)}</div>`;
    P.wait=true;return px();
  }
  if(c==="p4"){
    P.pk.push(+arg);
    if(P.pk.length===P.o4.length){
      const ok=P.pk.map(i=>P.o4[i]).join("")===x.parts.join("");if(!ok) err("④ 语序");
      P.fb=(ok?`<div class="ok-h">✅ 对！</div>`:`<div class="ng-h">❌ 正确顺序</div>`)+`<div class="hx-q">${hh(x.ja)}</div><div class="muted">${hh(x.bd)}</div>`;
      P.wait=true;
    }
    return px();
  }
  if(c==="r4"){P.pk=[];return px();}
  if(c==="c5"){
    const raw=document.getElementById("hx-i5").value,v=norm(raw);if(!v) return;
    const ok=x.t5.k.some(k=>v.indexOf(norm(k))>=0);if(!ok) err("⑤ 造句");
    P.fb=(ok?`<div class="ok-h">✅ 说对了！</div>`:`<div class="ng-h">❌ 关键的地方不对</div>`)+`<div>你写的：${hh(raw)}</div><div>参考说法：<b>${hh(x.t5.m)}</b></div>`;
    P.wait=true;return px();
  }
}

// ===== 整张卡片 =====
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
  const t=today(),r=rec(t),td=Object.assign({},(S.todo||{})[t]||{});
  if(((S.days||{})[t]||0)>=10) td[2]=1;
  if(r) td[3]=1;
  const a=acc7(),hc=Math.min(100,Math.round(okCount()/30*100));
  const key=JSON.stringify([pid,t,!!r,td,a,hc]);
  if(key===KEY) return;KEY=key;
  const step=(cls,ic,name,p,note)=>`<div class="hx-st ${cls}">${ic}<br><b>${name}</b><div class="hx-bar"><i style="width:${p}%"></i></div><div style="font-size:11px;color:#888">${note}</div></div>`;
  el.innerHTML=`<h3 style="margin-top:0">🎯 我的日语表达力</h3><div class="muted">目标：自然地用日语表达出来</div>
  <div class="hx-steps">
   ${step("","💡","① 想表达什么",hc,"全对 "+okCount()+" 天")}
   ${step("","🧭","② 选什么语法",hc,"全对 "+okCount()+" 天")}
   ${step("v","🔄","③ 动词怎么变",a,"近7天 "+a+"%")}
   ${step("v","🧩","④ 组成句子",hc,"全对 "+okCount()+" 天")}
   ${step("o","💬","⑤ 自然说出来",0,"即将开放")}
  </div>
  <div class="box" id="hx-px" style="margin-top:10px"></div>
  <div style="margin-top:10px"><b>今日 30 分钟</b>${TASKS.map((k,i)=>`<div class="hx-t${td[i]?" done":""}" data-i="${i}">${td[i]?"✅":"⬜"} ${k[0]} <span style="flex:1">${k[1]}</span><span class="muted">${k[2]} 分</span></div>`).join("")}</div>`;
  px();
  el.querySelectorAll(".hx-t").forEach(rw=>{rw.onclick=function(){
    S.todo=S.todo||{};const d=S.todo[t]=S.todo[t]||{},i=+rw.dataset.i;
    if(d[i]) delete d[i]; else d[i]=1;
    if(typeof save==="function") save();KEY="";render();
  };});

}
setInterval(function(){try{render();}catch(e){console.error(e);}},1000);
})();
