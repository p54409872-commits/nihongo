// casual.js — 整句翻译：普通体（ている／た／ない…）也算对。必须放在 more.js、write2.js、bank2.js 后面
(function(){
  if(typeof WRITEQ==="undefined") return;

  // 用动词表做「礼貌形 → 普通形」对照
  const MAP=[];
  function last(v,ops){
    try{const r=run(v,ops);return r&&r.length?r[r.length-1].k:null;}catch(e){return null;}
  }
  if(typeof VERBS!=="undefined"&&typeof run==="function"){
    VERBS.forEach(v=>{
      if(!v||!v.k||/する$/.test(v.k)) return;
      [[],["pot"],["pas"],["cau"],["cp"],["cpS"]].forEach(p=>{
        const plain=p.length?last(v,p):v.k;
        [
          [last(v,[...p,"masu"]),plain],
          [last(v,[...p,"masu","mashita"]),last(v,[...p,"ta"])],
          [last(v,[...p,"masu","masen"]),last(v,[...p,"nai"])],
          [last(v,[...p,"masu","masen","msd"]),last(v,[...p,"nai","adjPast"])]
        ].forEach(x=>{if(x[0]&&x[1]&&x[0]!==x[1]) MAP.push(x);});
      });
    });
    MAP.sort((a,b)=>b[0].length-a[0].length);
  }

  // 固定的句尾，从上往下找，找到就停
  const RULES=[
    [/なければなりません$/,["なければならない","なければいけない","なきゃいけない","ないといけない"]],
    [/([てで])いませんでした$/,["$1いなかった","$1なかった"]],
    [/([てで])いません$/,["$1いない","$1ない"]],
    [/([てで])いました$/,["$1いた","$1た"]],
    [/([てで])います$/,["$1いる","$1る"]],
    [/ようになりました$/,["ようになった"]],
    [/ようになります$/,["ようになる"]],
    [/ありませんでした$/,["なかった"]],
    [/ありません$/,["ない"]],
    [/ありました$/,["あった"]],
    [/あります$/,["ある"]],
    [/できませんでした$/,["できなかった"]],
    [/できません$/,["できない"]],
    [/できました$/,["できた"]],
    [/できます$/,["できる"]],
    [/もらえます$/,["もらえる"]],
    [/くれました$/,["くれた"]],
    [/くれます$/,["くれる"]],
    [/([一-龯]{2}|[ァ-ヶー]|[をにがはも])しませんでした$/,["$1しなかった"]],
    [/([一-龯]{2}|[ァ-ヶー]|[をにがはも])しません$/,["$1しない"]],
    [/([一-龯]{2}|[ァ-ヶー]|[をにがはも])しました$/,["$1した"]],
    [/([一-龯]{2}|[ァ-ヶー]|[をにがはも])します$/,["$1する"]],
    [/いです$/,["い"]],
    [/かったです$/,["かった"]]
  ];

  function toPlain(sentence){
    let s=String(sentence).replace(/[。．.！!？?\s]+$/,"");
    // 这些本来就是客气的请求，不换成普通体
    if(/(ください|いただけますか|いただけませんか|くださいませんか|よろしいですか)$/.test(s)) return [];
    const ask=/(ます|ません|ました|でした|です)か$/.test(s);
    if(ask) s=s.slice(0,-1);
    for(const r of RULES) if(r[0].test(s)) return r[1].map(x=>s.replace(r[0],x));
    for(const m of MAP){
      if(!s.endsWith(m[0])) continue;
      const head=s.slice(0,-m[0].length);
      // 纯假名的动词，前面必须是助词或句首，免得认错词
      if(/^[ぁ-んー]+$/.test(m[0])&&head&&!/[をにがはもでと、]$/.test(head)) continue;
      return [head+m[1]];
    }
    if(/んです$/.test(s)) return [];
    if(/でした$/.test(s)&&!/ませんでした$/.test(s)) return [s.replace(/でした$/,"だった")];
    if(/です$/.test(s)) return ask?[s.replace(/です$/,"")]:[s.replace(/です$/,"だ"),s.replace(/です$/,"")];
    return [];
  }

  WRITEQ.forEach((w,id)=>{
    try{
      if(!w||!Array.isArray(w.a)) return;
      const alt=typeof WRITE_ALT!=="undefined"&&WRITE_ALT[id]||[];
      w.a.concat(alt).forEach(x=>toPlain(x).forEach(p=>{
        const y=p+"。";
        if(w.a.indexOf(y)<0) w.a.push(y);
      }));
    }catch(e){console.error(e);}
  });
})();
