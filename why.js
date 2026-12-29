const FIX_SIMPLE=[
  {w:"「来れます」是口语里把「ら」省掉的说法，意思也是“能来”，日常会听到，但不是标准日语，考试和正式场合算错。",r:"「来られます」是「来る」标准的可能形，意思是“能来”。用在：问别人能不能来，尤其在公司、对客人、写邮件等正式场合。"},
  {w:"「見れます」是省掉「ら」的口语说法，意思也是“能看”，但不是标准形式。",r:"「見られます」是标准的“能看”。用在：介绍在哪里能看到，比如“这部电影在网上能看”，正式场合都用这个。"},
  {w:"「書かれました」意思是“被（人）写了”，只是普通的被动，没有“被逼着写”的意思。",r:"「書かされました」意思是“被逼着写了”。用在：说被别人要求做不想做的事，比如“被老师罚写作文”“被上司逼着写报告”。"},
  {w:"「開けています」意思是“（某人）正在打开”，是人的动作，不能用来说窗户自己的状态。",r:"「開いています」意思是“（窗户）开着”。用在：说东西现在的状态，比如“门开着”“店开着（营业中）”。"},
  {w:"「始まりましょう」不是正确的日语。「始まる」是“（事情）自己开始”，不能用来邀请别人一起做。",r:"「始めましょう」意思是“（我们）开始吧”。用在：主持会议、上课时说“那我们开始吧”。"},
  {w:"「あげました」意思是“（我）给了别人”，方向反了，句子说的是朋友给我。",r:"「くれました」意思是“（别人）给了我”。用在：说别人送你东西、帮你做事，比如“朋友送了我礼物”。"},
  {w:"「会いて」不是正确的日语，て形变错了。",r:"「会って」是「会う」的て形，用来接下一个动作：“见了面，然后聊了天”。用在：按顺序讲做过的几件事。"},
  {w:"「急ぎて」不是正确的日语，て形变错了。",r:"「急いで」意思是“急忙地、赶快”。用在：“急急忙忙去了车站”“请快一点（急いでください）”。"},
  {w:"「起きなかったらなりません」不是日语的说法。「なかったら」是“如果没起来的话”，和「なりません」接不上。",r:"「起きなければなりません」意思是“必须起床”。用在：说必须做的事，比如“明天必须早起”“必须交报告”。"},
  {w:"「しませんでした」意思是“（那时）没做”，是过去已经结束的事，和「まだ」（还）放在一起不自然。",r:"「していません」意思是“（到现在）还没做”。用在：“作业还没做”“邮件还没回”这种之后还会做的事。"},
  {w:"「行けます」意思是“部长能去”，只是在说能力，对上级没有表示尊敬。",r:"「行かれます」是对上级的尊敬说法，意思是“部长要去”。用在：在公司说上司、客户的行动。更礼貌可以说「いらっしゃいます」。"},
  {w:"「食べさせられました」意思是“我被逼着吃了”，变成自己被迫吃，和句子意思相反。",r:"「食べさせました」意思是“（我）让孩子吃了”。用在：父母让孩子做事、上司让下属做事。"},
  {w:"「足りるない」不是正确的日语，否定形变错了。",r:"「足りない」意思是“不够”。用在：“钱不够”“时间不够”“人手不够”。"},
  {w:"「帰るの時」不是正确的日语，动词后面不用加「の」再接「時」。",r:"「帰る時」意思是“回去的时候”。用在：“回家的时候请打电话”“下班的时候”。"},
  {w:"「話せるようにしました」意思是“我努力让自己能说”，重点在自己的努力，和“自然变得能说”不一样。",r:"「話せるようになりました」意思是“（慢慢地）变得能说了”。用在：说自己的进步，比如“日语变得能说一点了”“会游泳了”。"},
  {w:"「着くと」意思是“一到就（自然会）…”，后面不能接“请…”这种请求。",r:"「着いたら」意思是“到了之后”。用在：“到了请联系我”“做完了请告诉我”这种请求。"},
  {w:"「走るます」不是正确的日语，「走る」是一类动词，不能直接加ます。",r:"「走ります」是“跑步”的礼貌说法。用在：“他每天跑步”这种日常习惯。"},
  {w:"「返さなくてもいいです」意思是“不还也可以”，和句子要说的“必须还”正好相反。",r:"「返さなければなりません」意思是“必须还”。用在：说规定和截止日期，比如“下周之前必须还书”。"}
];

const SCENE={
  masu:"对长辈、同事、陌生人说话这种礼貌场合",
  masen:"礼貌地说“不做”，比如“我不喝酒”",
  mashita:"礼貌地说“做了”，比如汇报“资料已经发了”",
  mashou:"礼貌地邀请别人“一起…吧”",
  msd:"礼貌地说“那时没做”",
  te:"连接下一个动作，或者「〜てください」请别人做事",
  ta:"和朋友、家人说“做了”，或「〜たことがある」说经历",
  nai:"和朋友、家人说“不做”，或「〜ないでください」请别人别做",
  adjPast:"和朋友、家人说“那时没做”",
  adjTe:"「〜なくてもいい」（不必）、「〜なくて」（因为没…）",

  adjBa:"「〜なければならない」说“必须…”",
  tara:"“如果…／…之后”，后面可以接请求，比如“到了请联系我”",
  ba:"“只要…就…”的条件，常用于给建议",
  pot:"说自己或别人“能不能做”",
  pas:"说“被别人…”，或者在公司对上级表示尊敬",
  cau:"“让／叫别人做”，比如上司让下属、父母让孩子",
  cp:"“被逼着做”，比如被上司叫去加班",
  vol:"和朋友说“…吧”，或「〜ようと思う」说自己的打算",
  imp:"很强的命令，一般只在比赛、紧急情况或标志上用",
  teiru:"正在做的事，或持续的状态（住在、结婚了）"
};

document.head.insertAdjacentHTML("beforeend",`<style>
.simple{background:#fff;border:2px solid var(--line);border-radius:10px;padding:12px 14px;margin:10px 0;font-size:16px;line-height:1.9}
.simple div+div{margin-top:6px}
.more{margin-top:10px}
.more summary{font-size:14px;color:var(--accent);cursor:pointer}
#whyai .msg{max-width:100%}
</style>`);


// 用一串变形算出最后的形式，算不出来就返回 null
function formOf(verb,ops){
  try{const r=run(verb,ops);return r&&r.length?r[r.length-1]:null;}catch(e){return null;}
}
function opName(op){return (OPS[op]&&OPS[op].label)||op;}
function simpleWrong(val){
  const {verb,steps}=chain,t=steps[j],pre=chain.ops.slice(0,j+1);
  const hit=f=>f&&(val===f.k||val===f.r);
  if(["i","k"].includes(verb.t)&&t.voice==="pot"&&(val===t.k.replace("られ","れ")||val===t.r.replace("られ","れ")))
    return `你写的「${val}」是口语里省掉「ら」的说法，日常会听到，但不是标准日语，考试和正式场合算错。`;
  if(val===verb.k||val===verb.r) return `你写的「${val}」是原形，还没有变形。`;
  for(let i=0;i<j;i++){
    if(hit(steps[i])){
      if(t.op==="masu") return `你写的「${val}」意思是“${zh(steps[i])}”，是普通的说法。这道题还要再变成礼貌的ます形「${t.k}」。`;
      return `你写的「${val}」意思是“${zh(steps[i])}”，还没变到最后一步，所以不对。`;
    }
  }
  // 礼貌和普通搞反了：要「呼べる」写成了「呼べます」
  const pol=formOf(verb,pre.concat(["masu"]));
  if(t.op!=="masu"&&hit(pol))
    return `你写的「${val}」是「${t.k}」的礼貌说法（ます形），意思也是“${zh(t)}”，这个形式本身是对的。只是这道题要的是普通形「${t.k}」，所以不算对。`;
  for(const v of variants(pre)){
    const l=lastOf(v);
    if(l&&(val===l.k||val===l.r))
      return `你写的「${val}」意思是“${zh(l)}”，和题目要的意思不一样，所以不对。`;
  }
  // 多变了一步
  for(const op of ["masen","mashita","te","ta","nai","teiru"]){
    const f=formOf(verb,pre.concat([op]));
    if(hit(f)) return `你写的「${val}」意思是“${zh(f)}”，这个形式本身是对的，但多变了一步（多加了「${opName(op)}」）。这道题要的是「${t.k}」。`;
  }
  // 是这个动词别的正确形式

  const keys=Object.keys(OPS);
  for(const a of keys){
    const f=formOf(verb,[a]);
    if(hit(f)) return `你写的「${val}」是「${opName(a)}」，意思是“${zh(f)}”，这个形式本身是对的，但这道题要的是「${t.k}」（${opName(t.op)}）。`;
  }
  for(const a of keys) for(const b of keys){
    const f=formOf(verb,[a,b]);
    if(hit(f)) return `你写的「${val}」是「${opName(a)}＋${opName(b)}」，意思是“${zh(f)}”，这个形式本身是对的，但这道题要的是「${t.k}」。`;
  }
const tw=teWrong(val,verb,t);if(tw) return tw;
  if(typeof specDiag==="function"){
    const sp=specDiag(val,j?steps[j-1]:base(verb),t.op,verb);
    if(sp) return `你写的「${val}」不是正确的日语形式：${sp}`;
  }
  return `你写的「${val}」不是这个动词的标准变形，可能有一个字写错了。`;
}
// ===== 详细解析：一、为什么这样变  二、这个形式表示什么  三、放在一起对比  ＋ 记住重点 =====
const IROW={う:"い",く:"き",ぐ:"ぎ",す:"し",つ:"ち",ぬ:"に",ぶ:"び",む:"み",る:"り"};
const AROW={う:"わ",く:"か",ぐ:"が",す:"さ",つ:"た",ぬ:"な",ぶ:"ば",む:"ま",る:"ら"};
const EROW={う:"え",く:"け",ぐ:"げ",す:"せ",つ:"て",ぬ:"ね",ぶ:"べ",む:"め",る:"れ"};
const OROW={う:"お",く:"こ",ぐ:"ご",す:"そ",つ:"と",ぬ:"の",ぶ:"ぼ",む:"も",る:"ろ"};
const TE_END={う:"って",つ:"って",る:"って",む:"んで",ぶ:"んで",ぬ:"んで",く:"いて",ぐ:"いで",す:"して"};
const TE_GRP={"って":"う・つ・る → って","んで":"む・ぶ・ぬ → んで","いて":"く → いて","いで":"ぐ → いで","して":"す → して"};
function vg(v){if(v.k==="来る"||v.r==="くる") return 3;if(/する$/.test(v.k)) return 3;if(v.t==="i") return 2;return 1;}
function gname(v){return ["","一类动词（五段）","二类动词（一段）","三类动词（不规则）"][vg(v)];}
function safeSteps(v,ops){try{const r=run(v,ops);return r&&r.length?r:null;}catch(e){return null;}}
function teRule(v,ta){
  const g=vg(v),e=v.k.slice(-1);
  const T=s=>ta?s.replace(/て/g,"た").replace(/で/g,"だ"):s;
  if(g===3) return v.k==="来る"?T("来る → 来て（きて），要单独记"):T("する → して");
  if(g===2) return T("去掉「る」，加「て」");
  if(v.k==="行く") return T("「行く」是例外：行く → 行って（不是行いて）");
  const end=TE_END[e];
  return end?`以「${e}」结尾：${T(TE_GRP[end])}`:(HINT[ta?"ta":"te"]||"");
}
function ruleOf(v,op){
  const g=vg(v),e=v.k.slice(-1);
  switch(op){
    case "te": return teRule(v,false);
    case "ta": return teRule(v,true);
    case "teiru": return teRule(v,false)+"，再加「いる」";
    case "masu": return g===1?`把最后的「${e}」变成「${IROW[e]||"い段"}」，再加「ます」`:g===2?"去掉「る」，加「ます」":"する → します，来る → 来ます（きます）";
    case "nai": return g===1?`把最后的「${e}」变成「${AROW[e]||"あ段"}」，再加「ない」${e==="う"?"（「う」要变成「わ」）":""}`:g===2?"去掉「る」，加「ない」":"する → しない，来る → 来ない（こない）";
    case "pot": return g===1?`把最后的「${e}」变成「${EROW[e]||"え段"}」，再加「る」`:g===2?"去掉「る」，加「られる」":"する → できる，来る → 来られる（こられる）";
    case "vol": return g===1?`把最后的「${e}」变成「${OROW[e]||"お段"}」，再加「う」`:g===2?"去掉「る」，加「よう」":"する → しよう，来る → 来よう（こよう）";
    case "ba": return g===1?`把最后的「${e}」变成「${EROW[e]||"え段"}」，再加「ば」`:g===2?"去掉「る」，加「れば」":"する → すれば，来る → 来れば（くれば）";
    case "imp": return g===1?`把最后的「${e}」变成「${EROW[e]||"え段"}」`:g===2?"去掉「る」，加「ろ」":"する → しろ，来る → 来い（こい）";
    case "pas": return g===1?`把最后的「${e}」变成「${AROW[e]||"あ段"}」，再加「れる」`:g===2?"去掉「る」，加「られる」":"する → される，来る → 来られる（こられる）";
    case "cau": return g===1?`把最后的「${e}」变成「${AROW[e]||"あ段"}」，再加「せる」`:g===2?"去掉「る」，加「させる」":"する → させる，来る → 来させる（こさせる）";
    case "masen": return "ます → ません";
    case "mashita": return "ます → ました";
    case "msd": return "ません → ませんでした";
    case "mashou": return "ます → ましょう";
    case "tara": return "た形后面加「ら」";
    case "adjPast": return "ない → なかった";
    case "adjBa": return "ない → なければ";
    case "adjTe": return "ない → なくて";
  }
  return HINT[op]||"";
}
// 第 2 步以后：前一个形式都以「る」结尾（〜ている、〜られる、〜させる…），按二类动词变
function stepRule(v,ops,i){
  const op=ops[i];
  if(i>0){
    const R={
      masu:"去掉最后的「る」，加「ます」",
      nai:"去掉最后的「る」，加「ない」",
      ta:"去掉最后的「る」，加「た」",
      te:"去掉最后的「る」，加「て」",
      teiru:"去掉最后的「る」，加「ている」",
      ba:"把最后的「る」变成「れ」，再加「ば」",
      pot:"去掉最后的「る」，加「られる」",
      vol:"去掉最后的「る」，加「よう」",
      imp:"去掉最后的「る」，加「ろ」",
      pas:"去掉最后的「る」，加「られる」",
      cau:"去掉最后的「る」，加「させる」"
    };
    if(R[op]) return R[op];
  }
  return ruleOf(v,op);
}
// 每个形式表示什么（几种意思＋场景例句）
const USES={
  masu:{t:"「〜ます」是礼貌的说法，对长辈、老师、不熟的人用。",u:[["现在或将来要做的事","毎日 日本語を 勉強します。","每天学日语。"],["习惯","毎朝 7時に 起きます。","每天早上 7 点起床。"]]},
  masen:{t:"「〜ません」是「〜ます」的否定。",u:[["不做","お酒を 飲みません。","我不喝酒。"]]},
  mashita:{t:"「〜ました」是礼貌的过去。",u:[["已经做了","昨日 映画を 見ました。","昨天看了电影。"]]},
  msd:{t:"「〜ませんでした」是礼貌的过去否定。",u:[["那时没做","昨日は 学校へ 行きませんでした。","昨天没去学校。"]]},
  mashou:{t:"「〜ましょう」用来邀请别人一起做。",u:[["一起……吧","いっしょに 帰りましょう。","一起回去吧。"],["主动帮忙（〜ましょうか）","荷物を 持ちましょうか。","我帮你拿行李吧？"]]},
  te:{t:"て形自己不是完整的句子，主要用来连接后面的内容。",u:[["先……然后……","朝ご飯を 食べて、学校へ 行きます。","吃完早饭去学校。"],["请别人做（〜てください）","ちょっと 待って ください。","请稍等。"]]},
  teiru:{t:"「〜ている」不能一律翻译成“正在”，要看动词和场景。",u:[["动作正在进行","今 ご飯を 食べて います。","现在正在吃饭。"],["动作的结果一直保持","姉は 結婚して います。","姐姐已经结婚了（现在是已婚）。"],["反复、习惯","毎朝 走って います。","每天早上都跑步。"]]},
  nai:{t:"「〜ない」是普通的否定，和朋友、家人说。",u:[["不做","今日は 行かない。","今天不去。"],["请别人别做（〜ないでください）","ここで 写真を 撮らないで ください。","请不要在这里拍照。"]]},
  ta:{t:"「〜た」是普通的过去，和朋友、家人说。",u:[["做了","もう 食べた。","已经吃了。"],["经历（〜たことがある）","富士山に 登った ことが あります。","爬过富士山。"]]},
  tara:{t:"「〜たら」：如果……／……之后。",u:[["如果","雨が 降ったら、行きません。","如果下雨就不去。"],["……之后（后面可以接请求）","駅に 着いたら、電話して ください。","到车站以后请打电话。"]]},
  pot:{t:"可能形表示“能、会”。",u:[["能力","漢字が 書けます。","会写汉字。"],["条件允许","ここから 富士山が 見られます。","从这里能看到富士山。"]]},
  vol:{t:"意向形：和朋友说“……吧”，或者说自己的打算。",u:[["……吧（普通说法）","いっしょに 行こう。","一起去吧。"],["打算（〜ようと思う）","来年 日本へ 行こうと 思って います。","打算明年去日本。"]]},
  imp:{t:"命令形是很强的命令，平时对人很少用。",u:[["比赛加油、紧急情况","がんばれ！","加油！"],["交通标志","止まれ","停（标志上的字）"]]},
  ba:{t:"ば形表示“只要……就……”。",u:[["条件","薬を 飲めば、治ります。","吃了药就会好。"],["建议（〜ばいい）","先生に 聞けば いいですよ。","问老师就好了。"]]},
  pas:{t:"被动形表示“被……”，也能用来尊敬上级。",u:[["被别人做了什么","先生に ほめられました。","被老师表扬了。"],["尊敬","部長は 何時に 来られますか。","部长几点来？"]]},
  cau:{t:"使役形表示“让、叫别人做”。",u:[["让别人做","母は 子どもに 野菜を 食べさせます。","妈妈让孩子吃蔬菜。"],["请求允许（〜させてください）","ここで 休ませて ください。","请让我在这里休息一下。"]]},
  cp:{t:"使役被动形表示“被逼着做（自己不想做）”。",u:[["被迫","部長に お酒を 飲まされました。","被部长逼着喝了酒。"]]},
  adjBa:{t:"「〜なければ」常用在「〜なければなりません」。",u:[["必须","明日 早く 起きなければ なりません。","明天必须早起。"]]},
  adjTe:{t:"「〜なくて」有两个常见用法。",u:[["不必（〜なくてもいい）","明日は 来なくても いいです。","明天不用来。"],["因为没……","バスが 来なくて、遅れました。","公交车没来，所以迟到了。"]]},
  adjPast:{t:"「〜なかった」是普通的过去否定。",u:[["那时没做","昨日は 何も 食べなかった。","昨天什么都没吃。"]]}
};
function usesOps(pre){
  const out=[];
  for(let i=pre.length-1;i>=0;i--) if(USES[pre[i]]&&out.indexOf(pre[i])<0) out.push(pre[i]);
  return out.filter(o=>o!=="masu"||out.length===1).slice(0,2);
}
// 对比表（闯关模式只列已经学过的形式）
const CMP=[["masu"],["masu","masen"],["masu","mashita"],["masu","masen","msd"],["te"],["teiru"],["teiru","masu"],["nai"],["ta"],["pot"],["vol"],["ba"],["pas"],["cau"]];
function learnedOps(){
  try{
    if(typeof isPath==="function"&&isPath()&&typeof PATH!=="undefined"&&typeof curItem==="function"){
      const s=new Set();PATH.slice(0,curItem()+1).forEach(p=>p.tpl.forEach(t=>t.forEach(o=>s.add(o))));return s;
    }
  }catch(e){}
  return null;
}
document.head.insertAdjacentHTML("beforeend",`<style>
.xp{line-height:1.8}
.xp h4{margin:16px 0 6px;font-size:16px}
.xp-flow{border:1px solid var(--line);border-radius:12px;padding:10px;text-align:center;background:#fafaf7;margin:6px 0}
.xp-f{font-size:17px}
.xp-f.on b{color:var(--accent)}
.xp-arr{font-size:13px;color:#888;margin:2px 0}
.xp-tbl{width:100%;border-collapse:collapse;font-size:14px;margin:6px 0}
.xp-tbl th,.xp-tbl td{border-bottom:1px solid var(--line);padding:5px 6px;text-align:left}
.xp-tbl tr.on td{background:#e8f5ee;font-weight:bold}
.xp-use{margin:8px 0;padding:6px 10px;border-left:3px solid var(--accent);background:#fff}
.xp-use .ja{font-size:16px}
.xp-key{background:#fff8e1;border-radius:10px;padding:8px 12px;margin-top:12px}
</style>`);
function explainHtml(){
  const v=chain.verb,ops=chain.ops,steps=chain.steps,pre=ops.slice(0,j+1),t=steps[j],e=v.k.slice(-1);
  let h=`<div class="xp">`;
  // 一、为什么这样变
  h+=`<h4>一、为什么「${esc(v.k)}」变成「${esc(t.k)}」？</h4>`;
  h+=`<div>「${esc(v.k)}」是${gname(v)}${vg(v)===1?`，以「${esc(e)}」结尾`:""}。</div>`;
  h+=`<div class="xp-flow"><div class="xp-f"><b>${esc(v.k)}</b>${v.r&&v.r!==v.k?`（${esc(v.r)}）`:""}　<span class="muted">${esc(v.zh||"")}</span></div>`;
  steps.slice(0,j+1).forEach((s,i)=>{
    h+=`<div class="xp-arr">↓ ${esc(stepRule(v,ops,i))}</div><div class="xp-f${i===j?" on":""}"><b>${esc(s.k)}</b>${s.r&&s.r!==s.k?`（${esc(s.r)}）`:""}　<span class="muted">${esc(zh(s))}</span></div>`;
  });
  h+=`</div>`;
  const g=vg(v);
  let L=VERBS.filter(x=>x&&x!==v&&x.k&&vg(x)===g&&(g!==1||(x.k.slice(-1)===e&&x.k!=="行く"&&v.k!=="行く")));
  if(typeof PATH_VERBS!=="undefined") L.sort((a,b)=>(PATH_VERBS.indexOf(b.k)>=0)-(PATH_VERBS.indexOf(a.k)>=0));
  const rows=[];
  for(const x of L){if(rows.length>=5) break;const s=safeSteps(x,pre);if(s) rows.push([x,s]);}
  if(rows.length){
    h+=`<div>同样规则的动词：</div><table class="xp-tbl"><tr><th>原形</th>${pre.map(o=>`<th>${esc(OPS[o].label)}</th>`).join("")}</tr>`+
      rows.map(r=>`<tr><td>${esc(r[0].k)}（${esc(r[0].zh||"")}）</td>${r[1].map(s=>`<td>${esc(s.k)}</td>`).join("")}</tr>`).join("")+`</table>`;
  } else if(v.k==="行く") h+=`<div class="muted">「行く」是一类动词里的例外，要单独记。</div>`;
  // 二、表示什么
  const uo=usesOps(pre);
  uo.forEach((o,n)=>{
    const U=USES[o];
    h+=`<h4>${n?"":"二、"}「〜${esc(OPS[o].label)}」表示什么？</h4><div>${esc(U.t)}</div>`+
      U.u.map((u,k)=>`<div class="xp-use"><b>情景${"①②③④"[k]}：${esc(u[0])}</b><div class="ja">${esc(u[1])}<button class="mini" onclick="speak('${esc(u[1]).replace(/'/g,"")}')">朗读</button></div><div class="muted">${esc(u[2])}</div></div>`).join("");
  });
  // 三、放在一起对比
  const lo=learnedOps();
  let list=CMP.filter(c=>!lo||c.every(o=>lo.has(o)));
  if(!list.some(c=>c.join()===pre.join())) list.push(pre);
  const cr=list.map(c=>{const s=safeSteps(v,c);return s?[c,s[s.length-1]]:null;}).filter(Boolean);
  if(cr.length>1){
    h+=`<h4>三、放在一起对比记忆</h4><table class="xp-tbl"><tr><th>日语</th><th>中文</th></tr>`+
      cr.map(r=>`<tr class="${r[0].join()===pre.join()?"on":""}"><td>${esc(r[1].k)}</td><td>${esc(zh(r[1]))}</td></tr>`).join("")+`</table>`;
  }
  // 记住重点
  h+=`<div class="xp-key"><b>📌 记住重点</b><div>① 这一步的规则：${esc(stepRule(v,ops,j))}</div>`+(uo.length?`<div>② ${esc(USES[uo[0]].t)}</div>`:"")+`</div>`;
  return h+`</div>`;
}
// 答错时：看看是不是用错了て形／た形的规则（比如「返す」写成「返って」）
function teWrong(val,v,t){
  if(vg(v)===3) return null;
  for(const ta of [false,true]){
    const fk=formOf(v,[ta?"ta":"te"]);if(!fk) continue;
    for(const kind of ["k","r"]){
      const b=fk[kind],tk=t[kind],dict=kind==="k"?v.k:v.r;
      if(!b||!tk||!dict||tk.indexOf(b)!==0) continue;
      const suf=tk.slice(b.length),stem=dict.slice(0,-1);
      for(const en of ["って","んで","いて","いで","して","て"]){
        const end=ta?en.replace("て","た").replace("で","だ"):en;
        const cand=stem+end+suf;
        if(cand===val&&cand!==tk){
          let used=en==="て"?"二类动词：る → て":TE_GRP[en];
          if(ta) used=used.replace(/て/g,"た").replace(/で/g,"だ");
          return `你写的「${val}」用的是「${used}」的规则。但「${v.k}」是${gname(v)}，${teRule(v,ta)}，所以是「${b}」→「${tk}」。`;
        }
      }
    }
  }
  return null;
}
// ===== 拆步骤讲解：每个假名从哪来、错在哪、怎么检查 =====
document.head.insertAdjacentHTML("beforeend",`<style>
.sp{background:var(--blue-bg);border-radius:10px;padding:12px 14px;margin:10px 0;line-height:1.9}
.sp-s{margin:8px 0}
.sp-w{font-size:19px}
.sp .c0{color:#1f6fb2;font-weight:bold}
.sp .c1{color:#1e8449;font-weight:bold}
.sp .c2{color:#7d3c98;font-weight:bold}
.sp-t{background:#fff;border-radius:8px;padding:8px 10px;margin-top:8px}
</style>`);
const WHY_ROW={masu:IROW,nai:AROW,pas:AROW,cau:AROW,cp:AROW,cpS:AROW,pot:EROW,ba:EROW,imp:EROW,vol:OROW};
const WHY_MEAN={masu:"礼貌",masen:"礼貌地说“不”",mashita:"礼貌地说“做了”",msd:"礼貌地说“那时没做”",mashou:"“一起…吧”",
  te:"连接后面的话",ta:"“做了”",teiru:"“正在做”或“一直保持”",nai:"“不”",tara:"“如果…”或“…之后”",ba:"“如果、只要…”",
  pot:"“能”",pas:"“被…”",cau:"“让…做”",cp:"“被逼着做”",cpS:"“被逼着做”",vol:"“…吧”",imp:"命令",
  adjPast:"“那时没…”",adjBa:"“如果不…”",adjTe:"“不…也”或“因为没…”"};
const WHY_DAN=[
  [IROW,"い段","接「ます」「たい」"],
  [AROW,"あ段","接「ない」、被动「れる」、使役「せる」"],
  [EROW,"え段","用于可能形、ば形、命令形"],
  [OROW,"お段","用于意向形「〜う」"]
];
// 比较变形前后：共同部分、去掉的、新出现的
function whySplit(v,op,i,a,b){
  let n=0;
  while(n<a.length&&n<b.length&&a[n]===b[n]) n++;
  const o={same:a.slice(0,n),cut:a.slice(n),add:b.slice(n),turn:""};
  const row=WHY_ROW[op];
  if(row&&(op==="ba"||(i===0&&vg(v)===1))&&o.cut.length===1&&row[o.cut]&&o.add[0]===row[o.cut]){
    o.turn=o.add[0];o.add=o.add.slice(1);
  }
  return o;
}
// 指出具体错在哪个假名
function whyHints(val){
  const v=chain.verb,ops=chain.ops,t=chain.steps[j],out=[];
  const x=String(val||"").replace(/[\s。．.]/g,"");
  if(!x) return out;
  const row=WHY_ROW[ops[0]],e=v.k.slice(-1);
  if(vg(v)===1&&row&&row[e]){
    const stem=[v.k.slice(0,-1),v.r.slice(0,-1)].find(s=>s&&x.indexOf(s)===0);
    const c=stem?x[stem.length]:"",want=row[e];
    if(c&&c!==want){
      const w=WHY_DAN.find(d=>d[0]===row);
      if(c===e) out.push(`「${c}」还没有变，这里要变成${w[1]}「${want}」。`);
      else{
        const d=WHY_DAN.find(d=>d[0][e]===c);
        if(d) out.push(`「${c}」是${d[1]}，${d[2]}。这里要用${w[1]}「${want}」。`);
      }
    }
  }
  const prev=j?chain.steps[j-1].k:v.k;
  if(t.op==="ba"&&/れる$/.test(prev)&&/れば$/.test(x)&&!/れれば$/.test(x))
    out.push("少了一个「れ」。原来的「れ」要留着，最后的「る」再变成「れ」，所以是「れれば」。");
  return out;
}
function splitHtml(val){
  const v=chain.verb,ops=chain.ops,steps=chain.steps,t=steps[j];
  const words=[v.k].concat(steps.slice(0,j+1).map(s=>s.k));
  let h=`<div class="sp"><b>🧩 一步一步拆开看</b><div class="muted"><span class="c0">蓝＝原来的词尾</span>　<span class="c1">绿＝变来的音</span>　<span class="c2">紫＝加上的</span></div>`;
  for(let i=0;i<=j;i++){
    const op=ops[i],a=words[i],b=words[i+1],o=whySplit(v,op,i,a,b);
    let say;
    if(i===0&&vg(v)===3&&op!=="ba") say=`不规则动词，要单独记：「${a}」→「${b}」`;
    else if(o.turn) say=`「${o.cut}」变成「${o.turn}」${o.add?`，再加「${o.add}」`:""}`;
    else if(o.cut) say=`去掉「${o.cut}」，加「${o.add}」`;
    else say=`后面直接加「${o.add}」`;
    h+=`<div class="sp-s"><b>第 ${i+1} 步：${esc(opName(op))}</b>${WHY_MEAN[op]?`<span class="muted">　表示${esc(WHY_MEAN[op])}</span>`:""}
      <div class="sp-w">${esc(o.same)}<span class="c0">${esc(o.cut)}</span> → ${esc(o.same)}<span class="c1">${esc(o.turn)}</span><span class="c2">${esc(o.add)}</span></div>
      <div>${esc(say)}。</div>`;
    if(op==="ba"&&/れる$/.test(a))
      h+=`<div>💡 两个「れ」不是重复：前一个${i?`来自上一步「${esc(opName(ops[i-1]))}」`:`是「${esc(a)}」里本来就有的`}，后一个是最后的「る」变来的。</div>`;
    h+=`</div>`;
  }
  const hs=whyHints(val);
  if(hs.length) h+=`<div class="sp-t"><b>👀 看你写的「${esc(val)}」</b>${hs.map(s=>`<div>・${esc(s)}</div>`).join("")}</div>`;
  h+=`<div class="sp-t"><b>🔍 检查方法</b>`;
  if(t.op==="ba"&&/る$/.test(words[j])){
    h+=`<div>把「れば」换回「る」，看剩下的词对不对：${esc(t.k)} → ${esc(words[j])} ✅</div>`;
    const x=String(val||"").replace(/[\s。．.]/g,"");
    if(/れば$/.test(x)){
      const back=x.slice(0,-2)+"る",pr=j?steps[j-1].r:v.r;
      if(back!==words[j]&&back!==pr) h+=`<div>你写的换回去是「${esc(back)}」，和「${esc(words[j])}」不一样，所以能发现问题。</div>`;
    }
  } else h+=`<div>倒着变回去，每一步都要对得上：${words.slice().reverse().map(esc).join(" → ")}</div>`;
  return h+`</div></div>`;
}
const _chainDetailBeforeWhy=window.chainDetail;
window.chainDetail=function(val,ok){
  let full=_chainDetailBeforeWhy(val,ok);
  try{
    const t=chain.steps[j];
    full=full.replace(/^\s*<div class="row">[\s\S]*?<\/div>\s*<div class="row">[\s\S]*?<\/div>/,"");
    full=full.replace(/<div class="diag">[\s\S]*?<\/div>/,"");
    const right=`✅ 正确的「${esc(t.k)}」（${esc(t.r)}）意思是“${esc(zh(t))}”。${SCENE[t.op]?"常用在："+SCENE[t.op]+"。":""}`;
    const sw=ok?"":simpleWrong(val).replace("，所以不对","").replace("所以不算对","所以不适合这里");
    const simple=`<div class="simple">${ok?"":`<div>📝 ${esc(sw)}</div>`}<div>${right}<button class="mini" onclick="speak(SPK)">朗读</button></div></div>`;
    let sp="",xp="";
    try{sp=splitHtml(ok?"":val);}catch(e){console.error(e);}
    try{xp=explainHtml();}catch(e){console.error(e);}
    return `<div class="row">你的答案：「${esc(val)}」</div>${simple}${ok?"":sp}<details class="more"><summary>📖 查看详细解析（为什么这样变、表示什么、对比记忆）</summary>${ok?sp:""}${xp}<details class="more"><summary>更多：变形路线、自他动词、例句</summary>${full}</details></details>`;
  }catch(e){
    console.error(e);
    return full;
  }
};
async function geminiText(prompt){
  if(typeof ensureKey==="function") await ensureKey();
  if(typeof AIKEY==="undefined"||!AIKEY) return null;
  const body={contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:0.3,maxOutputTokens:900}};
  for(let i=aiModelIdx;i<AI_MODELS.length;i++){
    try{
      const res=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+AI_MODELS[i]+":generateContent",{

        method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":AIKEY},body:JSON.stringify(body)});
      if(!res.ok){
        if([429,404,400].includes(res.status)||res.status>=500) continue;
        return null;
      }
      const d=await res.json();
      const c=d.candidates&&d.candidates[0];
      const t=c&&c.content&&c.content.parts?c.content.parts.map(p=>p.text||"").join(""):"";
      return t.trim()||null;
    }catch(e){return null;}
  }
  return null;
}

async function askWhy(){
  const btn=$("whybtn"),box=$("whyai");
  if(!btn||!box) return;
  btn.disabled=true;
  box.innerHTML=`<div class="muted">さくら先生正在思考…</div>`;
  const basic=(typeof isPath==="function")&&isPath();
  const qText=($("q").innerText||"").replace(/看提示.*$/s,"").slice(0,700);
  const rText=($("res").innerText||"").replace(/查看详细解析[\s\S]*$/,"").replace(/🤖 问さくら先生[\s\S]*$/,"").slice(0,700);
  const prompt=`你是日语老师さくら先生。下面是一道日语练习题和批改结果，学习者答错了。
【题目】
${qText}
【批改结果】
${rText}
请只用两行中文回答，不讲语法术语：
第一行以「❌」开头：她写的答案是什么意思，为什么在这里不对。
第二行以「✅」开头：正确答案是什么意思，为什么对，一般用在什么场合（给一个生活或工作中的具体场景）。
${basic?"学习者是刚学一个月的初学者，两行加起来不超过60字，用最简单的话。":"两行加起来不超过120字。"}
不要用标题和markdown符号。`;

  const t=await geminiText(prompt);
  if(!t){
    box.innerHTML=`<div class="note">AI 暂时用不了（可能还没设置密钥，或者免费次数用完了）。可以先看上面的说明，或者去「AI聊天」里问。</div>`;
    btn.disabled=false;
    return;
  }
  box.innerHTML=`<div class="simple">${esc(t).replace(/\n+/g,"<br>")}</div>`;
}

const _finishBeforeWhy=window.finish;
window.finish=function(ok,body,cheers){
  let b=body;
  if(cur&&cur.type==="fix"&&FIX_SIMPLE[cur.id]){
    const s=FIX_SIMPLE[cur.id];
    const inp=$("ans");
    const val=inp?inp.value.trim():"";
    const f=FIXQ[cur.id];
    let mine="";
    if(!ok&&val&&norm(val)!==norm(f.w)) mine=`<div class="muted">你填的是「${esc(val)}」，正确的是「${esc(f.a[0])}」。想知道你写的意思，可以点下面的「问さくら先生」。</div>`;
    b=`<div class="simple"><div>❌ ${s.w}</div><div>✅ ${s.r}<button class="mini" onclick="speak(SPK)">朗读</button></div></div>${mine}<details class="more"><summary>查看完整句子</summary>${body}</details>`;
  }
  if(!ok) b+=`<div class="btns"><button class="btn" id="whybtn" onclick="askWhy()">🤖 问さくら先生：我写的为什么不对？</button></div><div id="whyai"></div>`;
  _finishBeforeWhy(ok,b,cheers);
};
