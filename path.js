const PATH=[
  {id:"masu",n:"ます形",lv:"N5",l:4,tpl:[["masu"]]},
  {id:"masen",n:"ません・ました・ませんでした",lv:"N5",l:4,tpl:[["masu","masen"],["masu","mashita"],["masu","masen","msd"]]},
  {id:"mashou",n:"ましょう",lv:"N5",l:6,tpl:[["masu","mashou"]]},
  {id:"te",n:"て形",lv:"N5",l:14,tpl:[["te"]]},
  {id:"teiru",n:"ている",lv:"N5",l:15,tpl:[["teiru"],["teiru","masu"],["teiru","nai"]]},
  {id:"nai",n:"ない形",lv:"N5",l:17,tpl:[["nai"]]},
  {id:"naku",n:"なければ・なくて",lv:"N5",l:17,tpl:[["nai","adjBa"],["nai","adjTe"]]},
  {id:"ta",n:"た形",lv:"N5",l:19,tpl:[["ta"]]},
  {id:"nakatta",n:"なかった（普通形）",lv:"N5",l:20,tpl:[["nai","adjPast"]]},
  {id:"tara",n:"たら条件形",lv:"N5",l:25,tpl:[["ta","tara"],["nai","adjPast","tara"]]},
  {id:"pot",n:"可能形",lv:"N4",l:27,tpl:[["pot"],["pot","nai"],["pot","masu"]]},
  {id:"vol",n:"意向形",lv:"N4",l:31,tpl:[["vol"]]},
  {id:"imp",n:"命令形",lv:"N4",l:33,tpl:[["imp"]]},
  {id:"ba",n:"ば条件形",lv:"N4",l:35,tpl:[["ba"],["nai","adjBa"]]},
  {id:"pas",n:"被动形",lv:"N4",l:37,tpl:[["pas"],["pas","ta"]]},
  {id:"cau",n:"使役形",lv:"N4",l:48,tpl:[["cau"],["cau","te"]]},
  {id:"cp",n:"使役被动形",lv:"N3",l:51,tpl:[["cp"],["cp","ta"]]}
];

const PATH_VERBS=["行く","来る","見る","書く","読む","話す","待つ","買う","飲む","会う","帰る","起きる",
  "使う","作る","聞く","遊ぶ","休む","持つ","取る","乗る","立つ","勉強する","教える","始める",
  "忘れる","出る","着る","洗う","泳ぐ","急ぐ","呼ぶ","払う","送る","働く","覚える","探す",
  "返す","手伝う","選ぶ","答える","考える","続ける","決める","調べる","受ける","連絡する","準備する","確認する"];

// ===== 关卡：第1～9课合成「入门」一关，之后每个新变形一关 =====
const STAGES=(()=>{
  const a=[{n:"入门（ます・ません・ましょう）",items:[]}];
  PATH.forEach((p,i)=>{if(p.l<=9) a[0].items.push(i); else a.push({n:p.n,items:[i]});});
  return a;
})();
const TN=15;                 // 每次测试题数

const OFF=[3,5,10,21];       // 错题在第几天回来
const GN={1:"一类",2:"二类",3:"三类"};

document.head.insertAdjacentHTML("beforeend",`<style>
.lmode{margin-top:10px;font-size:14px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.pathbox{margin-top:10px;background:var(--pink-bg);border-radius:10px;padding:10px 12px;font-size:14px}
.pathbox .barw div{background:var(--pink)}
.pathbox select{font-size:13px}
.pcfg{display:flex;flex-wrap:wrap;gap:10px;margin:6px 0}
.pitem{font-size:14px;padding:3px 0}
.dots{letter-spacing:1px;color:var(--pink)}
.nextbar{position:fixed;left:0;right:0;bottom:0;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:rgba(246,245,241,.96);border-top:1px solid var(--line);display:flex;justify-content:center;z-index:50}
.nextbar.hidden{display:none}
.nextbar .btn{width:100%;max-width:520px;font-size:18px;padding:14px}
body{padding-bottom:90px}
.conf{position:fixed;top:-40px;font-size:26px;z-index:99;pointer-events:none;animation:cfall 2.2s ease-in forwards}
@keyframes cfall{to{transform:translateY(110vh) rotate(360deg);opacity:.3}}
</style>`);

function isPath(){return (S.lmode||(pid==="yueyue"?"path":"adv"))==="path";}
function pcfg(){if(!S.pcfg) S.pcfg={lesson:5,target:120,day:20};return S.pcfg;}

// ===== 保存的数据 =====
// m：每个知识点的掌握度 0～5；st：每关的测试成绩；wr：错题复习计划；rv：最近用过的动词；lastT：上次测试考过的题
function P(){
  const p=S.path||(S.path={});
  p.m=p.m||{}; p.st=p.st||{}; p.wr=p.wr||[]; p.rv=p.rv||[]; p.lastT=p.lastT||{};
  return p;
}
function stOf(s){const p=P();return p.st[s]||(p.st[s]={best:0,tries:0,passed:false});}
function itemOf(i){const p=P();p.items=p.items||{};const id=PATH[i].id;return p.items[id]||(p.items[id]={});}
function stLesson(s){return Math.min(...STAGES[s].items.map(i=>PATH[i].l));}

function stLabel(s){const l=stLesson(s);return l<=9?"第1～9课":l>50?"TRY N3":"第"+l+"课";}
function unlocked(s){
  if(s===0) return true;
  if(!stOf(s-1).passed) return false;
  return stLesson(s)<=pcfg().lesson;
}
function curStage(){
  const p=P();
  if(typeof p.sel==="number"&&p.sel>=0&&p.sel<STAGES.length&&unlocked(p.sel)) return p.sel;
  for(let s=0;s<STAGES.length;s++) if(!stOf(s).passed) return unlocked(s)?s:Math.max(0,s-1);
  return STAGES.length-1;
}
function curItem(){return Math.max(...STAGES[curStage()].items);}
// 旧代码可能还会用到的名字
const itemLocked=i=>false;
function lessonItem(n){let k=0;PATH.forEach((p,i)=>{if(p.l<=n) k=i;});return k;}

// ===== 动词和知识点 =====
function grp(v){
  if(v.k==="来る"||/する$/.test(v.k)) return 3;
  if(v.t==="i") return 2;
  return 1;
}
function safeRun(v,ops){try{const r=run(v,ops);return r&&r.length?r:null;}catch(e){return null;}}
const PV=()=>PATH_VERBS.map(k=>VERBS.find(v=>v.k===k)).filter(Boolean);
function pathVerbs(i){return PV();}
function verbsFor(i,g){const t=PATH[i].tpl[0];return PV().filter(v=>grp(v)===g&&safeRun(v,t));}
function skillsOf(s){
  const out=[];
  STAGES[s].items.forEach(i=>[1,2,3].forEach(g=>{if(verbsFor(i,g).length) out.push(PATH[i].id+"|"+g);}));
  return out;
}

function mOf(k){return P().m[k]||0;}
function skI(k){const id=k.split("|")[0];return PATH.findIndex(p=>p.id===id);}
function skG(k){return +k.split("|")[1];}
function dots(m){return `<span class="dots">${"●".repeat(m)}${"○".repeat(5-m)}</span>`;}
function fillsFor(i){
  const cats=PATH[i].tpl.map(t=>opCat(t[t.length-1]));
  return FILL.map((x,k)=>k).filter(k=>cats.includes(FILL[k].c));
}

// ===== 错题复习：第3、5、10、21天回来，连续答对2次就毕业 =====
function nextDue(w,t){
  const a=addDays(w.base,OFF[w.step]);
  const gap=w.step?OFF[w.step]-OFF[w.step-1]:OFF[0];
  return a>t?a:addDays(t,gap);
}
function wrAdd(q){
  const p=P(),t=today(),key=q.f!==undefined?"f"+q.f:q.vk+"|"+q.ops.join(",");
  let w=p.wr.find(x=>x.key===key);
  if(!w){
    w={key,i:q.i,g:q.g};
    if(q.f!==undefined) w.f=q.f; else {w.vk=q.vk;w.ops=q.ops.slice();}
    p.wr.push(w);
  }
  w.base=t; w.step=0; w.okc=0; w.due=addDays(t,OFF[0]);
}
function wrDue(){const t=today();return P().wr.filter(w=>w.due<=t);}
function wrAnswer(w,ok){
  const p=P(),t=today();
  if(ok){
    w.okc=(w.okc||0)+1;
    if(w.okc>=2){p.wr=p.wr.filter(x=>x!==w);return;}
  } else w.okc=0;

  w.step=Math.min(w.step+1,OFF.length-1);
  w.due=nextDue(w,t);
}

// ===== 记录每道题的结果（多步的题只要有一步错就算错）=====
let PLAST=null;
function settle(){
  if(!PLAST||PLAST.done||!PLAST.seen) return;
  PLAST.done=true;
  const ok=!PLAST.bad,k=PATH[PLAST.i].id+"|"+PLAST.g,p=P();
  p.m[k]=Math.max(0,Math.min(5,mOf(k)+(ok?1:-2)));
  if(PLAST.w) wrAnswer(PLAST.w,ok);
  else if(!ok) wrAdd({i:PLAST.i,g:PLAST.g,vk:PLAST.vk,ops:PLAST.ops,f:PLAST.f});
  save();
}

function confetti(){
  const e=["🎉","✨","🌸","⭐","🎊","💮"];
  for(let k=0;k<26;k++){
    const s=document.createElement("span");
    s.className="conf";
    s.textContent=pick(e);
    s.style.left=(Math.random()*100)+"vw";
    s.style.animationDelay=(Math.random()*0.6)+"s";
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),3000);
  }
}

let PSKIP=false;   // 「再练一会儿」：这次先不提示考试
function setLMode(v){
  S.lmode=v;


  save(); renderAll();
  if(mode==="smart") newQuestion();
}
function setPItem(v){
  P().sel=+v; PSKIP=false;
  save(); renderAll();
  if(mode==="smart") newQuestion();
}
function setPcfg(k,v){
  pcfg()[k]=+v;
  save(); renderAll();
  if(mode==="smart") newQuestion();
}

function optsFor(v,ops){
  const s=safeRun(v,ops);
  if(!s) return null;
  const k=s[s.length-1].k;
  const o1=ops[0],tail=ops.slice(1);
  const baseK=OPS[o1].fn(base(v)).k;
  let near=[];
  if(typeof nmList==="function"){
    if(!tail.length) near=nmList(v,o1);
    else if(k.startsWith(baseK.slice(0,-1))){
      const suf=k.slice(baseK.length-1);
      near=nmList(v,o1).map(x=>x.slice(0,-1)+suf);
    }
  }
  const seen=new Set([k]),out=[];
  shuffle(near).forEach(x=>{if(out.length<2&&!seen.has(x)){seen.add(x);out.push(x);}});
  // 优先用已经学到的关卡的形式当干扰项，不够3个才用别的

  const top=curItem(),learned=new Set();
  PATH.slice(0,top+1).forEach(p=>p.tpl.forEach(t=>t.forEach(x=>learned.add(x))));
  const BASES=["masu","te","ta","nai","pot","pas","cau","ba","vol","imp"];
  const inA=[],outA=[];
  PATH.forEach((p,pi)=>p.tpl.forEach(t=>(pi<=top?inA:outA).push(t)));
  BASES.forEach(o=>(learned.has(o)?inA:outA).push([o,...tail]));
  const alts=shuffle(inA).concat(shuffle(outA));
  alts.forEach(a=>{
    if(out.length>=3) return;
    const r=safeRun(v,a);
    if(!r) return;
    const x=r[r.length-1].k;
    if(!seen.has(x)){seen.add(x);out.push(x);}
  });
  if(out.length<3) return null;
  return {k,opts:shuffle([k,...out])};
}

// ===== 选择题（掌握度 0～1 分用）=====
function showPChoice(v,ops,tag){
  const o=optsFor(v,ops);
  if(!o) return startChain(v,ops.slice(),Object.assign({tip:"auto"},tag));
  cur=Object.assign({type:"pchoice",v,ops,k:o.k,opts:o.opts,ans:null},tag);
  phase="pchoice";
  $("q").innerHTML=qHead("选出正确的形式")+`
    <div class="box"><div class="big">${fmt(v)}（${v.zh}）→ ${ops.map(x=>OPS[x].label).join(" ＋ ")}</div></div>
    <div class="hint">技巧：${HINT[ops[ops.length-1]]||""}</div>`+
    o.opts.map((x,j)=>`<button class="opt" data-i="${j}" onclick="answerPChoice(${j},this)">${esc(x)}</button>`).join("")+
    `<div id="pcfb"></div>`;
  hideBar(); renderAll(); scrollQ();
}
function answerPChoice(j,el){

  if(!cur||cur.type!=="pchoice"||cur.ans!==null) return;
  cur.ans=j;
  const ok=cur.opts[j]===cur.k;
  markChoice(cur.opts.indexOf(cur.k),el,ok);
  if(PLAST&&!PLAST.done){PLAST.seen=true;if(!ok) PLAST.bad=true;}
  const ch=record(ok,opCat(cur.ops[cur.ops.length-1]));
  save();
  $("pcfb").innerHTML=(ok?`<div class="ok-h">✓ 正确</div>`:`<div class="ng-h">✗ 正确答案是「${esc(cur.k)}」</div>`)+
    `<div class="hint">${esc(OPS[cur.ops[cur.ops.length-1]].label)}：${HINT[cur.ops[cur.ops.length-1]]||""}</div>`+
    ch.map(c=>`<div class="celebrate">${c}</div>`).join("");
  showBar("下一题 →"); renderAll();
}

// ===== 出题 =====
function pickV(i,g){
  const p=P(),L=verbsFor(i,g),fresh=L.filter(v=>p.rv.indexOf(v.k)<0);
  const v=pick(fresh.length?fresh:L);
  p.rv=[v.k].concat(p.rv.filter(x=>x!==v.k)).slice(0,8);
  return v;
}
function askSkill(i,g,o){
  const item=PATH[i],m=mOf(item.id+"|"+g),v=pickV(i,g);
  const tag=Object.assign({},o,{pathQ:1,pathItem:i});
  let ops;
  if(m<=1) ops=item.tpl[0];
  else if(m<=3) ops=pick(item.tpl);
  else {
    const mx=Math.max(...item.tpl.map(t=>t.length));
    ops=pick(item.tpl.filter(t=>t.length===mx));
  }
  PLAST={i,g,vk:v.k,ops:ops.slice()};
  if(m<=1) return showPChoice(v,ops,tag);

  if(m>=4&&Math.random()<0.5){
    const fs=fillsFor(i);
    if(fs.length){const fi=pick(fs);PLAST={i,g,f:fi};return showFill(fi,tag);}
  }
  return startChain(v,ops.slice(),Object.assign({tip:"auto"},tag));
}
function askReview(w,o){
  const tag=Object.assign({},o,{pathQ:1,pathItem:w.i,pathRev:1});
  PLAST={i:w.i,g:w.g,w};
  if(w.f!==undefined) return showFill(w.f,tag);
  const v=VERBS.find(x=>x.k===w.vk);
  if(!v){P().wr=P().wr.filter(x=>x!==w);return pathStart(o);}
  PLAST.vk=w.vk; PLAST.ops=w.ops.slice();
  return startChain(v,w.ops.slice(),Object.assign({tip:"auto"},tag));
}
// 先出最弱的知识点；满分的只偶尔抽查
function practice(s,o){
  const sk=skillsOf(s);
  let cand=sk.filter(k=>mOf(k)<5);
  if(!cand.length||Math.random()<0.08) cand=sk;
  const mn=Math.min(...cand.map(mOf));
  const k=pick(cand.filter(x=>mOf(x)===mn));
  return askSkill(skI(k),skG(k),o);
}
function pathStart(o){
  settle();
  const s=curStage(),st=stOf(s);
  const due=wrDue();
  if(due.length) return askReview(due[0],o);
  if(!st.passed&&!PSKIP&&skillsOf(s).every(k=>mOf(k)>=4)) return showTestReady(s);
  if(s>0&&Math.random()<0.1){
    const ps=STAGES.map((x,k)=>k).filter(k=>k<s&&stOf(k).passed);

    if(ps.length) return practice(pick(ps),o);
  }
  return practice(s,o);
}

// ===== 测试 =====
function showTestReady(s){
  phase="none"; cur={type:"none"};
  $("q").innerHTML=`<div class="qhead">📝「${STAGES[s].n}」都掌握得差不多了！</div>
    <p>可以参加测试：一共 ${TN} 题，对 ${Math.ceil(TN*0.9)} 题以上（90%）就通关，解锁下一关。测试会重点考以前错过的类型。</p>
    <div class="btns"><button class="btn main" onclick="pathTest(${s})">开始测试</button><button class="btn" onclick="PSKIP=true;newQuestion()">再练一会儿</button></div>`;
  hideBar(); renderAll();
}
function sentQs(item){
  const res=[];
  PV().forEach(v=>{
    (v.ex||[]).forEach(e=>{
      item.tpl.forEach(ops=>{
        const s=safeRun(v,ops);
        if(!s) return;
        const k=s[s.length-1].k;
        if(!e.ja.includes(k)) return;
        const o=optsFor(v,ops);
        if(o) res.push({kind:"sent",v,ops,k,e,opts:o.opts});
      });
    });
  });
  return shuffle(res);
}
// 权重：掌握度越低、在错题计划里的，越容易被抽到
function weightOf(k){return 6-mOf(k)+(P().wr.some(w=>PATH[w.i].id+"|"+w.g===k)?3:0);}
function wpick(ks){

  const ws=ks.map(weightOf),tot=ws.reduce((a,b)=>a+b,0);
  let r=Math.random()*tot;
  for(let n=0;n<ks.length;n++){r-=ws[n];if(r<0) return ks[n];}
  return ks[ks.length-1];
}
function buildTest(s){
  const p=P(),last=p.lastT[s]||[],used=new Set(),qs=[];
  const sk=skillsOf(s);
  let sents=[];
  STAGES[s].items.forEach(i=>{sents=sents.concat(sentQs(PATH[i]).map(q=>Object.assign(q,{i})));});
  shuffle(sents).forEach(q=>{
    const key=q.v.k+"|"+q.ops.join();
    if(qs.length<4&&!used.has(key)&&last.indexOf(key)<0){used.add(key);qs.push(q);}
  });
  let g=0;
  while(qs.length<TN&&g<800){
    g++;
    const k=wpick(sk),i=skI(k),L=verbsFor(i,skG(k));
    if(!L.length) continue;
    const v=pick(L),ops=pick(PATH[i].tpl),key=v.k+"|"+ops.join();
    if(used.has(key)) continue;
    if(g<400&&last.indexOf(key)>=0) continue;   // 尽量不和上次测试重复
    const o=optsFor(v,ops);
    if(o){used.add(key);qs.push({kind:"form",i,v,ops,k:o.k,opts:o.opts});}
  }
  p.lastT[s]=[...used];
  return shuffle(qs);
}
let PT=null;
function pathTest(s){settle();startPTest(s);}
function startPTest(s){
  PT={s,qs:buildTest(s),k:0,wrong:0,ans:null};

  cur={type:"ptest"};
  phase="ptest";
  renderPTest();
}
function renderPTest(){
  const q=PT.qs[PT.k],stg=STAGES[PT.s];
  const body=q.kind==="sent"
    ?`<div class="box"><div class="muted">在空格里选出正确的形式</div><div class="big">${blankify(q.e.ja.replace(q.k,"＿＿"))}</div><div class="muted">${esc(q.e.zh)}</div></div>`
    :`<div class="box"><div class="muted">选出正确的形式</div><div class="big">${fmt(q.v)}（${q.v.zh}）→ ${q.ops.map(o=>OPS[o].label).join(" ＋ ")}</div></div>`;
  $("q").innerHTML=`<div class="qtop">${esc(pname())} · 闯关测试</div>
    <div class="qhead">📝「${stg.n}」测试 · 第 ${PT.k+1}/${PT.qs.length} 题</div>
    <div class="muted">对 ${Math.ceil(PT.qs.length*0.9)} 题以上通关。目前错了 ${PT.wrong} 题。</div>`+
    body+q.opts.map((x,j)=>`<button class="opt" data-i="${j}" onclick="answerPTest(${j},this)">${esc(x)}</button>`).join("")+
    `<div id="ptfb"></div>`;
  hideBar(); renderAll(); scrollQ();
}
function answerPTest(j,el){
  if(!PT||PT.ans!==null) return;
  const q=PT.qs[PT.k];
  PT.ans=j;
  const ok=q.opts[j]===q.k;
  markChoice(q.opts.indexOf(q.k),el,ok);
  const g=grp(q.v),key=PATH[q.i].id+"|"+g,p=P();
  p.m[key]=Math.max(0,Math.min(5,mOf(key)+(ok?1:-2)));
  if(!ok){PT.wrong++;wrAdd({i:q.i,g,vk:q.v.k,ops:q.ops});}
  const ch=record(ok,opCat(q.ops[q.ops.length-1]));
  save();
  $("ptfb").innerHTML=(ok?`<div class="ok-h">✓ 正确</div>`:`<div class="ng-h">✗ 正确答案是「${esc(q.k)}」</div>`)+
    (q.kind==="sent"?`<div class="muted">${esc(q.e.ja)}</div>`:"")+
    ch.map(c=>`<div class="celebrate">${c}</div>`).join("");
  showBar(PT.k<PT.qs.length-1?"下一题 →":"看测试结果 →");
}

function ptestNext(){
  if(!PT||PT.ans===null) return;
  PT.k++; PT.ans=null;
  if(PT.k<PT.qs.length) renderPTest();
  else endPTest();
}
function endPTest(){
  const s=PT.s,st=stOf(s),stg=STAGES[s],total=PT.qs.length,score=total-PT.wrong,need=Math.ceil(total*0.9);
  st.tries=(st.tries||0)+1;
  st.best=Math.max(st.best||0,score/total);
  let h;
  if(score>=need){
    st.passed=true; st.passDate=today();
    delete P().sel; PSKIP=false;
    const nx=STAGES[s+1];
    let msg;
    if(!nx) msg="全部关卡都完成了！";
    else if(stLesson(s+1)>pcfg().lesson) msg=`下一关「${nx.n}」是${stLabel(s+1)}的内容。课本学到那里后，在「课本进度」里选一下就能开始。`;
    else msg=`下一关：「${nx.n}」（${stLabel(s+1)}）。${esc(pname())}太棒了，继续加油！`;
    h=`<div class="ok-h">🎉 得分 ${score}/${total}，「${stg.n}」通关！</div><p>${msg}</p>`;
    confetti();
  } else {
    h=`<div class="ng-h">得分 ${score}/${total}，还差 ${need-score} 题</div>
      <p>错的题已经放进复习计划，过几天会再出。可以继续练习，也可以随时再考，每次的题目都会换。</p>`;
  }
  save();
  PT=null; phase="none";
  $("q").innerHTML=`<div class="qhead">📝 测试结果</div>${h}<div class="btns"><button class="btn main" onclick="newQuestion()">继续练习</button>${score>=need?"":`<button class="btn" onclick="pathTest(${s})">马上再考一次</button>`}</div>`;
  hideBar(); renderAll(); scrollQ();
}

// ===== 接进原来的程序 =====

const _recBeforePath=window.record;
window.record=function(ok,cats){
  const ch=_recBeforePath(ok,cats);
  if(ok&&isPath()){
    const m={3:"👍 连对3题，好的开始！",8:"🌟 连对8题，越来越稳了！",15:"🔥 连对15题！太厉害了！",25:"🏆 连对25题！已经掌握得很好了！",40:"👑 连对40题！简直是变形小达人！"}[S.streak];
    if(m){ch.push(m);if(S.streak>=15) confetti();}
  }
  return ch;
};

const _topLabelBeforePath=window.topLabel;
window.topLabel=function(){
  if(cur&&cur.pathQ){
    const i=cur.pathItem;
    let t=`${cur.pathRev?"🔁 错题复习":"🌱 闯关"}「${PATH[i].n}」`;
    if(PLAST&&PLAST.i===i&&PLAST.g){
      const m=mOf(PATH[i].id+"|"+PLAST.g);
      t+=` · ${GN[PLAST.g]}动词 ${"●".repeat(m)}${"○".repeat(5-m)}`;
    }
    return t;
  }
  return _topLabelBeforePath();
};

const _pickSmartBeforePath=window.pickSmart;
window.pickSmart=function(){
  if(!isPath()) return _pickSmartBeforePath();
  return {type:"path"};
};

const _startTypeBeforePath=window.startType;
window.startType=function(t,o){

  if(t==="path") return pathStart(o||{});
  return _startTypeBeforePath(t,o);
};

// 每日目标：月月第一次换上这一版时设成 75 题，之后可以在下拉框里自己改
window.ensureGoal=function(){
  if(pid==="yueyue"&&!S.g75){S.goal=75;S.g75=1;}
  if(isPath()){if(!S.goal||S.goal<15) S.goal=25;}
  else if(!S.goal||S.goal<MIN) S.goal=MIN;
};

// ===== 特权：前一天达标且正确率超过90%，得1张；今天做到一半以后可以用，1张抵25题；可以累积，不会过期 =====
const VQ=25;
function vouchCheck(){
  if(pid!=="yueyue"||!S||!S.days) return;
  const t=today();
  let k=S.vLast?addDays(S.vLast,1):addDays(t,-1);
  if(S.start&&k<S.start) k=S.start;
  let got=0,n=0;
  while(k<t&&n<60){
    const x=dayStat(S,k);
    if(x.c>0&&x.c+x.b>=x.g&&x.p>0.9) got++;
    S.vLast=k; k=addDays(k,1); n++;
  }
  if(got){S.vouch=(S.vouch||0)+got;S.vGot=t;}
  if(n) save();
}
function vouchState(d,t){
  const x=dayStat(d,t),half=Math.ceil(x.g/2),left=x.g-x.c-x.b,n=d.vouch||0;
  return {x,half,left,n,can:n>0&&x.c>=half&&left>0};
}
function useVouch(){
  const t=today(),v=vouchState(S,t);
  if(!v.can) return;
  S.vouch--;
  S.vouchUsed=S.vouchUsed||{};

  S.vouchUsed[t]=(S.vouchUsed[t]||0)+VQ;
  save(); renderAll();
  if(typeof renderPK==="function") renderPK();
}

// b：用特权抵掉的题数（只算达标，不算正确率）
window.dayStat=function(d,k){
  const c=(d.days||{})[k]||0,ok=(d.daysOk||{})[k]||0,b=(d.vouchUsed||{})[k]||0;
  return {c,ok,b,p:c?ok/c:0,g:d.goal||MIN};
};
window.judge=function(a,b){
  const qa=a.c+(a.b||0)>=(a.g||MIN),qb=b.c+(b.b||0)>=(b.g||MIN);
  if(qa&&qb){
    if(a.p!==b.p) return {w:a.p>b.p?0:1};
    if(a.c!==b.c) return {w:a.c>b.c?0:1};
    return {w:-1};
  }
  if(qa) return {w:0};
  if(qb) return {w:1};
  return {w:-1,none:true};
};
window.statusText=function(d,k){
  if(k<d.start) return {txt:"—",cls:""};
  const x=dayStat(d,k);
  if(x.c===0) return {txt:"😴 "+lazyMsg(lazyDays(d,k)),cls:"lazy"};
  if(x.c+x.b<x.g) return {txt:`${pct(x)}%（${x.c}/${x.g}题）· 未达标`,cls:"miss"};
  return {txt:`${pct(x)}%（${x.c}题${x.b?"＋特权"+x.b+"题":""}）`,cls:"okd"};
};

window.renderPK=function(){
  vouchCheck();
  const t=today(),y=addDays(t,-1);

  const D=PROFILES.map(p=>(p.id===pid&&S&&S.days)?S:getData(p.id));
  const first=D.map(d=>d.start).sort()[0];
  const now=D.map(d=>dayStat(d,t));
  const jn=judge(now[0],now[1]);
  let h=`<h3 style="margin-top:0">今日PK（${md(t)}）· 比正确率</h3>
    <div class="muted">每个人完成自己的每日目标就算达标（${esc(PROFILES[0].name)} ${now[0].g} 题，${esc(PROFILES[1].name)} ${now[1].g} 题），达标的人比正确率。每天晚上12点出结果。</div>`;
  now.forEach((x,i)=>{
    const d=D[i],lz=y>=d.start?lazyDays(d,y):0,tot=x.c+x.b;
    let st;
    if(x.c===0) st=lz>0?`今天还没开始 · 已经连续偷懒 ${lz} 天了，快回来！`:"今天还没开始";
    else if(tot<x.g) st=`还差 ${x.g-tot} 题达标`;
    else st=x.b?`已达标 ✓（用特权抵了 ${x.b} 题）`:"已达标 ✓";
    // 特权（只有月月有，只能自己用）
    let vh="";
    if(PROFILES[i].id==="yueyue"||(d.vouch||0)>0){
      const v=vouchState(d,t),mine=PROFILES[i].id===pid;
      if(d.vGot===t) vh+=`<div class="celebrate">🎫 昨天达标而且正确率超过 90%，获得新特权！</div>`;
      if(mine&&v.can) vh+=`<div class="btns"><button class="btn" onclick="useVouch()">🎫 使用特权（抵 ${VQ} 题）· 还有 ${v.n} 张</button></div>`;
      else if(v.n&&v.left>0&&x.c<v.half) vh+=`<div class="muted">🎫 特权 ${v.n} 张（今天做到 ${v.half} 题后可以使用）</div>`;
      else if(v.n) vh+=`<div class="muted">🎫 特权 ${v.n} 张</div>`;
    }
    h+=`<div class="pkrow">
      <div class="pkname"><span>${jn.w===i?'<span class="crown">♛ </span>':""}${esc(PROFILES[i].name)}</span><span>${x.c}${x.b?"＋"+x.b:""}/${x.g} 题 · 正确率 ${x.c?pct(x)+"%":"—"}</span></div>
      <div class="pkbar"><div class="p${i}" style="width:${Math.min(100,tot/x.g*100)}%"></div></div>
      <div class="muted">${st}</div>${vh}</div>`;
  });
  let msg;
  if(now[0].c===0&&now[1].c===0) msg="今天的PK还没开始，谁先来？";
  else if(jn.none) msg="还没有人完成每日目标，先达标才有资格比正确率！";
  else if(jn.w===-1) msg="两个人正确率和题数都一样，平手！";
  else msg=`${esc(PROFILES[jn.w].name)} 暂时领先！`;
  h+=`<div class="pkmsg">${msg}</div>`;

  if(y>=first){
    const ys=D.map(d=>dayStat(d,y)),jy=judge(ys[0],ys[1]);
    h+=`<div class="yest"><b>昨日结果（${md(y)}）：</b>${jy.w>=0?"♛ "+esc(PROFILES[jy.w].name)+" 获胜！":jy.none?"两个人都没达标，无人获胜。":"平局！"}`+
      D.map((d,i)=>`<div>${esc(PROFILES[i].name)}：${statusText(d,y).txt}</div>`).join("")+`</div>`;
  }
  // 每日战绩：只看最近 7 天
  const wins=[0,0,0],rows=[];
  let k=addDays(t,-7);
  if(k<first) k=first;
  while(k<t){
    const s=D.map(d=>dayStat(d,k)),r=judge(s[0],s[1]);
    if(r.w>=0) wins[r.w]++; else if(!r.none) wins[2]++;
    rows.push({k,r});
    k=addDays(k,1);
  }
  const lead=wins[0]===wins[1]?"两个人打平":`${esc(PROFILES[wins[0]>wins[1]?0:1].name)} 领先`;
  h+=`<h3>每日战绩（最近 7 天）</h3><div class="pkmsg">${esc(PROFILES[0].name)} 胜 <b>${wins[0]}</b> 场 ｜ ${esc(PROFILES[1].name)} 胜 <b>${wins[1]}</b> 场 ｜ 平局 ${wins[2]} 场　·　${lead}</div>`;
  if(rows.length){
    h+=`<table style="margin-top:8px"><tr><th>日期</th><th>${esc(PROFILES[0].name)}</th><th>${esc(PROFILES[1].name)}</th><th>结果</th></tr>`;
    rows.reverse().forEach(x=>{
      h+=`<tr><td>${md(x.k)}</td>`+D.map(d=>{const s=statusText(d,x.k);return `<td class="${s.cls}">${s.txt}</td>`;}).join("")+
        `<td>${x.r.w>=0?"♛ "+esc(PROFILES[x.r.w].name):x.r.none?"无人达标":"平局"}</td></tr>`;
    });
    h+=`</table>`;
  } else h+=`<div class="muted" style="margin-top:6px">从明天开始，每天的结果都会记录在这里。</div>`;
  $("pk").innerHTML=h;
  if(typeof renderTravel==="function") renderTravel();
};


const _renderDashBeforePath=window.renderDash;
window.renderDash=function(){
  _renderDashBeforePath();
  const p=isPath();
  if(p){
    const sel=document.querySelector('#dash select[onchange^="setGoal"]');
      if(sel) sel.innerHTML=[15,20,25,30,40,50,60,75,100].map(x=>`<option value="${x}" ${x===S.goal?"selected":""}>${x}题</option>`).join("");
  }
  let h=`<div class="lmode"><span>学习模式：</span>
    <select onchange="setLMode(this.value)">
      <option value="path" ${p?"selected":""}>🌱 闯关（按《大家的日语》顺序，学会一关考一关）</option>
      <option value="adv" ${!p?"selected":""}>🚀 进阶（各种题型随机混合）</option>
    </select></div>`;

  if(p){
    const c=pcfg(),s=curStage(),st=stOf(s),sk=skillsOf(s);
    const good=sk.filter(k=>mOf(k)>=4).length,due=wrDue().length,all=P().wr.length;
    let status=st.passed?"✓ 这一关已经通关，现在是复习":`掌握 ${good}/${sk.length} 个知识点${good===sk.length?" · 可以参加测试了":""}`;
    status+=` ｜ 最好测试成绩 ${st.tries?Math.round(st.best*100)+"%":"还没考"}`;
    status+=` ｜ 错题复习：今天 ${due} 题（计划里共 ${all} 题）`;
    const nx=STAGES[s+1];
    let lock="";
    if(nx&&!unlocked(s+1)){
      lock=st.passed
        ?`<div class="muted">🔒 下一关「${nx.n}」是${stLabel(s+1)}的内容。课本学到那里后，在上面「课本进度」里选一下就能开始。</div>`
        :`<div class="muted">🔒 测试达到 90% 才能解锁下一关「${nx.n}」。测试随时可以考，每次题目都不一样。</div>`;
    }
    const sklist=STAGES[s].items.map(i=>`<div class="pitem">${PATH[i].n}：`+
      [1,2,3].filter(g=>sk.indexOf(PATH[i].id+"|"+g)>=0).map(g=>`${GN[g]} ${dots(mOf(PATH[i].id+"|"+g))}`).join("　")+`</div>`).join("");
    h+=`<div class="pathbox">
      <div class="pcfg">
        <label>课本进度：<select onchange="setPcfg('lesson',this.value)">${Array.from({length:51},(x,k)=>k+1).map(n=>`<option value="${n}" ${n===c.lesson?"selected":""}>${n===51?"初级学完（TRY N3）":"第 "+n+" 课"}</option>`).join("")}</select></label>
        <label>当前关卡：<select onchange="setPItem(this.value)">${STAGES.map((x,k)=>`<option value="${k}" ${k===s?"selected":""} ${unlocked(k)?"":"disabled"}>${stOf(k).passed?"✅ ":unlocked(k)?"":"🔒 "}${k+1}. ${x.n}（${stLabel(k)}）</option>`).join("")}</select></label>
      </div>
      <b>当前关卡 ${s+1}/${STAGES.length}：「${STAGES[s].n}」（${stLabel(s)}）</b><br>${status}
      <div class="barw"><div style="width:${sk.length?good/sk.length*100:0}%"></div></div>
      ${sklist}
      <div class="btns"><button class="btn" onclick="pathTest(${s})">📝 参加测试（${TN} 题）</button></div>
      ${lock}
      <details><summary>查看全部关卡</summary>${STAGES.map((x,k)=>{
        const y=stOf(k);
        const icon=y.passed?"✅":k===s?"▶️":unlocked(k)?"⬜":"🔒";
        return `<div class="pitem"${unlocked(k)?` style="cursor:pointer" onclick="setPItem(${k})"`:""}>${icon} ${k+1}. ${x.n}（${stLabel(k)}）${y.tries?` 最好 ${Math.round(y.best*100)}%`:""}</div>`;
      }).join("")}</details></div>`;
  }
  $("dash").insertAdjacentHTML("beforeend",h);

};

document.body.insertAdjacentHTML("beforeend",`<div id="nextbar" class="nextbar hidden"><button class="btn main" id="nextbtn" onclick="stickyNext()">下一题 →</button></div>`);
function showBar(label){
  $("nextbtn").textContent=label||"下一题 →";
  $("nextbar").classList.remove("hidden");
}
function hideBar(){const b=$("nextbar");if(b) b.classList.add("hidden");}
function scrollQ(){const q=$("q");if(q&&!setup) q.scrollIntoView({behavior:"smooth",block:"start"});}
function stickyNext(){
  if(PT) return ptestNext();
  hideBar();
  if(cur&&cur.type==="pchoice") return newQuestion();
  next();
}

const _finishBeforeBar=window.finish;
window.finish=function(ok,body,cheers){
  // 闯关的题：记下这道题有没有错过
  if(cur&&cur.pathQ&&PLAST&&!PLAST.done){PLAST.seen=true;if(!ok) PLAST.bad=true;}
  _finishBeforeBar(ok,body,cheers);
  showBar(nextLabel()+" →");
  const r=$("res");
  if(r) r.scrollIntoView({behavior:"smooth",block:"start"});
};
const _showChainBeforeBar=window.showChain;
window.showChain=function(){
  hideBar();
  _showChainBeforeBar();
  scrollQ();
};
const _retryBeforeBar=window.retry;

window.retry=function(){
  hideBar();
  _retryBeforeBar();
};
const _nqBeforeBar=window.newQuestion;
window.newQuestion=function(){
  hideBar();
  PT=null;
  const r=_nqBeforeBar();
  scrollQ();
  return r;
};
