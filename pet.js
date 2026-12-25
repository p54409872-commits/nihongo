// pet.js — 🐾 宠物（第 1 步）：领养、吃饭、心情、睡前故事、夸夸、互相指挥
(function(){
const FEED=5,GROW=10,STORY_N=3;   // 5 题吃饱；陪满 10 天长 1 岁；每天第一个故事算 3 题
const KINDS={turtle:"王八",shiba:"柴犬",cat:"猫",rabbit:"兔子",capy:"水豚",penguin:"企鹅"};
const ACTS=[
 {re:/ジャンプ|じゃんぷ|はね|とび|とん|跳|飛/,c:"jump",ja:"ジャンプしています",b:"ジャンプします",zh:"跳",e:"⬆️"},
 {re:/まわ|回/,c:"spin",ja:"まわっています",b:"まわります",zh:"转圈",e:"🌀"},
 {re:/おど|踊|ダンス/,c:"dance",ja:"おどっています",b:"おどります",zh:"跳舞",e:"💃"},
 {re:/うた|歌/,c:"dance",ja:"うたっています",b:"うたいます",zh:"唱歌",e:"🎵"},
 {re:/はし|走/,c:"run",ja:"はしっています",b:"はしります",zh:"跑",e:"💨"},
 {re:/ある|歩|さんぽ|散歩/,c:"walk",ja:"さんぽしています",b:"さんぽします",zh:"散步",e:"🌿"},
 {re:/ひっくりかえ|ひっくり返/,c:"flip",ja:"ひっくりかえっています",b:"ひっくりかえります",zh:"翻肚皮",e:"🙃"},
 {re:/かく|隠/,c:"hide",ja:"かくれています",b:"かくれます",zh:"躲起来",e:"🫣"},
 {re:/おじぎ|お辞儀/,c:"bow",ja:"おじぎしています",b:"おじぎします",zh:"鞠躬",e:"🙇"},
 {re:/ふる|振|震/,c:"shake",ja:"てを ふっています",b:"てを ふります",zh:"挥手",e:"👋"},
 {re:/わら|笑/,c:"shake",ja:"わらっています",b:"わらいます",zh:"笑",e:"😆"},

 {re:/な[きいか]|泣/,c:"shake",ja:"ないています",b:"なきます",zh:"哭",e:"😭"},
 {re:/たべ|食/,c:"bow",ja:"たべています",b:"たべます",zh:"吃",e:"🍙"},
 {re:/ね[まるてろ]|寝/,c:"hide",ja:"ねています",b:"ねます",zh:"睡觉",e:"💤"}
];
const PRAISE=["えらいね！","かわいいね！","いい子だね！","だいすきだよ！","きょうも ありがとう！"];
const SENT=["1 句就好","2～3 句","3～4 句","5 句左右","想讲多少讲多少"];
const TOPICS=[
 [["今日の 天気は どうですか","今天天气怎么样",["はれ","くもり","あめ","さむいです","あついです"]],
  ["今日 何を 食べましたか","今天吃了什么",["ごはん","パン","ラーメン","食べました","おいしかったです"]],
  ["今日 何時に 起きましたか","今天几点起床",["７時","９時","に","起きました","ねむいです"]],
  ["今日 どこへ 行きましたか","今天去了哪里",["学校","コンビニ","うち","へ","行きました"]],
  ["今日 何を 飲みましたか","今天喝了什么",["水","お茶","コーヒー","を","飲みました"]]],
 [["今日 何を しましたか","今天做了什么",["勉強しました","仕事を しました","それから","でした"]],
  ["今日は どうでしたか","今天过得怎么样",["楽しかったです","つかれました","忙しかったです","でも"]],
  ["今日 だれに 会いましたか","今天见了谁",["友だち","先生","と","話しました"]],
  ["今日 うれしかった ことは？","今天开心的事",["うれしかったです","から","もらいました"]]],

 [["好きな ものは 何ですか","喜欢的东西",["いちばん","好きです","なぜなら","からです"]],
  ["週末 何を しますか","周末做什么",["〜たいです","いっしょに","つもりです"]],
  ["家族の 話を してください","讲讲家人",["母","父","姉","妹","やさしいです"]],
  ["友だちは どんな 人ですか","朋友是怎样的人",["おもしろい","いつも","ことが あります"]]],
 [["子どもの とき、どんな 子でしたか","小时候是怎样的孩子",["とき","よく","あそびました","だったと 思います"]],
  ["いちばん 楽しかった 旅行は？","最开心的旅行",["行った ことが あります","景色","また 行きたいです"]],
  ["最近 困った ことは？","最近烦恼的事",["困っています","どうしたら","がんばります"]],
  ["行って みたい ところは？","想去的地方",["〜て みたい","もし","〜たら"]]],
 [["将来 どんな 仕事が したいですか","将来想做什么工作",["将来","働きたい","ために","になりたい"]],
  ["あなたの 夢は 何ですか","你的梦想",["夢","いつか","叶えたい"]],
  ["１０年後の 自分は？","十年后的自己",["〜と 思います","〜かもしれない","きっと"]],
  ["大切に している ことは？","你珍惜的东西",["大切","気持ち","信じています"]]]
];

let off=0,inbox=[],draft="",sig="",tickN=0,last=null,oc={t:0,d:{},p:""},pick="turtle",nm="";
const $id=x=>document.getElementById(x);

const h=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function ready(){return typeof setup!=="undefined"&&!setup&&typeof S==="object"&&!!S;}
function sv(){if(typeof save==="function") save();}
function other(){return PROFILES.find(p=>p.id!==pid);}
function od(){
  if(oc.p!==pid||Date.now()-oc.t>5000){
    let d={};
    try{const o=other();d=(o&&getData(o.id))||{};}catch(e){}
    oc={t:Date.now(),d,p:pid};
  }
  return oc.d;
}
function diff(a,b){return Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/864e5);}
function mkSum(d){return Object.values(d.mkd||{}).reduce((a,r)=>a+(r.n||0),0);}
function care(){const p=S.pet,t=today();p.care=p.care||{};return p.care[t]||(p.care[t]={});}
function careOf(d,k){return ((d.pet&&d.pet.care)||{})[k]||{};}

function cnt(){
  const t=today(),m=S.pet.mk0;
  return ((S.days||{})[t]||0)+(m&&m.t===t?Math.max(0,mkSum(S)-m.v):0);
}
function fedOn(d,k){const m=(d.mkd||{})[k];return !!(careOf(d,k).f||((d.days||{})[k]||0)>=FEED||(m&&m.done));}
function hungry(d){
  const t=today();
  for(let i=0;i<99;i++){const k=addDays(t,-i);if(k<d.pet.born) return i;if(fedOn(d,k)) return i;}
  return 99;
}
function careDays(d){return Object.values(d.pet.care||{}).filter(x=>x.f||x.s).length;}
function age(d){return Math.floor(careDays(d)/GROW);}
function lvl(a){return a<=1?0:a<=3?1:a<=5?2:a<=8?3:4;}
function mood(d){const c=careOf(d,today());if(c.s&&c.p) return "sleep";const n=hungry(d);return n===0?"happy":n>=3?"sad":"ok";}
function status(d){
  const m=mood(d),n=hungry(d);

  if(m==="sleep") return "😴 听完故事睡着了";
  if(n===0) return "😊 吃饱了，很开心";
  if(n===1) return "🍚 今天还没吃饭";
  if(n===2) return "🥺 昨天没吃饭，肚子饿了";
  if(n<5) return "😢 "+(n-1)+" 天没吃饭，不开心";
  return "😞 "+(n-1)+" 天没吃饭，没力气了，在等你";
}
function topic(){const L=TOPICS[lvl(age(S))];return L[(diff("2026-01-01",today())+off)%L.length];}

// ===== 画宠物 =====
function svg(k,m){
  const C={turtle:["#93cc7e","#5c9a4c"],shiba:["#eba85f","#c9803a"],cat:["#bdbac7","#8d8a99"],rabbit:["#fbf4ef","#dcc6bc"],capy:["#bd8f63","#93683f"],penguin:["#4f6080","#34425c"]}[k]||["#ccc","#999"];
  const a=C[0],b=C[1],st=`stroke="${b}" stroke-width="2"`;
  let back="",mid="",nose=`<ellipse cx="60" cy="55" rx="3.5" ry="2.5" fill="#4a3a35"/>`;
  if(k==="turtle"){
    back=`<ellipse cx="60" cy="84" rx="42" ry="29" fill="#7a9a4a" stroke="#55702f" stroke-width="3"/><path d="M26 76l12 10-8 14M94 76l-12 10 8 14" fill="none" stroke="#55702f" stroke-width="2.5"/>`;

    nose=`<circle cx="57" cy="54" r="1.2" fill="#3f6b33"/><circle cx="63" cy="54" r="1.2" fill="#3f6b33"/>`;
  }
  if(k==="shiba"||k==="cat") back=`<path d="M35 36l3-25 19 14zM85 36l-3-25-19 14z" fill="${a}" ${st}/>`;
  if(k==="rabbit") back=`<ellipse cx="47" cy="17" rx="8" ry="20" fill="${a}" ${st}/><ellipse cx="73" cy="17" rx="8" ry="20" fill="${a}" ${st}/><ellipse cx="47" cy="19" rx="3.5" ry="13" fill="#f6c1c4"/><ellipse cx="73" cy="19" rx="3.5" ry="13" fill="#f6c1c4"/>`;
  if(k==="capy"){back=`<circle cx="38" cy="27" r="7" fill="${b}"/><circle cx="82" cy="27" r="7" fill="${b}"/>`;mid=`<rect x="43" y="48" width="34" height="23" rx="11" fill="${b}" opacity=".55"/>`;}
  if(k==="shiba") mid=`<ellipse cx="60" cy="60" rx="17" ry="12" fill="#fff6ea"/>`;
  if(k==="cat") mid=`<path d="M30 54h13M30 60l13-2M90 54H77M90 60l-13-2" stroke="${b}" stroke-width="1.5"/>`;
  if(k==="penguin"){mid=`<ellipse cx="60" cy="53" rx="20" ry="18" fill="#fff"/>`;nose=`<path d="M54 53h12l-6 7z" fill="#f2a33a"/>`;}
  const belly=k==="turtle"?"#f3e7b5":k==="capy"?"#d3ab82":"#fff8f0";
  const eye=m==="sleep"?`<path d="M45 47q5 4 10 0M65 47q5 4 10 0" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>`
    :m==="happy"?`<path d="M45 49q5-7 10 0M65 49q5-7 10 0" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>`
    :`<circle cx="50" cy="47" r="3.5" fill="#333"/><circle cx="70" cy="47" r="3.5" fill="#333"/><circle cx="51" cy="46" r="1.2" fill="#fff"/><circle cx="71" cy="46" r="1.2" fill="#fff"/>`;
  const mouth=k==="penguin"?"":m==="sad"?`<path d="M54 65q6-5 12 0" fill="none" stroke="#4a3a35" stroke-width="2" stroke-linecap="round"/>`:`<path d="M53 60q7 7 14 0" fill="none" stroke="#4a3a35" stroke-width="2" stroke-linecap="round"/>`;
  return `<svg viewBox="0 -6 120 126" width="100%" height="100%" aria-hidden="true">${back}
   <ellipse cx="46" cy="109" rx="11" ry="6" fill="${k==="penguin"?"#f2a33a":b}"/><ellipse cx="74" cy="109" rx="11" ry="6" fill="${k==="penguin"?"#f2a33a":b}"/>
   <ellipse cx="60" cy="87" rx="29" ry="23" fill="${a}" ${st}/><ellipse cx="60" cy="90" rx="18" ry="16" fill="${belly}"/>

   <circle cx="60" cy="48" r="28" fill="${a}" ${st}/>${mid}${nose}${eye}${mouth}
   <circle cx="42" cy="56" r="4" fill="#f5a3a3" opacity=".6"/><circle cx="78" cy="56" r="4" fill="#f5a3a3" opacity=".6"/>
   ${m==="sad"?`<path d="M74 52q5 8 0 10q-5-2 0-10" fill="#7ec3ee"/>`:""}${m==="sleep"?`<text x="88" y="24" font-size="18" fill="#6c86b5">Z</text>`:""}</svg>`;
}

document.head.insertAdjacentHTML("beforeend",`<style>
#pt-box{background:#fffaf0;border:1px solid #f0dfbd;border-radius:14px;padding:12px;margin-bottom:14px;font-size:14px}
#pt-box input,#pt-box textarea,#pt-box select{font-size:16px;border:1px solid #ddd;border-radius:8px;padding:8px;box-sizing:border-box;background:#fff;color:#222}
#pt-box textarea{width:100%;min-height:84px;margin:8px 0}
.pt-stage{display:flex;justify-content:space-around;gap:8px;background:#eaf6e4;border-radius:12px;padding:26px 6px 8px;margin:8px 0;overflow:hidden}
.pt-one{flex:1;text-align:center;position:relative;min-width:0}
.pt-an{width:112px;height:116px;margin:0 auto}
.pt-say{position:absolute;top:-22px;left:50%;transform:translateX(-50%);background:#fff;border-radius:10px;padding:2px 8px;font-size:12px;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,.18);z-index:2}
.pt-say:empty{display:none}
.pt-row{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0;align-items:center}
.pt-chip{border:1px solid #e3d3ad;background:#fff;color:#333;border-radius:14px;padding:5px 10px;font-size:13px;cursor:pointer}

.pt-kind{width:92px;border:2px solid #e8dcc0;background:#fff;color:#333;border-radius:12px;padding:6px;cursor:pointer;font-size:13px}
.pt-kind.on{border-color:#1f6b45}.pt-kind:disabled{opacity:.35}
.pt-kind div{width:64px;height:68px;margin:0 auto}
.pt-msg{background:#fff0d6;border-radius:8px;padding:6px 10px;margin:6px 0}
.pt-bk{border-top:1px dashed #e3d3ad;padding:6px 0;white-space:pre-wrap;word-break:break-word}
#pt-mini{position:fixed;left:10px;bottom:84px;z-index:54;width:62px;text-align:center;font-size:12px;cursor:pointer;color:#333}
#pt-mini .pt-an{width:58px;height:60px}
#pt-mini .pt-say{top:-20px;left:0;transform:none}
.pt-jump{animation:ptj .5s ease 4}.pt-spin{animation:pts .8s linear 2}.pt-dance{animation:ptd .5s ease-in-out 5}
.pt-walk{animation:ptw 2.4s ease-in-out}.pt-run{animation:ptw 1s ease-in-out 2}.pt-flip{animation:ptf 2.4s ease}
.pt-hide{animation:pth 2.4s ease}.pt-bow{animation:ptb .8s ease 3}.pt-shake{animation:ptk .3s ease 8}
@keyframes ptj{50%{transform:translateY(-22px)}}
@keyframes pts{to{transform:rotate(360deg)}}
@keyframes ptd{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
@keyframes ptw{25%{transform:translateX(-26px)}75%{transform:translateX(26px)}}
@keyframes ptf{20%,80%{transform:rotate(180deg)}}

@keyframes pth{25%,75%{transform:scale(.45) translateY(60px)}}
@keyframes ptb{50%{transform:scaleY(.8) translateY(14px)}}
@keyframes ptk{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
</style>`);

function anim(el,say,cls,txt){
  if(!el) return;
  el.className="pt-an";void el.offsetWidth;el.className="pt-an pt-"+cls;
  if(say) say.textContent=txt||"";
  clearTimeout(el._t);
  el._t=setTimeout(()=>{el.className="pt-an";if(say) say.textContent="";},2800);
}
function play(w,cls,txt){anim($id("pt-a-"+w),$id("pt-s-"+w),cls,txt);}
function mini(cls,txt){anim($id("pt-ma"),$id("pt-ms"),cls,txt);}
function findAct(x){const s=x.replace(/[\s　。、！!？?]/g,"");return ACTS.findIndex(a=>a.re.test(s));}
function msg(x){const e=$id("pt-m");if(e) e.innerHTML=x?`<div class="pt-msg">${x}</div>`:"";}


// ===== 操作 =====
window.petPick=function(k){pick=k;const i=$id("pt-nm");if(i) nm=i.value;render();};
window.petAdopt=function(){
  const n=(($id("pt-nm")||{}).value||"").trim().slice(0,12);
  if(!n){msg("先给它取个名字吧。");return;}
  if((S.petGone||[]).includes(pick)) return;
  S.pet={k:pick,name:n,born:today(),care:{},book:[],seen:0};
  sv();render();play("me","jump","よろしくね！");
  if(typeof confetti==="function") confetti();
};
window.petDo=function(i){
  const inp=$id("pt-cmd"),x=i===undefined?(inp?inp.value.trim():""):ACTS[i].b;
  if(!x) return;
  const n=i===undefined?findAct(x):i,to=($id("pt-to")||{}).value||"me",o=other();
  if(n<0){msg("它歪着头看你：这个动作还没学会，试试下面的吧。");return;}

  const d=to==="me"?S:od();
  if(!d.pet) return;
  play(to,ACTS[n].c,ACTS[n].e+" "+ACTS[n].ja);
  if(to==="her"){
    S.petCmd=(S.petCmd||[]).concat({id:Date.now(),to:o.id,a:n,x:x.slice(0,30)}).slice(-20);
    sv();msg(`${h(o.name)}下次打开就能看到：${h(d.pet.name)}が ${ACTS[n].ja}`);
  }else msg("");
  if(inp) inp.value="";
};
window.petSnack=function(){
  const o=other(),t=today(),d=od();
  if(!d.pet) return;
  if(S.petSn===t){msg("今天已经喂过零食了，明天再来。");return;}
  S.petSn=t;
  S.petCmd=(S.petCmd||[]).concat({id:Date.now(),to:o.id,a:-1}).slice(-20);
  sv();play("her","bow","🍪 おいしい！");msg(`给 ${h(d.pet.name)} 喂了零食。正餐还是要${h(o.name)}自己做题来喂。`);

};
window.petTopic=function(){const e=$id("pt-tx");if(e) draft=e.value;off++;render();};
window.petWord=function(j){const e=$id("pt-tx");if(!e) return;e.value+=topic()[2][j]+" ";draft=e.value;e.focus();};
window.petDraft=function(v){draft=v;};
window.petStory=function(){
  const x=(($id("pt-tx")||{}).value||"").trim();
  if(x.length<2){msg("讲一句就好，夹中文也可以。");return;}
  const c=care(),t=today(),first=!c.s;
  S.pet.book=(S.pet.book||[]).concat({t,q:topic()[0],x:x.slice(0,1000)});
  c.s=1;
  if(first){
    S.days=S.days||{};S.daysOk=S.daysOk||{};
    S.days[t]=(S.days[t]||0)+STORY_N;S.daysOk[t]=(S.daysOk[t]||0)+STORY_N;
    if(last) {last.c+=STORY_N;last.o+=STORY_N;}
  }
  draft="";sv();

  if(typeof renderAll==="function") renderAll();
  if(typeof renderPK==="function") renderPK();
  render();play("me","dance","💛 もっと ききたい！");
};
window.petPraise=function(j){care().p=1;sv();render();play("me","jump","💛 うれしい！");msg(`你说：${PRAISE[j]}　${h(S.pet.name)}：おやすみなさい 🌙`);};

// ===== 画面 =====
function one(w,d,label){
  if(!d.pet) return `<div class="pt-one"><div class="pt-an" style="font-size:54px;line-height:116px">🥚</div><b>${h(label)}</b><div class="muted">还没领宠物</div></div>`;
  return `<div class="pt-one"><div class="pt-say" id="pt-s-${w}"></div><div class="pt-an" id="pt-a-${w}">${svg(d.pet.k,mood(d))}</div><b>${h(d.pet.name)}</b> <span class="muted">${age(d)} 岁 · ${h(label)}</span><div>${status(d)}</div></div>`;
}
function book(d){
  const b=(d.pet&&d.pet.book)||[];
  return b.length?b.slice(-30).reverse().map(x=>`<div class="pt-bk"><span class="muted">${h(x.t.slice(5))} ${h(x.q)}</span>\n${h(x.x)}</div>`).join(""):`<div class="muted">还没有故事。</div>`;
}
function mkSig(){

  const d=od();
  return [pid,today(),JSON.stringify(S.pet||0),JSON.stringify(d.pet||0),S.pet?cnt()+"/"+hungry(S):"",d.pet?hungry(d):"",inbox.length].join("|");
}
function render(){
  const box=$id("pt-box");if(!box) return;
  const o=other(),d=od(),gone=S.petGone||[];
  let s="";
  if(!S.pet){
    s=`<b>🐾 领一只宠物</b><div class="muted">每天做 ${FEED} 题喂它，睡前用日语给它讲故事，它会慢慢长大。</div><div class="pt-row">`+
      Object.keys(KINDS).map(k=>`<button class="pt-kind${k===pick?" on":""}" ${gone.includes(k)?"disabled":""} onclick="petPick('${k}')"><div>${svg(k,"ok")}</div>${KINDS[k]}</button>`).join("")+
      `</div><div class="pt-row"><input id="pt-nm" maxlength="12" placeholder="给它取个名字" value="${h(nm)}"><button class="btn main" onclick="petAdopt()">就选它</button></div><div id="pt-m"></div>`;
  }else{
    const c=careOf(S,today()),n=cnt(),tp=topic();
    s=`<b>🐾 宠物</b> <span class="muted">${n>=FEED?"今天吃饱了":`再做 ${FEED-n} 题就吃饱`} · 再陪 ${GROW-careDays(S)%GROW} 天长一岁</span>`+
      inbox.map(x=>`<div class="pt-msg">${x}</div>`).join("")+
      `<div class="pt-stage">${one("me",S,"我的")}${o?one("her",d,o.name):""}</div>

      <div class="pt-row"><select id="pt-to"><option value="me">我的</option>${d.pet?`<option value="her">${h(o.name)}的</option>`:""}</select>
      <input id="pt-cmd" style="flex:1;min-width:130px" placeholder="用日语说个动作" onkeydown="if(event.key==='Enter'&&!event.isComposing)petDo()"><button class="btn" onclick="petDo()">やって！</button></div>
      <div class="pt-row">${ACTS.map((a,i)=>`<button class="pt-chip" onclick="petDo(${i})">${a.b}（${a.zh}）</button>`).join("")}${d.pet?`<button class="pt-chip" onclick="petSnack()">🍪 喂${h(o.name)}的宠物</button>`:""}</div><div id="pt-m"></div>`;
    if(c.s&&!c.p) s+=`<div class="pt-msg"><b>故事听完了，夸夸它吧</b><div class="pt-row">${PRAISE.map((x,j)=>`<button class="pt-chip" onclick="petPraise(${j})">${x}</button>`).join("")}</div></div>`;
    s+=`<details ${c.s?"":"open"}><summary><b>🌙 睡前故事</b>${c.s?"（今天讲过了，还可以再讲）":""}</summary>
      <div style="margin-top:6px"><b>${tp[0]}</b><div class="muted">${tp[1]} · ${SENT[lvl(age(S))]} · 不判断对错，夹中文也可以</div></div>
      <div class="pt-row">${tp[2].map((w,j)=>`<button class="pt-chip" onclick="petWord(${j})">${w}</button>`).join("")}</div>
      <textarea id="pt-tx" maxlength="1000" oninput="petDraft(this.value)" placeholder="きょうは…">${h(draft)}</textarea>
      <div class="pt-row"><button class="btn main" onclick="petStory()">讲给它听</button><button class="btn" onclick="petTopic()">换个主题</button></div></details>
      <details><summary>📖 睡前故事本（两个人都能看）</summary><b>我的</b>${book(S)}${d.pet?`<b>${h(o.name)}的</b>${book(d)}`:""}</details>`;
  }
  box.innerHTML=s;
  let m=$id("pt-mini");
  if(!S.pet){if(m) m.remove();}
  else{
    if(!m){m=document.createElement("div");m.id="pt-mini";m.onclick=()=>$id("pt-box").scrollIntoView({behavior:"smooth",block:"start"});document.body.appendChild(m);}

    m.innerHTML=`<div class="pt-say" id="pt-ms"></div><div class="pt-an" id="pt-ma">${svg(S.pet.k,mood(S))}</div>${cnt()>=FEED?"🍚 饱":"🍚 "+cnt()+"/"+FEED}`;
  }
  sig=mkSig();
}

// ===== 收对方发来的指令 =====
function receive(){
  if(!S.pet) return;
  const o=other(),L=((od().petCmd)||[]).filter(x=>x.to===pid&&x.id>(S.pet.seen||0));
  if(!L.length) return;
  S.pet.seen=Math.max(...L.map(x=>x.id));sv();
  inbox=L.slice(-5).map(x=>ACTS[x.a]?`${ACTS[x.a].e} ${h(o.name)}说「${h(x.x)}」：${h(S.pet.name)}が ${ACTS[x.a].ja}`:`🍪 ${h(o.name)}给 ${h(S.pet.name)} 喂了零食`);
  render();
  const z=ACTS[L[L.length-1].a];
  setTimeout(()=>play("me",z?z.c:"bow",z?z.e+" "+z.ja:"🍪 おいしい！"),600);
}


// ===== 定时检查 =====
let who="";
setInterval(function(){
  try{
    if(!ready()){["pt-mini","pt-box"].forEach(x=>{const e=$id(x);if(e) e.remove();});return;}
    if(who!==pid){who=pid;inbox=[];draft="";last=null;sig="";}
    if(!$id("pt-box")){
      const q=$id("q");if(!q) return;
      const b=document.createElement("div");b.id="pt-box";q.parentNode.insertBefore(b,q);sig="";
    }
    const t=today();
    if(S.pet){
      if(!S.pet.mk0||S.pet.mk0.t!==t) S.pet.mk0={t,v:mkSum(S)};
      const c=cnt(),ok=((S.daysOk||{})[t]||0),old=last;
      last={t,c,o:ok};

      if(c>=FEED&&!careOf(S,t).f){care().f=1;sv();render();play("me","bow","🍚 おいしい！");mini("jump","🍚 おなか いっぱい！");}
      else if(old&&old.t===t&&c>old.c){
        const good=ok>old.o;
        if(!typing()) render();
        mini(good?"jump":"shake",good?"いいね！":"ドンマイ！");
      }
      if(tickN++%8===0&&!typing()) receive();
    }
    if(!typing()&&sig!==mkSig()) render();
  }catch(e){console.error(e);}
},700);
function typing(){const a=document.activeElement,b=$id("pt-box");return !!(a&&b&&b.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName));}
})();
