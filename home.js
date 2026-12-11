// home.js — 🎯 我的日语表达力：变形图谱＋先学一下（彩色变形演示）＋每天一整套五步练习
(function(){
const GR={
 nai_de:{lab:"〜ないでください",m:"请别人不要做",b:"a",l:17},
 nakereba:{lab:"〜なければなりません",m:"说必须做",b:"a",l:17},
 nakutemo:{lab:"〜なくてもいいです",m:"说不用做",b:"a",l:17},
 ukemi:{lab:"被动形（被…）",m:"说被别人怎么样",b:"a",l:37},
 shieki:{lab:"使役形（让…）",m:"说让别人做",b:"a",l:48},
 masu:{lab:"〜ます／〜ましょう",m:"礼貌地说、邀请",b:"i",l:4},
 tai:{lab:"〜たいです（想）",m:"说想做什么",b:"i",l:13},
 nagara:{lab:"〜ながら（一边…）",m:"同时做两件事",b:"i",l:28},
 kanou:{lab:"可能形（能…）",m:"问能不能、说会不会",b:"e",l:27},
 ba:{lab:"〜ば（只要…就…）",m:"条件、建议",b:"e",l:35},
 meirei:{lab:"命令形（…！）",m:"很强的命令、加油",b:"e",l:33},
 ikou_c:{lab:"意向形（…吧）",m:"和朋友说“…吧”",b:"o",l:31},
 ikou:{lab:"〜ようと思っています（打算）",m:"说自己的打算",b:"o",l:31},
 tekudasai:{lab:"〜てください（请…）",m:"请别人做事",b:"t",l:14},
 temoii:{lab:"〜てもいいですか（可以…吗）",m:"请求许可",b:"t",l:15},
 teiru:{lab:"〜ています（正在／状态）",m:"正在做、一直的状态",b:"t",l:15},
 takoto:{lab:"〜たことがあります（做过）",m:"说经历",b:"t",l:19},
 tara:{lab:"〜たら（如果／…之后）",m:"条件、先后",b:"t",l:25},
 jita:{lab:"自动词・他动词",m:"自己变用が，有人做用を",b:"x",l:29},
 juju:{lab:"あげる・くれる・もらう",m:"给、收到、帮忙",b:"x",l:7}
};
const BRN={a:"あ段",i:"い段",e:"え段",o:"お段",t:"て形・た形",x:"延展"};
const BRD={a:"ない形・被动・使役",i:"ます・たい・ながら",e:"可能・ば・命令",o:"意向形",t:"请求・许可・持续・经验・条件",x:"自他动词・授受关系",all:"全部混合"};
const WEEK={1:"a",2:"i",3:"e",4:"o",5:"t",6:"x",0:"all"};
const E=[
 {g:"nai_de",sc:"图书馆",ja:"ここで 話さないで ください。",zh:"请不要在这里说话。",h:"話す",v:["話す","話さないで","はなさないで"],ch:"話す（一类）：す→さ＋ない"},
 {g:"nai_de",sc:"坐车",ja:"電車の 中で 食べないで ください。",zh:"请不要在电车里吃东西。",h:"電車の中で・食べる",v:["食べる","食べないで","たべないで"],ch:"食べる（二类）：去掉る＋ない"},
 {g:"nai_de",sc:"职场",ja:"会議に 遅れないで ください。",zh:"开会请不要迟到。",h:"会議に・遅れる",v:["遅れる","遅れないで","おくれないで"],ch:"遅れる（二类）：去掉る＋ない"},
 {g:"nakereba",sc:"学校",ja:"宿題を しなければ なりません。",zh:"必须做作业。",h:"宿題を・する",v:["する","しなければ","しなければ"],ch:"する→しない→しなければ"},
 {g:"nakereba",sc:"职场",ja:"明日 早く 起きなければ なりません。",zh:"明天必须早起。",h:"早く・起きる",v:["起きる","起きなければ","おきなければ"],ch:"起きる（二类）：去掉る＋なければ"},
 {g:"nakereba",sc:"坐车",ja:"次の 駅で 降りなければ なりません。",zh:"必须在下一站下车。",h:"次の駅で・降りる",v:["降りる","降りなければ","おりなければ"],ch:"降りる（二类）：去掉る＋なければ"},
 {g:"nakutemo",sc:"便利店",ja:"袋は 買わなくても いいです。",zh:"袋子不买也行。",h:"袋は・買う",v:["買う","買わなくても","かわなくても"],ch:"買う（一类，う结尾）：う→わ＋なくても"},
 {g:"nakutemo",sc:"学校",ja:"明日は 来なくても いいです。",zh:"明天不用来。",h:"明日は・来る",v:["来る","来なくても","こなくても"],ch:"来る→来ない（こない）→来なくても"},
 {g:"nakutemo",sc:"家里",ja:"靴を 脱がなくても いいです。",zh:"不用脱鞋。",h:"靴を・脱ぐ",v:["脱ぐ","脱がなくても","ぬがなくても"],ch:"脱ぐ（一类）：ぐ→が＋なくても"},
 {g:"ukemi",sc:"学校",ja:"先生に ほめられました。",zh:"被老师表扬了。",h:"先生に・ほめる",v:["ほめる","ほめられました","ほめられました"],ch:"ほめる（二类）：去掉る＋られる"},
 {g:"ukemi",sc:"坐车",ja:"電車で 足を 踏まれました。",zh:"在电车上被踩了脚。",h:"足を・踏む",v:["踏む","踏まれました","ふまれました"],ch:"踏む（一类）：む→ま＋れる"},
 {g:"ukemi",sc:"家里",ja:"母に しかられました。",zh:"被妈妈骂了。",h:"母に・しかる",v:["しかる","しかられました","しかられました"],ch:"しかる（一类）：る→ら＋れる"},
 {g:"shieki",sc:"家里",ja:"母は 弟に 野菜を 食べさせます。",zh:"妈妈让弟弟吃蔬菜。",h:"弟に・野菜を・食べる",v:["食べる","食べさせます","たべさせます"],ch:"食べる（二类）：去掉る＋させる"},
 {g:"shieki",sc:"学校",ja:"先生は 学生に 作文を 書かせます。",zh:"老师让学生写作文。",h:"学生に・作文を・書く",v:["書く","書かせます","かかせます"],ch:"書く（一类）：く→か＋せる"},
 {g:"shieki",sc:"职场",ja:"部長は 田中さんに 資料を コピーさせました。",zh:"部长让田中复印了资料。",h:"田中さんに・コピーする",v:["コピーする","コピーさせました","こぴーさせました"],ch:"する→させる"},
 {g:"masu",sc:"学校",ja:"毎日 日本語を 勉強します。",zh:"我每天学日语。",h:"毎日・勉強する",v:["勉強する","勉強します","べんきょうします"],ch:"する→します"},
 {g:"masu",sc:"和朋友",ja:"いっしょに 帰りましょう。",zh:"一起回去吧。",h:"いっしょに・帰る",v:["帰る","帰りましょう","かえりましょう"],ch:"帰る（一类例外）：る→り＋ましょう"},
 {g:"masu",sc:"便利店",ja:"袋は いりません。",zh:"不需要袋子。",h:"袋は・要る",v:["要る","いりません","いりません"],ch:"要る（一类）：る→り＋ません"},
 {g:"tai",sc:"餐厅",ja:"ラーメンが 食べたいです。",zh:"想吃拉面。",h:"ラーメンが・食べる",v:["食べる","食べたい","たべたい"],ch:"食べます→去掉ます＋たい"},
 {g:"tai",sc:"坐车",ja:"京都へ 行きたいです。",zh:"想去京都。",h:"京都へ・行く",v:["行く","行きたい","いきたい"],ch:"行きます→去掉ます＋たい"},
 {g:"tai",sc:"衣服店",ja:"この 服を 買いたいです。",zh:"想买这件衣服。",h:"この服を・買う",v:["買う","買いたい","かいたい"],ch:"買います→去掉ます＋たい"},
 {g:"nagara",sc:"家里",ja:"音楽を 聞きながら 勉強します。",zh:"边听音乐边学习。",h:"音楽を聞く・勉強する",v:["聞く","聞きながら","ききながら"],ch:"聞きます→去掉ます＋ながら"},
 {g:"nagara",sc:"餐厅",ja:"話しながら 食べましょう。",zh:"边聊边吃吧。",h:"話す・食べる",v:["話す","話しながら","はなしながら"],ch:"話します→去掉ます＋ながら"},
 {g:"nagara",sc:"坐车",ja:"歩きながら スマホを 見ないで ください。",zh:"请不要边走边看手机。",h:"歩く・スマホを見る",v:["歩く","歩きながら","あるきながら"],ch:"歩きます→去掉ます＋ながら"},
 {g:"kanou",sc:"餐厅",ja:"カードで 払えますか。",zh:"可以刷卡吗？",h:"カードで・払う",v:["払う","払えます","はらえます"],ch:"払う（一类）：う段→え段＋る"},
 {g:"kanou",sc:"坐车",ja:"この 電車で 新宿まで 行けますか。",zh:"坐这趟电车能到新宿吗？",h:"新宿まで・行く",v:["行く","行けます","いけます"],ch:"行く（一类）：く→け＋る"},
 {g:"kanou",sc:"衣服店",ja:"この 服は 試着できますか。",zh:"这件衣服能试穿吗？",h:"試着する",v:["試着する","試着できます","しちゃくできます"],ch:"する→できる"},
 {g:"kanou",sc:"学校",ja:"漢字が 書けます。",zh:"会写汉字。",h:"漢字が・書く",v:["書く","書けます","かけます"],ch:"書く（一类）：く→け＋る"},
 {g:"ba",sc:"药店",ja:"この 薬を 飲めば、 治りますよ。",zh:"吃了这个药就会好。",h:"薬を・飲む",v:["飲む","飲めば","のめば"],ch:"飲む（一类）：む→め＋ば"},
 {g:"ba",sc:"学校",ja:"先生に 聞けば いいですよ。",zh:"问老师就好了。",h:"先生に・聞く",v:["聞く","聞けば","きけば"],ch:"聞く（一类）：く→け＋ば"},
 {g:"ba",sc:"坐车",ja:"急げば 間に合います。",zh:"快点的话就赶得上。",h:"急ぐ・間に合う",v:["急ぐ","急げば","いそげば"],ch:"急ぐ（一类）：ぐ→げ＋ば"},
 {g:"meirei",sc:"运动会",ja:"もっと 速く 走れ！",zh:"再跑快一点！",h:"速く・走る",v:["走る","走れ","はしれ"],ch:"走る（一类例外）：る→れ"},
 {g:"meirei",sc:"紧急",ja:"危ない！ 逃げろ！",zh:"危险！快跑！",h:"逃げる",v:["逃げる","逃げろ","にげろ"],ch:"逃げる（二类）：去掉る＋ろ"},
 {g:"meirei",sc:"家里",ja:"早く 起きろ！",zh:"快起床！",h:"早く・起きる",v:["起きる","起きろ","おきろ"],ch:"起きる（二类）：去掉る＋ろ"},
 {g:"ikou_c",sc:"和朋友",ja:"いっしょに 行こう。",zh:"一起去吧。",h:"いっしょに・行く",v:["行く","行こう","いこう"],ch:"行く（一类）：く→こ＋う"},
 {g:"ikou_c",sc:"餐厅",ja:"そろそろ 帰ろう。",zh:"差不多该回去了吧。",h:"そろそろ・帰る",v:["帰る","帰ろう","かえろう"],ch:"帰る（一类例外）：る→ろ＋う"},
 {g:"ikou_c",sc:"家里",ja:"ご飯を 食べよう。",zh:"吃饭吧。",h:"ご飯を・食べる",v:["食べる","食べよう","たべよう"],ch:"食べる（二类）：去掉る＋よう"},
 {g:"ikou",sc:"和朋友",ja:"週末、 海へ 行こうと 思って います。",zh:"打算周末去海边。",h:"週末・海へ行く",v:["行く","行こう","いこう"],ch:"行く→行こう＋と思っています"},
 {g:"ikou",sc:"学校",ja:"毎日 漢字を 覚えようと 思って います。",zh:"打算每天记汉字。",h:"漢字を・覚える",v:["覚える","覚えよう","おぼえよう"],ch:"覚える（二类）：去掉る＋よう"},
 {g:"ikou",sc:"职场",ja:"来年 会社を やめようと 思って います。",zh:"打算明年辞职。",h:"会社を・やめる",v:["やめる","やめよう","やめよう"],ch:"やめる（二类）：去掉る＋よう"},
 {g:"tekudasai",sc:"便利店",ja:"これ、 温めて ください。",zh:"请帮我加热这个。",h:"温める",v:["温める","温めて","あたためて"],ch:"温める（二类）：去掉る＋て"},
 {g:"tekudasai",sc:"坐车",ja:"ちょっと 待って ください。",zh:"请稍等。",h:"待つ",v:["待つ","待って","まって"],ch:"待つ（つ结尾）：促音便 って"},
 {g:"tekudasai",sc:"餐厅",ja:"ネギを 抜いて ください。",zh:"请不要放葱。",h:"ネギを・抜く",v:["抜く","抜いて","ぬいて"],ch:"抜く（く结尾）：イ音便 いて"},
 {g:"temoii",sc:"衣服店",ja:"ちょっと 見ても いいですか。",zh:"我可以看一下吗？",h:"見る",v:["見る","見ても","みても"],ch:"見る（二类）：去掉る＋て＋も"},
 {g:"temoii",sc:"餐厅",ja:"ここに 座っても いいですか。",zh:"可以坐这里吗？",h:"ここに・座る",v:["座る","座っても","すわっても"],ch:"座る（る结尾）：促音便 って＋も"},
 {g:"temoii",sc:"职场",ja:"早く 帰っても いいですか。",zh:"可以早点回去吗？",h:"早く・帰る",v:["帰る","帰っても","かえっても"],ch:"帰る（一类例外）：促音便 って＋も"},
 {g:"teiru",sc:"家里",ja:"今 ご飯を 食べて います。",zh:"现在正在吃饭。",h:"今・ご飯を食べる",v:["食べる","食べて","たべて"],ch:"食べて＋います（正在做）"},
 {g:"teiru",sc:"职场",ja:"姉は 銀行で 働いて います。",zh:"姐姐在银行工作。",h:"銀行で・働く",v:["働く","働いて","はたらいて"],ch:"働く（く结尾）：イ音便 いて＋います（一直在做）"},
 {g:"teiru",sc:"坐车",ja:"電車が 止まって います。",zh:"电车停着。",h:"電車が・止まる",v:["止まる","止まって","とまって"],ch:"止まる：促音便 って＋います（结果状态）"},
 {g:"takoto",sc:"和朋友",ja:"富士山に 登った ことが あります。",zh:"我爬过富士山。",h:"富士山に・登る",v:["登る","登った","のぼった"],ch:"登る（る结尾）：促音便 った"},
 {g:"takoto",sc:"餐厅",ja:"納豆を 食べた ことが ありません。",zh:"没吃过纳豆。",h:"納豆を・食べる",v:["食べる","食べた","たべた"],ch:"食べる（二类）：去掉る＋た"},
 {g:"takoto",sc:"坐车",ja:"新幹線に 乗った ことが あります。",zh:"坐过新干线。",h:"新幹線に・乗る",v:["乗る","乗った","のった"],ch:"乗る（る结尾）：促音便 った"},
 {g:"tara",sc:"坐车",ja:"駅に 着いたら、 電話して ください。",zh:"到车站后请打电话。",h:"駅に着く・電話する",v:["着く","着いたら","ついたら"],ch:"着く（く结尾）：イ音便→着いた＋ら"},
 {g:"tara",sc:"家里",ja:"宿題が 終わったら、 遊びましょう。",zh:"作业做完了就玩吧。",h:"宿題が終わる",v:["終わる","終わったら","おわったら"],ch:"終わる：促音便→終わった＋ら"},
 {g:"tara",sc:"职场",ja:"雨が 降ったら、 会議は オンラインです。",zh:"如果下雨，会议改成线上。",h:"雨が降る",v:["降る","降ったら","ふったら"],ch:"降る：促音便→降った＋ら"},
 {g:"jita",sc:"家里",ja:"窓を 開けます。",zh:"我把窗户打开。",h:"窓を・開ける",v:["開ける","開けます","あけます"],ch:"開ける是他动词：有人动手做，用を",q:["他动词（有人做）＋を","自动词（自己变）＋が"]},
 {g:"jita",sc:"学校",ja:"授業が 始まります。",zh:"课开始了。",h:"授業が・始まる",v:["始まる","始まります","はじまります"],ch:"始まる是自动词：事情自己开始，用が",q:["自动词（自己变）＋が","他动词（有人做）＋を"]},
 {g:"jita",sc:"职场",ja:"電気を 消して ください。",zh:"请把灯关掉。",h:"電気を・消す",v:["消す","消して","けして"],ch:"消す是他动词（す结尾多他动），用を",q:["他动词（有人做）＋を","自动词（自己变）＋が"]},
 {g:"jita",sc:"坐车",ja:"ドアが 閉まります。",zh:"车门要关了。",h:"ドアが・閉まる",v:["閉まる","閉まります","しまります"],ch:"閉まる是自动词：门自己关上，用が",q:["自动词（自己变）＋が","他动词（有人做）＋を"]},
 {g:"juju",sc:"和朋友",ja:"友達に プレゼントを あげました。",zh:"我送了朋友礼物。",h:"友達に・あげる",v:["あげる","あげました","あげました"],ch:"我 → 别人：あげる",q:["あげる（我给别人）","くれる（别人给我）","もらう（我收到）"]},
 {g:"juju",sc:"家里",ja:"母が セーターを くれました。",zh:"妈妈给了我毛衣。",h:"母が・くれる",v:["くれる","くれました","くれました"],ch:"别人 → 我：くれる",q:["くれる（别人给我）","あげる（我给别人）","もらう（我收到）"]},
 {g:"juju",sc:"学校",ja:"先生に 本を もらいました。",zh:"我从老师那里收到了书。",h:"先生に・もらう",v:["もらう","もらいました","もらいました"],ch:"我从别人那里收到：もらう（从…用に）",q:["もらう（我收到）","あげる（我给别人）","くれる（别人给我）"]},
 {g:"juju",sc:"职场",ja:"田中さんが 手伝って くれました。",zh:"田中帮了我。",h:"田中さんが・手伝う",v:["手伝う","手伝って","てつだって"],ch:"别人为我做：〜てくれる",q:["〜てくれる（别人帮我）","〜てあげる（我帮别人）","〜てもらう（我请别人帮）"]}
];
const STEP=["📖 先学一下","① 想表达什么","② 选什么语法","③ 动词怎么变","④ 组成句子","⑤ 换个场景，自己说"];

// ===== 先学一下：彩色变形演示 =====
const G_NAI=[[["nai"],"","不……"],[["nai"],"でください","请不要……"],[["nai","adjPast"],"","那时没……"],[["nai","adjBa"],"なりません","必须……"]];
const G_TE=[[["te"],"ください","请……"],[["te"],"もいいですか","可以……吗"],[["nai"],"でください","请不要……"]];
const DEMO={
 nai_de:{op:["nai"],lab:"ない形",hk:"nai",mz:z=>"不"+z,grid:G_NAI},
 nakereba:{op:["nai"],lab:"ない形",hk:"nai",mz:z=>"不"+z,grid:G_NAI},
 nakutemo:{op:["nai"],lab:"ない形",hk:"nai",mz:z=>"不"+z,grid:G_NAI},
 ukemi:{op:["pas"],lab:"被动形",hk:"pas",mz:z=>"被（人）"+z,grid:[[["pas","masu"],"","被……（礼貌）"],[["pas","ta"],"","被……了"],[["pas","nai"],"","没被……"]]},
 shieki:{op:["cau"],lab:"使役形",hk:"cau",mz:z=>"让人"+z,grid:[[["cau","masu"],"","让……（礼貌）"],[["cau","ta"],"","让……了"],[["cau","te"],"ください","请让我……"]]},
 masu:{op:["masu"],lab:"ます形",hk:"masu",mz:z=>z+"（礼貌）",grid:[[["masu"],"","……"],[["masu","masen"],"","不……"],[["masu","mashita"],"","……了"],[["masu","masen","msd"],"","那时没……"]]},
 tai:{op:"STEM",suf:"たい",lab:"たい形",hk:"stem",mz:z=>"想"+z,grid:[["STEM","たいです","想……"],["STEM","たくないです","不想……"],["STEM","たかったです","那时想……"],["STEM","たくなかったです","那时不想……"]]},
 nagara:{op:"STEM",suf:"ながら",lab:"ながら",hk:"stem",mz:z=>"一边"+z,grid:[["STEM","ながら","一边……一边……"],[["masu"],"","……（礼貌）"]]},
 kanou:{op:["pot"],lab:"可能形",hk:"pot",mz:z=>"能够"+z,grid:[[["pot","masu"],"","能够……"],[["pot","nai"],"","不能……"],[["pot","ta"],"","之前能……／成功做了"],[["pot","nai","adjPast"],"","之前不能……"]]},
 ba:{op:["ba"],lab:"ば形",hk:"ba",mz:z=>z+"的话",grid:[[["ba"],"","……的话"],[["nai","adjBa"],"","不……的话"],[["ba"],"いいです","……就好了"]]},
 meirei:{op:["imp"],lab:"命令形",hk:"imp",mz:z=>z+"！",grid:[[["imp"],"","……！（命令）"],["DICT","な","不许……！"]]},
 ikou_c:{op:["vol"],lab:"意向形",hk:"vol",mz:z=>z+"吧",grid:[[["vol"],"","……吧（朋友之间）"],[["masu","mashou"],"","……吧（礼貌）"]]},
 ikou:{op:["vol"],lab:"意向形",hk:"vol",mz:z=>z+"吧",grid:[[["vol"],"と思っています","打算……"],[["vol"],"","……吧"]]},
 tekudasai:{op:["te"],lab:"て形",hk:"te",mz:z=>z+"（连接用）",grid:G_TE},
 temoii:{op:["te"],lab:"て形",hk:"te",mz:z=>z+"（连接用）",grid:G_TE},
 teiru:{op:["te"],lab:"て形",hk:"te",mz:z=>z+"（连接用）",grid:[[["te"],"います","正在……／一直……"],[["te"],"いません","没在……／还没……"],[["te"],"いました","那时正在……"]]},
 takoto:{op:["ta"],lab:"た形",hk:"ta",mz:z=>z+"了",grid:[[["ta"],"ことがあります","……过"],[["ta"],"ことがありません","没……过"],[["ta"],"","……了（普通）"]]},
 tara:{op:["ta"],lab:"た形",hk:"ta",mz:z=>z+"了",grid:[[["ta","tara"],"","如果……／……之后"],[["nai","adjPast","tara"],"","如果不……"]]}
};
const HEAD={nai:["う段 → あ段 ＋ ない","去掉る ＋ ない","する→しない，来る→来ない（こない）"],masu:["う段 → い段 ＋ ます","去掉る ＋ ます","する→します，来る→来ます（きます）"],
 pot:["う段 → え段 ＋ る","去掉る ＋ られる","する→できる，来る→来られる（こられる）"],ba:["う段 → え段 ＋ ば","去掉る ＋ れば","する→すれば，来る→来れば（くれば）"],
 imp:["う段 → え段","去掉る ＋ ろ","する→しろ，来る→来い（こい）"],vol:["う段 → お段 ＋ う","去掉る ＋ よう","する→しよう，来る→来よう（こよう）"],
 pas:["う段 → あ段 ＋ れる","去掉る ＋ られる","する→される，来る→来られる（こられる）"],cau:["う段 → あ段 ＋ せる","去掉る ＋ させる","する→させる，来る→来させる（こさせる）"],
 te:["音便：く→いて　ぐ→いで　う・つ・る→って　む・ぶ・ぬ→んで　す→して","去掉る ＋ て","する→して，来る→来て（きて）"],
 ta:["音便：く→いた　ぐ→いだ　う・つ・る→った　む・ぶ・ぬ→んだ　す→した","去掉る ＋ た","する→した，来る→来た（きた）"],
 stem:["ます形去掉ます（い段）","ます形去掉ます","します→し，来ます→き"]};
const GNAME=["","一类动词（五段）","二类动词（一段）","三类动词（不规则）"];
let DMV="";
function grp(v){if(v.k==="来る"||/する$/.test(v.k)) return 3;if(v.t==="i") return 2;return 1;}
function runS(v,ops){try{const r=run(v,ops);return r&&r.length?r[r.length-1]:null;}catch(e){return null;}}
function formOf(v,spec,suf){
  suf=suf||"";
  if(spec==="DICT") return {k:v.k+suf,r:(v.r||v.k)+suf};
  if(spec==="STEM"){const m=runS(v,["masu"]);return m?{k:m.k.replace(/ます$/,"")+suf,r:(m.r||m.k).replace(/ます$/,"")+suf}:null;}
  const f=runS(v,spec);return f?{k:f.k+suf,r:(f.r||f.k)+suf}:null;
}
function demoVerbs(g){
  if(typeof VERBS==="undefined"||typeof run!=="function") return [];
  const ks=typeof PATH_VERBS!=="undefined"?PATH_VERBS:VERBS.slice(0,40).map(v=>v.k);
  const L=ks.map(k=>VERBS.find(v=>v.k===k)).filter(Boolean);
  const e=P&&E[P.i],ev=e&&VERBS.find(v=>v.k===e.v[0]);
  if(ev&&L.indexOf(ev)<0) L.unshift(ev);
  const D=DEMO[g];return L.filter(v=>formOf(v,D.op,D.suf));
}
function diff(a,b){let p=0;while(p<a.length&&p<b.length&&a[p]===b[p]) p++;return p;}
function demoHtml(g){
  if(g==="jita"){
    const rows=[["閉まる","閉める","门自己关上","有人把门关上"],["始まる","始める","事情开始了","有人开始做"],["開く","開ける","门开了","有人把门打开"],["消える","消す","灯灭了","有人把灯关掉"],["落ちる","落とす","东西掉了","有人把东西弄掉"]];
    return `<div class="dm"><div class="dm-rule"><b>自动词用「が」，他动词用「を」</b><div>自动词：东西自己变化　·　他动词：有人动手做</div></div><table class="xp-tbl"><tr><th>自动词（が）</th><th>他动词（を）</th></tr>`+
      rows.map(r=>{const p=diff(r[0],r[1]);return `<tr><td><b>${hh(r[0].slice(0,p))}<span class="dm-rm">${hh(r[0].slice(p))}</span></b><br><small>${r[2]}</small></td><td><b>${hh(r[1].slice(0,p))}<span class="dm-add">${hh(r[1].slice(p))}</span></b><br><small>${r[3]}</small></td></tr>`;}).join("")+
      `</table><div class="muted">规律：あ变え自变他（始まる→始める）；う变える自变他（開く→開ける）；す结尾多他动（消す）</div></div>`;
  }
  if(g==="juju"){
    return `<div class="dm"><div class="dm-rule"><b>东西往哪边走？</b><div>看「我」是给的人还是收的人</div></div>
    <table class="xp-tbl"><tr><th>方向</th><th>用什么</th><th>例子</th></tr>
    <tr><td>我 <span class="dm-add">→</span> 别人</td><td><b class="dm-add">あげる</b></td><td>友達に 本を あげます</td></tr>
    <tr><td>别人 <span class="dm-ch">→</span> 我</td><td><b class="dm-ch">くれる</b></td><td>母が 本を くれます</td></tr>
    <tr><td>我 <span class="dm-rm">←</span> 别人（从…用に）</td><td><b class="dm-rm">もらう</b></td><td>先生に 本を もらいます</td></tr></table>
    <div class="muted">帮忙也一样：〜てあげる（我帮别人）、〜てくれる（别人帮我）、〜てもらう（我请别人帮）</div></div>`;
  }
  const D=DEMO[g];if(!D) return "";
  const L=demoVerbs(g);if(!L.length) return "";
  let v=L.find(x=>x.k===DMV)||L[0];DMV=v.k;
  const t=formOf(v,D.op,D.suf),gp=grp(v),p=diff(v.k,t.k);
  const rm=v.k.slice(p),tail=t.k.slice(p);
  const chg=gp===1&&p>0?tail.slice(0,1):"",add=gp===1&&p>0?tail.slice(1):tail;
  let who;
  if(gp===3&&p===0) who=`「${v.k}」整个变成「${t.k}」，三类动词要单独记`;
  else if(chg) who=`把最后的「${rm}」变成「${chg}」${add?`，再加上「${add}」`:""}`;
  else who=`${rm?`去掉「${rm}」，`:""}加上「${add}」`;
  const H=HEAD[D.hk]||["","",""];
  const cell=it=>{const f=formOf(v,it[0],it[1]);if(!f) return "";const q=diff(v.k,f.k);
    return `<div class="dm-c"><b>${hh(f.k.slice(0,q))}<span class="dm-add">${hh(f.k.slice(q))}</span></b><div>${hh(it[2])}</div></div>`;};
  return `<div class="dm">
  <select class="dm-sel">${L.map(x=>`<option value="${hh(x.k)}"${x===v?" selected":""}>${hh(x.k)}（${hh(x.zh||"")}）</option>`).join("")}</select>
  <div class="dm-pair">
   <div><small>原形</small><div class="dm-big">${hh(v.k.slice(0,p))}<span class="dm-rm">${hh(rm)}</span></div><small>${hh(v.zh||"")}</small></div>
   <div class="dm-arr">→</div>
   <div><small>${D.lab}</small><div class="dm-big">${hh(t.k.slice(0,p))}<span class="dm-ch">${hh(chg)}</span><span class="dm-add">${hh(add)}</span></div><small>${hh(D.mz(v.zh||""))}${t.r&&t.r!==t.k?`　（${hh(t.r)}）`:""}</small></div>
  </div>
  <div class="dm-rule"><b>${hh(H[gp-1])}</b><div>${GNAME[gp]}的${D.lab}变化规则</div><div class="dm-who">「${hh(v.k)}」：${hh(who)}</div></div>
  <div class="dm-grid">${D.grid.map(cell).join("")}</div>
  <div class="muted" style="font-size:12px">颜色：<span class="dm-rm">蓝</span>＝原来的词尾　<span class="dm-ch">绿</span>＝变了的音　<span class="dm-add">紫</span>＝加上去的</div>
  </div>`;
}

// ===== 公共小工具 =====
function ready(){return typeof setup!=="undefined"&&!setup&&typeof S==="object"&&!!S&&typeof pid==="string";}
function hh(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");}
function norm(s){return String(s||"").replace(/[\s\u3000。、，,.？?！!「」]/g,"").replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));}
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function rp(a){return a[Math.floor(Math.random()*a.length)];}
function lim(){try{if(typeof isPath==="function"&&isPath()&&typeof pcfg==="function") return pcfg().lesson||99;}catch(e){}return 99;}
function avail(g){return GR[g].l<=lim();}
function todayBr(){return WEEK[new Date(today()+"T00:00:00").getDay()];}
function day(){const t=today();S.hx=S.hx||{};if(!S.hx[t]) S.hx[t]={n:0,done:{},used:[],seen:{}};S.hx[t].seen=S.hx[t].seen||{};return S.hx[t];}
function stat(k,ok){S.hxs=S.hxs||{};const a=S.hxs[k]=S.hxs[k]||[0,0];a[1]++;if(ok) a[0]++;}
function pct(k){const a=(S.hxs||{})[k];return a&&a[1]?Math.round(a[0]/a[1]*100):0;}
let FOCUS=null;
function gsToday(){
  if(FOCUS&&avail(FOCUS)) return [FOCUS];
  const br=todayBr();
  let gs=Object.keys(GR).filter(g=>avail(g)&&(br==="all"||GR[g].b===br));
  if(!gs.length) gs=Object.keys(GR).filter(avail);
  return gs;
}
function newRound(){
  const d=day(),gs=gsToday(),left=gs.filter(g=>!d.done[g]),cand=left.length?left:gs,m=S.hxm||{};
  const ws=cand.map(g=>1+(m[g]||0)),tot=ws.reduce((a,b)=>a+b,0);
  let r=Math.random()*tot,k=0;for(;k<cand.length;k++){r-=ws[k];if(r<0) break;}
  const g=cand[Math.min(k,cand.length-1)];
  const all=E.map((x,i)=>i).filter(i=>E[i].g===g),fresh=all.filter(i=>d.used.indexOf(E[i].ja)<0);
  const i=rp(fresh.length?fresh:all),e=E[i];
  const t5=rp(all.filter(j=>j!==i));
  let q=e.q;
  if(!q){const others=shuf(Object.keys(GR).filter(x=>x!==g&&x!=="jita"&&x!=="juju").map(x=>GR[x].lab)).slice(0,2);q=[GR[g].lab].concat(others);}
  DMV=e.v[0];
  return {i,t5,step:d.seen[g]?1:0,errs:[],q:q[0],o2:shuf(q),o4:shuf(e.ja.split(" ")),pk:[],wait:false,fb:"",fin:false};
}

document.head.insertAdjacentHTML("beforeend",`<style>
.hx-map{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:8px 0}
.hx-col{border:2px solid transparent;border-radius:12px;padding:4px}
.hx-col.on{border-color:var(--accent);background:#f3faf6}
.hx-br{text-align:center;font-weight:bold;padding:6px 0;border-radius:8px;background:#f1f1ee;margin-bottom:4px}
.hx-nd{display:block;width:100%;margin:4px 0;padding:6px 4px;border-radius:8px;border:2px solid #ddd;background:#fff;font-size:13px;line-height:1.3;cursor:pointer;text-align:center}
.hx-nd.done{border-color:#2f9e44;background:#ebfbee}.hx-nd.master{border-color:#2f9e44}.hx-nd.doing{border-color:#e0a800;background:#fff9db}.hx-nd.lock{opacity:.45;cursor:default}
.hx-nd.foc{box-shadow:0 0 0 2px var(--accent)}
.hx-row{display:flex;flex-wrap:wrap;gap:6px;border:2px solid transparent;border-radius:12px;padding:4px;margin-top:4px}
.hx-row.on{border-color:var(--accent);background:#f3faf6}
.hx-row .hx-br{width:100%}.hx-row .hx-nd{flex:1;min-width:110px;width:auto}
.hx-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:10px 0}
.hx-st{border-radius:10px;padding:6px 4px;text-align:center;font-size:12px;line-height:1.4;background:#f3f8ff}
.hx-bar{height:5px;border-radius:3px;background:#e2e2e2;margin-top:4px;overflow:hidden}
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
.hx-in{flex:1;min-width:0;font-size:18px;padding:8px 10px;border:1px solid var(--line);border-radius:8px}
.hx-chips span{display:inline-block;margin:3px;padding:3px 10px;border-radius:12px;background:#f1f1ee;font-size:13px}
.hx-chips span.ok{background:#ebfbee;color:#2b8a3e}
.dm{margin:8px 0}
.dm-sel{width:100%;font-size:16px;padding:8px 10px;border:2px solid var(--accent);border-radius:10px;margin-bottom:10px}
.dm-pair{display:grid;grid-template-columns:1fr 40px 1fr;align-items:center;text-align:center}
.dm-pair small{color:#888}
.dm-big{font-size:34px;font-weight:bold;letter-spacing:2px}
.dm-arr{font-size:24px;color:#888}
.dm-rm{color:#2563eb}.dm-ch{color:#2f9e44}.dm-add{color:#8b5cf6}
.dm-rule{background:#f5f5f2;border-radius:10px;padding:10px;text-align:center;margin:10px 0}
.dm-rule b{font-size:18px}
.dm-who{margin-top:6px;color:#333}
.dm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;margin-bottom:6px}
.dm-c{border:1px solid var(--line);border-radius:10px;padding:8px;text-align:center;background:#fff}
.dm-c b{font-size:18px}.dm-c div{font-size:13px;color:#666}
.xp-tbl{width:100%;border-collapse:collapse;font-size:14px;margin:6px 0}
.xp-tbl th,.xp-tbl td{border-bottom:1px solid var(--line);padding:6px;text-align:left}
</style>`);

function node(g){
  const d=day(),ok=(S.hxg||{})[g]||0,bad=(S.hxm||{})[g]||0;
  let c=!avail(g)?"lock":d.done[g]?"done":ok>=3?"master":(ok||bad)?"doing":"";
  if(FOCUS===g) c+=" foc";
  return `<button class="hx-nd ${c}" data-g="${g}">${!avail(g)?"🔒 ":d.done[g]?"✅ ":""}${hh(GR[g].lab)}</button>`;
}
function mapHtml(){
  const br=todayBr(),on=k=>br===k||br==="all";
  const col=k=>`<div class="hx-col${on(k)?" on":""}"><div class="hx-br">${BRN[k]}</div>${Object.keys(GR).filter(g=>GR[g].b===k).map(node).join("")}</div>`;
  const row=k=>`<div class="hx-row${on(k)?" on":""}"><div class="hx-br">${BRN[k]}</div>${Object.keys(GR).filter(g=>GR[g].b===k).map(node).join("")}</div>`;
  return `<div class="hx-map">${["a","i","e","o"].map(col).join("")}</div>${row("t")}${row("x")}
  <div class="muted" style="font-size:12px;margin-top:4px">✅ 今天练完　绿框 已熟练　黄色 练习中　🔒 课本还没学到　·　点格子可以专练它</div>`;
}

let P=null;
function px(){
  const box=document.getElementById("hx-px");if(!box) return;
  if(!P) P=newRound();
  const e=E[P.i],t5=E[P.t5];
  let h=`<div class="muted">${hh(e.sc)} · ${hh(GR[e.g].lab)}</div>`;
  if(P.fin){
    h+=`<div class="hx-q">${hh(e.ja)} <button class="mini" onclick="speak('${hh(e.ja).replace(/'/g,"")}')">🔊</button></div>
    <div class="hx-g"><span>① 想表达</span><span>${hh(e.zh)}</span><span>② 选语法</span><span>${hh(GR[e.g].lab)}：${hh(GR[e.g].m)}</span>
    <span>③ 怎么变</span><span>${hh(e.ch)}</span><span>④ 组句子</span><span>${hh(e.ja.split(" ").join(" ＋ "))}</span><span>⑤ 换场景</span><span>${hh(t5.ja)}（${hh(t5.sc)}）</span></div>`+
    (P.errs.length?`<div class="ng-h">这轮错在：${hh(P.errs.join("、"))}。这个语法以后会多出。</div>`:`<div class="ok-h">✅ 五步全对！</div>`)+
    `<div class="btns"><button class="btn main" data-a="again">再来一轮（换场景） →</button></div>`;
  } else if(P.step===0){
    h+=`<b>${STEP[0]}：${hh(GR[e.g].lab)}</b><div class="muted">${hh(GR[e.g].m)}。先看懂怎么变，再开始练。</div>`+demoHtml(e.g)+
      `<div class="btns"><button class="btn main" data-a="learned">学会了，开始练习 →</button></div>`;
  } else {
    h+=`<div class="hx-prog">${[1,2,3,4,5].map(i=>`<span class="${i<P.step?"d":i===P.step?"c":""}">${i}</span>`).join("")}</div><b>${STEP[P.step]}</b>`;
    if(P.wait) h+=`<div style="margin-top:8px">${P.fb}</div><div class="btns"><button class="btn main" data-a="next">${P.step===5?"看这一轮总结":"下一步 →"}</button></div>`;
    else if(P.step===1) h+=`<div class="hx-q">「${hh(e.zh)}」</div><div class="muted">场景：${hh(e.sc)}。先在心里用日语说一遍。</div><div class="btns"><button class="btn main" data-a="next">想好了 →</button><button class="btn" data-a="relearn">📖 再看讲解</button></div>`;
    else if(P.step===2) h+=`<div class="muted">想说「${hh(e.zh)}」，用哪个？</div>`+P.o2.map((o,i)=>`<button class="opt" data-a="c2:${i}">${hh(o)}</button>`).join("");
    else if(P.step===3) h+=`<div class="muted">把「${hh(e.v[0])}」变成这句要用的形式</div><div style="display:flex;gap:6px;margin-top:6px"><input class="hx-in" id="hx-i3" autocomplete="off"><button class="btn main" data-a="c3">确定</button></div>`;
    else if(P.step===4){const used=new Set(P.pk);
      h+=`<div class="muted">点词块，排成「${hh(e.zh)}」</div><div class="hx-line">${P.pk.map(i=>hh(P.o4[i])).join(" ")||"&nbsp;"}</div>`+
      P.o4.map((w,i)=>used.has(i)?"":`<button class="hx-ch" data-a="p4:${i}">${hh(w)}</button>`).join("")+`<div><button class="mini" data-a="r4">重来</button></div>`;}
    else if(P.step===5) h+=`<div class="muted">同样的语法，换个场景（${hh(t5.sc)}）：</div><div class="hx-q" style="font-size:18px">「${hh(t5.zh)}」</div><div class="muted">提示：${hh(t5.h)}</div><div style="display:flex;gap:6px;margin-top:6px"><input class="hx-in" id="hx-i5" autocomplete="off"><button class="btn main" data-a="c5">确定</button></div>`;
  }
  box.innerHTML=h;
  box.querySelectorAll("[data-a]").forEach(b=>{b.onclick=function(){act(b.dataset.a);};});
  const sel=box.querySelector(".dm-sel");if(sel) sel.onchange=function(){DMV=sel.value;px();};
  ["hx-i3","hx-i5"].forEach(id=>{const i=document.getElementById(id);if(i){i.focus();i.onkeydown=function(ev){if(ev.key==="Enter"&&!ev.isComposing){ev.preventDefault();act(id==="hx-i3"?"c3":"c5");}};}});
}
function act(a){
  const e=E[P.i],t5=E[P.t5],c=a.split(":")[0],arg=a.split(":")[1];
  const err=s=>{if(P.errs.indexOf(s)<0) P.errs.push(s);};
  const sv=()=>{if(typeof save==="function") save();};
  if(c==="learned"){day().seen[e.g]=1;P.step=1;sv();return px();}
  if(c==="relearn"){P.step=0;return px();}
  if(c==="again"){P=newRound();KEY="";return render();}
  if(c==="next"){
    if(P.step===5){
      const d=day();d.n++;d.used.push(e.ja);
      if(!P.errs.length){d.done[e.g]=1;S.hxg=S.hxg||{};S.hxg[e.g]=(S.hxg[e.g]||0)+1;}
      else{S.hxm=S.hxm||{};S.hxm[e.g]=(S.hxm[e.g]||0)+1;}
      P.fin=true;sv();KEY="";return render();
    }
    P.step++;P.fb="";P.wait=false;return px();
  }
  if(c==="c2"){
    const ok=P.o2[+arg]===P.q;stat(2,ok);if(!ok) err("② 选语法");
    P.fb=(ok?`<div class="ok-h">✅ 对！</div>`:`<div class="ng-h">❌ 应该用「${hh(P.q)}」</div>`)+`<div class="muted">${hh(GR[e.g].lab)}：${hh(GR[e.g].m)}</div>`;
    P.wait=true;sv();return px();
  }
  if(c==="c3"){
    const v=norm(document.getElementById("hx-i3").value);if(!v) return;
    const ok=v===norm(e.v[1])||v===norm(e.v[2]);stat(3,ok);if(!ok) err("③ 变形");
    P.fb=(ok?`<div class="ok-h">✅ 对！「${hh(e.v[1])}」</div>`:`<div class="ng-h">❌ 正确是「${hh(e.v[1])}」</div>`)+`<div class="muted">规则：${hh(e.ch)}</div>`;
    P.wait=true;sv();return px();
  }
  if(c==="p4"){
    P.pk.push(+arg);
    if(P.pk.length===P.o4.length){
      const ok=P.pk.map(i=>P.o4[i]).join("")===e.ja.split(" ").join("");stat(4,ok);if(!ok) err("④ 语序");
      P.fb=(ok?`<div class="ok-h">✅ 对！</div>`:`<div class="ng-h">❌ 正确顺序是：</div>`)+`<div class="hx-q">${hh(e.ja)}</div>`;
      P.wait=true;sv();
    }
    return px();
  }
  if(c==="r4"){P.pk=[];return px();}
  if(c==="c5"){
    const raw=document.getElementById("hx-i5").value,v=norm(raw);if(!v) return;
    const ok=v.indexOf(norm(t5.v[1]))>=0||v.indexOf(norm(t5.v[2]))>=0;stat(5,ok);if(!ok) err("⑤ 造句");
    P.fb=(ok?`<div class="ok-h">✅ 说对了！</div>`:`<div class="ng-h">❌ 关键的变形不对，应该有「${hh(t5.v[1])}」</div>`)+`<div>你写的：${hh(raw)}</div><div>参考：<b>${hh(t5.ja)}</b></div>`;
    P.wait=true;sv();return px();
  }
}

let KEY="";
function render(){
  if(!ready()) return;
  const units=Array.prototype.find.call(document.querySelectorAll(".card"),c=>/的课程单元/.test(c.textContent)&&c.id!=="hx-card");
  const dash=document.getElementById("dash");if(!units&&!dash) return;
  let el=document.getElementById("hx-card");
  if(!el){el=document.createElement("div");el.id="hx-card";el.className="card";KEY="";}
  if(units){if(el.nextElementSibling!==units) units.parentNode.insertBefore(el,units);}
  else if(el.previousElementSibling!==dash) dash.parentNode.insertBefore(el,dash.nextSibling);
  const d=day(),gs=gsToday(),br=FOCUS?null:todayBr();
  const key=JSON.stringify([pid,today(),d.n,d.done,FOCUS,S.hxs,lim()]);
  if(key===KEY) return;KEY=key;
  const doneN=gs.filter(g=>d.done[g]).length;
  const st=(name,p,note)=>`<div class="hx-st"><b>${name}</b><div class="hx-bar"><i style="width:${p}%"></i></div><div style="color:#888">${note}</div></div>`;
  el.innerHTML=`<h3 style="margin-top:0">🎯 我的日语表达力</h3>
  ${mapHtml()}
  <div class="hx-steps">
   ${st("① 想表达",Math.min(100,d.n*10),"今天 "+d.n+" 轮")}
   ${st("② 选语法",pct(2),pct(2)+"%")}
   ${st("③ 变形",pct(3),pct(3)+"%")}
   ${st("④ 组句子",pct(4),pct(4)+"%")}
   ${st("⑤ 造句",pct(5),pct(5)+"%")}
  </div>
  <div><b>${FOCUS?"专练："+hh(GR[FOCUS].lab):"今天练："+(br==="all"?"全部混合":BRN[br])+"（"+BRD[br]+"）"}</b>
   ${FOCUS?` <button class="mini" data-x="unfocus">回到今天的分支</button>`:""}
   <span class="muted">　全套 ${doneN}/${gs.length}${doneN===gs.length?" 🎉 今日全套完成！还可以继续练":""}</span></div>
  <div class="hx-chips">${gs.map(g=>`<span class="${d.done[g]?"ok":""}">${d.done[g]?"✅":"⬜"} ${hh(GR[g].lab)}</span>`).join("")}</div>
  <div class="box" id="hx-px" style="margin-top:10px"></div>`;
  px();
  el.querySelectorAll("[data-g]").forEach(b=>{b.onclick=function(){const g=b.dataset.g;if(!avail(g)) return;FOCUS=g;P=newRound();KEY="";render();};});
  const uf=el.querySelector("[data-x=unfocus]");if(uf) uf.onclick=function(){FOCUS=null;P=newRound();KEY="";render();};
}
setInterval(function(){try{render();}catch(e){console.error(e);}},1000);
})();
