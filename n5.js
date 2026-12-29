// n5.js — yueyue 的 N5 练习：🔤 单词变形 / 🙇 单词敬体 / 💬 综合练习（情景对话）
// 按钮自动加在「📖 单词专项」后面：助词 · 听力 · 单词专项 · 单词变形 · 单词敬体 · 综合练习 · 综合测试
// 进度存在 S.n5，跟着云同步
(function(){

var RED = "#c0392b", BLUE = "#1f6fb2", GREEN = "#1e8449";

// ===== 词库（变形、敬体、情景对话用）=====
// p：v1 一类动词　v2 二类动词　v3 三类动词　i い形容词　na な形容词　n 名词
// zh：意思　m：放进中文句子里的说法（没有就用 zh）　s：日语例句（～是这个词）　c：中文例句（～是变形后的意思）
// x：容易搞错的词　xn：专门的易错说明　kg：适合出「敬体」题
var LEX = [
{k:"払う",r:"はらう",p:"v1",zh:"付（钱）",m:"付钱",s:"カードで～。",c:"刷卡～"},
{k:"送る",r:"おくる",p:"v1",zh:"寄、发送",m:"发",s:"メールを～。",c:"～邮件"},
{k:"着く",r:"つく",p:"v1",zh:"到达",m:"到",s:"駅に～。",c:"～车站"},
{k:"頑張る",r:"がんばる",p:"v1",zh:"努力、加油",m:"努力",s:"仕事を～。",c:"～工作"},
{k:"入れる",r:"いれる",p:"v2",zh:"放进、装进",m:"装",s:"袋に～。",c:"往袋子里～"},
{k:"始める",r:"はじめる",p:"v2",zh:"开始（做）",m:"开始",s:"仕事を～。",c:"～工作"},
{k:"疲れる",r:"つかれる",p:"v2",zh:"累",s:"仕事で～。",c:"因为工作～"},
{k:"試着する",r:"しちゃくする",p:"v3",zh:"试穿",s:"この服を～。",c:"～这件衣服"},
{k:"卒業する",r:"そつぎょうする",p:"v3",zh:"毕业",s:"大学を～。",c:"大学～"},
{k:"応募する",r:"おうぼする",p:"v3",zh:"应聘、报名",m:"应聘",s:"この仕事に～。",c:"～这份工作"},
{k:"会う",r:"あう",p:"v1",zh:"见面",m:"见",s:"友達に～。",c:"～朋友",kg:1},
{k:"買う",r:"かう",p:"v1",zh:"买",s:"パンを～。",c:"～面包",kg:1},
{k:"言う",r:"いう",p:"v1",zh:"说",s:"名前を～。",c:"～名字"},
{k:"歌う",r:"うたう",p:"v1",zh:"唱",s:"歌を～。",c:"～歌",kg:1},
{k:"洗う",r:"あらう",p:"v1",zh:"洗",s:"手を～。",c:"～手"},
{k:"使う",r:"つかう",p:"v1",zh:"用",s:"パソコンを～。",c:"～电脑",kg:1},
{k:"手伝う",r:"てつだう",p:"v1",zh:"帮忙",m:"帮",s:"母を～。",c:"～妈妈",kg:1},
{k:"習う",r:"ならう",p:"v1",zh:"学（跟人学）",m:"学",s:"ピアノを～。",c:"～钢琴",kg:1},
{k:"待つ",r:"まつ",p:"v1",zh:"等",s:"バスを～。",c:"～公交车",kg:1},
{k:"持つ",r:"もつ",p:"v1",zh:"拿、带",m:"带",s:"傘を～。",c:"～伞"},
{k:"立つ",r:"たつ",p:"v1",zh:"站",s:"ここに～。",c:"～在这里"},
{k:"書く",r:"かく",p:"v1",zh:"写",s:"手紙を～。",c:"～信",kg:1},
{k:"聞く",r:"きく",p:"v1",zh:"听",s:"音楽を～。",c:"～音乐",kg:1},
{k:"歩く",r:"あるく",p:"v1",zh:"走路",m:"走",s:"駅まで～。",c:"～到车站"},
{k:"働く",r:"はたらく",p:"v1",zh:"工作",s:"土曜日も～。",c:"星期六也～"},
{k:"行く",r:"いく",p:"v1",zh:"去",s:"学校へ～。",c:"～学校",kg:1,xn:"「行く」是一类动词，但た形、て形是例外：行った、行って（不是行いた、行いて）。"},
{k:"泳ぐ",r:"およぐ",p:"v1",zh:"游泳",s:"海で～。",c:"在海里～",kg:1},
{k:"話す",r:"はなす",p:"v1",zh:"说（话）",m:"说",s:"日本語を～。",c:"～日语",kg:1},
{k:"消す",r:"けす",p:"v1",zh:"关掉",m:"关",s:"電気を～。",c:"～灯"},
{k:"出す",r:"だす",p:"v1",zh:"交、寄出",m:"交",s:"宿題を～。",c:"～作业"},
{k:"遊ぶ",r:"あそぶ",p:"v1",zh:"玩",s:"公園で～。",c:"在公园～",kg:1},
{k:"呼ぶ",r:"よぶ",p:"v1",zh:"叫",s:"タクシーを～。",c:"～出租车"},
{k:"飲む",r:"のむ",p:"v1",zh:"喝",s:"コーヒーを～。",c:"～咖啡",kg:1},
{k:"読む",r:"よむ",p:"v1",zh:"读、看",m:"看",s:"本を～。",c:"～书",kg:1},
{k:"休む",r:"やすむ",p:"v1",zh:"休息",s:"～。",c:"～",kg:1},
{k:"住む",r:"すむ",p:"v1",zh:"住",s:"東京に～。",c:"～在东京"},
{k:"取る",r:"とる",p:"v1",zh:"拿、取",m:"拿",s:"塩を～。",c:"～盐"},
{k:"乗る",r:"のる",p:"v1",zh:"乘坐",m:"坐",s:"電車に～。",c:"～电车",kg:1},
{k:"作る",r:"つくる",p:"v1",zh:"做、制作",m:"做",s:"料理を～。",c:"～菜",kg:1},
{k:"座る",r:"すわる",p:"v1",zh:"坐",s:"いすに～。",c:"～在椅子上"},
{k:"終わる",r:"おわる",p:"v1",zh:"结束",s:"授業が～。",c:"课～"},
{k:"分かる",r:"わかる",p:"v1",zh:"懂、明白",m:"懂",s:"意味が～。",c:"～这个意思"},
{k:"降る",r:"ふる",p:"v1",zh:"（雨、雪）下",m:"下",s:"雨が～。",c:"～雨"},
{k:"帰る",r:"かえる",p:"v1",zh:"回去、回家",m:"回",s:"家に～。",c:"～家",x:1,kg:1},
{k:"入る",r:"はいる",p:"v1",zh:"进入",m:"进",s:"部屋に～。",c:"～房间",x:1},
{k:"走る",r:"はしる",p:"v1",zh:"跑",m:"跑步",s:"公園を～。",c:"在公园～",x:1},
{k:"切る",r:"きる",p:"v1",zh:"切、剪",m:"切",s:"野菜を～。",c:"～菜",x:1,xn:"「切る」看起来像二类，其实是一类（切ります、切らない）。注意：同样读「きる」的「着る（穿）」是二类（着ます、着ない），要分开记。"},
{k:"ある",r:"ある",p:"v1",zh:"有（东西）",m:"有",s:"時間が～。",c:"～时间"},
{k:"食べる",r:"たべる",p:"v2",zh:"吃",s:"パンを～。",c:"～面包",kg:1},
{k:"寝る",r:"ねる",p:"v2",zh:"睡觉",s:"十時に～。",c:"十点～"},
{k:"起きる",r:"おきる",p:"v2",zh:"起床",s:"六時に～。",c:"六点～"},
{k:"見る",r:"みる",p:"v2",zh:"看",s:"映画を～。",c:"～电影",kg:1},
{k:"着る",r:"きる",p:"v2",zh:"穿（上衣）",m:"穿",s:"コートを～。",c:"～大衣"},
{k:"出る",r:"でる",p:"v2",zh:"出去、离开",m:"出",s:"家を～。",c:"～门"},
{k:"教える",r:"おしえる",p:"v2",zh:"教",s:"日本語を～。",c:"～日语",kg:1},
{k:"開ける",r:"あける",p:"v2",zh:"打开",m:"开",s:"窓を～。",c:"～窗"},
{k:"閉める",r:"しめる",p:"v2",zh:"关上",m:"关",s:"ドアを～。",c:"～门"},
{k:"借りる",r:"かりる",p:"v2",zh:"借（别人的）",m:"借",s:"本を～。",c:"～书",kg:1},
{k:"浴びる",r:"あびる",p:"v2",zh:"淋（浴）",m:"冲",s:"シャワーを～。",c:"～澡"},
{k:"忘れる",r:"わすれる",p:"v2",zh:"忘记",m:"忘带",s:"傘を～。",c:"～伞"},
{k:"覚える",r:"おぼえる",p:"v2",zh:"记住",s:"単語を～。",c:"～单词"},
{k:"降りる",r:"おりる",p:"v2",zh:"下（车）",m:"下",s:"バスを～。",c:"～车"},
{k:"いる",r:"いる",p:"v2",zh:"在（人、动物）",m:"在",s:"兄は家に～。",c:"哥哥～家"},
{k:"する",r:"する",p:"v3",zh:"做",s:"宿題を～。",c:"～作业",kg:1},
{k:"来る",r:"くる",p:"v3",zh:"来",s:"友達が～。",c:"朋友～"},
{k:"勉強する",r:"べんきょうする",p:"v3",zh:"学习",s:"日本語を～。",c:"～日语",kg:1},
{k:"料理する",r:"りょうりする",p:"v3",zh:"做饭",s:"～。",c:"～",kg:1},
{k:"散歩する",r:"さんぽする",p:"v3",zh:"散步",s:"公園を～。",c:"在公园～",kg:1},
{k:"電話する",r:"でんわする",p:"v3",zh:"打电话",s:"母に～。",c:"～给妈妈",kg:1},
{k:"掃除する",r:"そうじする",p:"v3",zh:"打扫",s:"部屋を～。",c:"～房间",kg:1},
{k:"洗濯する",r:"せんたくする",p:"v3",zh:"洗衣服",s:"～。",c:"～"},
{k:"結婚する",r:"けっこんする",p:"v3",zh:"结婚",s:"～。",c:"～"},
{k:"高い",r:"たかい",p:"i",zh:"贵、高",m:"贵",s:"この店は～。",c:"这家店～"},
{k:"安い",r:"やすい",p:"i",zh:"便宜",s:"この店は～。",c:"这家店～"},
{k:"大きい",r:"おおきい",p:"i",zh:"大",s:"この部屋は～。",c:"这个房间～"},
{k:"小さい",r:"ちいさい",p:"i",zh:"小",s:"このかばんは～。",c:"这个包～"},
{k:"新しい",r:"あたらしい",p:"i",zh:"新",s:"この車は～。",c:"这辆车～"},
{k:"古い",r:"ふるい",p:"i",zh:"旧",s:"この車は～。",c:"这辆车～"},
{k:"暑い",r:"あつい",p:"i",zh:"热（天气）",m:"热",s:"東京は～。",c:"东京～"},
{k:"寒い",r:"さむい",p:"i",zh:"冷（天气）",m:"冷",s:"北海道は～。",c:"北海道～"},
{k:"冷たい",r:"つめたい",p:"i",zh:"冰、凉（东西）",m:"凉",s:"この水は～。",c:"这水～"},
{k:"難しい",r:"むずかしい",p:"i",zh:"难",s:"テストは～。",c:"考试～"},
{k:"易しい",r:"やさしい",p:"i",zh:"容易",s:"この問題は～。",c:"这道题～"},
{k:"面白い",r:"おもしろい",p:"i",zh:"有趣",m:"有意思",s:"この本は～。",c:"这本书～"},
{k:"楽しい",r:"たのしい",p:"i",zh:"开心、快乐",m:"开心",s:"旅行は～。",c:"旅行～"},
{k:"忙しい",r:"いそがしい",p:"i",zh:"忙",s:"仕事は～。",c:"工作～"},
{k:"おいしい",r:"おいしい",p:"i",zh:"好吃",s:"この料理は～。",c:"这道菜～"},
{k:"長い",r:"ながい",p:"i",zh:"长",s:"この川は～。",c:"这条河～"},
{k:"短い",r:"みじかい",p:"i",zh:"短",s:"夏休みは～。",c:"暑假～"},
{k:"広い",r:"ひろい",p:"i",zh:"宽敞",s:"この部屋は～。",c:"这个房间～"},
{k:"狭い",r:"せまい",p:"i",zh:"窄小",m:"小",s:"台所は～。",c:"厨房～"},
{k:"近い",r:"ちかい",p:"i",zh:"近",s:"駅は～。",c:"车站～"},
{k:"遠い",r:"とおい",p:"i",zh:"远",s:"駅は～。",c:"车站～"},
{k:"遅い",r:"おそい",p:"i",zh:"慢、晚",m:"慢",s:"このバスは～。",c:"这辆公交车～"},
{k:"多い",r:"おおい",p:"i",zh:"多",s:"人が～。",c:"人～"},
{k:"少ない",r:"すくない",p:"i",zh:"少",s:"人が～。",c:"人～"},
{k:"明るい",r:"あかるい",p:"i",zh:"明亮",m:"亮",s:"この部屋は～。",c:"这个房间～"},
{k:"暗い",r:"くらい",p:"i",zh:"暗",s:"この部屋は～。",c:"这个房间～"},
{k:"重い",r:"おもい",p:"i",zh:"重",s:"この荷物は～。",c:"这件行李～"},
{k:"軽い",r:"かるい",p:"i",zh:"轻",s:"この荷物は～。",c:"这件行李～"},
{k:"痛い",r:"いたい",p:"i",zh:"疼",s:"頭が～。",c:"头～"},
{k:"甘い",r:"あまい",p:"i",zh:"甜",s:"このケーキは～。",c:"这个蛋糕～"},
{k:"辛い",r:"からい",p:"i",zh:"辣",s:"このカレーは～。",c:"这个咖喱～"},
{k:"若い",r:"わかい",p:"i",zh:"年轻",s:"あの先生は～。",c:"那位老师～"},
{k:"かわいい",r:"かわいい",p:"i",zh:"可爱",s:"この猫は～。",c:"这只猫～"},
{k:"涼しい",r:"すずしい",p:"i",zh:"凉快",s:"秋は～。",c:"秋天～"},
{k:"暖かい",r:"あたたかい",p:"i",zh:"暖和",s:"春は～。",c:"春天～"},
{k:"いい",r:"いい",p:"i",zh:"好",s:"天気が～。",c:"天气～"},
{k:"悪い",r:"わるい",p:"i",zh:"不好、坏",m:"差",s:"天気が～。",c:"天气～"},
{k:"静か",r:"しずか",p:"na",zh:"安静",s:"この町は～。",c:"这个城镇～"},
{k:"元気",r:"げんき",p:"na",zh:"健康、有精神",m:"健康",s:"父は～。",c:"爸爸～"},
{k:"有名",r:"ゆうめい",p:"na",zh:"有名",m:"出名",s:"この店は～。",c:"这家店～"},
{k:"親切",r:"しんせつ",p:"na",zh:"热情、亲切",m:"热情",s:"店員さんは～。",c:"店员～"},
{k:"便利",r:"べんり",p:"na",zh:"方便",s:"この町は～。",c:"这个城镇～"},
{k:"好き",r:"すき",p:"na",zh:"喜欢",s:"猫が～。",c:"～猫"},
{k:"嫌い",r:"きらい",p:"na",zh:"讨厌",s:"野菜が～。",c:"～蔬菜",x:1},
{k:"上手",r:"じょうず",p:"na",zh:"擅长",s:"料理が～。",c:"～做菜"},
{k:"暇",r:"ひま",p:"na",zh:"有空",s:"週末は～。",c:"周末～"},
{k:"大変",r:"たいへん",p:"na",zh:"辛苦",s:"仕事は～。",c:"工作～"},
{k:"きれい",r:"きれい",p:"na",zh:"漂亮、干净",m:"干净",s:"この部屋は～。",c:"这个房间～",x:1},
{k:"にぎやか",r:"にぎやか",p:"na",zh:"热闹",s:"この町は～。",c:"这个城镇～"},
{k:"簡単",r:"かんたん",p:"na",zh:"简单",s:"このテストは～。",c:"这个考试～"},
{k:"丈夫",r:"じょうぶ",p:"na",zh:"结实",s:"このかばんは～。",c:"这个包～"},
{k:"大切",r:"たいせつ",p:"na",zh:"重要、珍贵",m:"重要",s:"この写真は～。",c:"这张照片～"},
{k:"学生",r:"がくせい",p:"n",zh:"学生",s:"兄は～。",c:"哥哥～"},
{k:"先生",r:"せんせい",p:"n",zh:"老师",s:"母は～。",c:"妈妈～"},
{k:"医者",r:"いしゃ",p:"n",zh:"医生",s:"父は～。",c:"爸爸～"},
{k:"会社員",r:"かいしゃいん",p:"n",zh:"公司职员",s:"姉は～。",c:"姐姐～"},
{k:"休み",r:"やすみ",p:"n",zh:"休息日",s:"土曜日は～。",c:"星期六～"},
{k:"留学生",r:"りゅうがくせい",p:"n",zh:"留学生",s:"王さんは～。",c:"小王～"},
{k:"日本人",r:"にほんじん",p:"n",zh:"日本人",s:"田中さんは～。",c:"田中～"},
{k:"大学生",r:"だいがくせい",p:"n",zh:"大学生",s:"弟は～。",c:"弟弟～"}
];

var FORMS = [["pres_p","敬体・现在"],["neg_p","敬体・否定"],["past_p","敬体・过去"],["pneg_p","敬体・过去否定"],
             ["pres","简体・现在"],["neg","简体・否定"],["past","简体・过去"],["pneg","简体・过去否定"],["te","て形"]];
var VLAB = {pres:"（辞书形）", neg:"（ない形）", past:"（た形）"};
var LAB = {v1:"动词・一类（五段动词）", v2:"动词・二类（一段动词）", v3:"动词・三类（不规则动词）", i:"い形容词", na:"な形容词", n:"名词"};

// ===== 敬体：场景和句型 =====
var SCENES = [
  {who:"部门领导", pol:1, why:"对上司要用敬体（です・ます）。"},
  {who:"老师", pol:1, why:"对老师要用敬体。"},
  {who:"第一次见面的人", pol:1, why:"对不认识、第一次见面的人用敬体。"},
  {who:"商店的店员", pol:1, why:"对店员、服务人员一般也用敬体，显得礼貌。"},
  {who:"公司的客户", pol:1, why:"对客户一定要用敬体（以后还会学更客气的敬语）。"},
  {who:"好朋友", pol:0, why:"对关系很近的朋友用简体，用敬体反而显得见外。"},
  {who:"妈妈", pol:0, why:"对家人用简体。"},
  {who:"弟弟", pol:0, why:"对家人、比自己小的人用简体。"},
  {who:"关系很好的同龄同事", pol:0, why:"对关系很好、年龄差不多的同事，私下可以用简体。（工作场合、不熟的同事还是用敬体）"}
];
var KT = [
  {zh:"问{who}：明天{x}吗？", pre:"明日、", fp:"pres_p", f:"pres", q:1, trap:1},
  {zh:"问{who}：昨天{x}了吗？", pre:"昨日、", fp:"past_p", f:"past", q:1, trap:1},
  {zh:"告诉{who}：我今天不{x}。", pre:"今日は", fp:"neg_p", f:"neg", q:0},
  {zh:"邀请{who}：要不要一起{x}？", pre:"一緒に", fp:"neg_p", f:"neg", q:1},
  {zh:"问{who}：{x}吗？", adj:1}
];

// ===== 综合练习：情景对话 =====
// 每行：[说话人, 日语（{} 是要填的地方）, 要填的词和形式 [[词, 形式], ...] 或 null, 中文, 说明]
var TALKS = [
{id:"t9", scene:"🛒 在便利店结账", who:"便利店的店员", pol:1, lines:[
  ["店员","お弁当は温めますか。",null,"便当要加热吗？"],
  ["我","はい、お願いします。",null,"要，麻烦了。"],
  ["店员","袋に{}か。",[["入れる","pres_p"]],"要装进袋子里吗？","店员问要不要做某事，用「〜ますか」。"],
  ["我","いいえ、かばんに{}から、大丈夫です。",[["入れる","pres_p"]],"不用，我放包里就行。","「大丈夫です」在这里是委婉地说「不用了」。"],
  ["店员","おはしはおつけしますか。",null,"需要筷子吗？"],
  ["我","はい、二つ{}ください。",[["入れる","te"]],"要，请放两双。","「〜てください」＝请…，前面用て形。"],
  ["我","カードで{}もいいですか。",[["払う","te"]],"可以刷卡付吗？","「〜てもいいですか」＝可以…吗？手段用「で」：カードで。"],
  ["店员","はい、こちらにお願いします。",null,"可以，请在这边刷。"]
]},
{id:"t10", scene:"🛒 在服装店试衣服", who:"商店的店员", pol:1, lines:[
  ["店员","何かお探しですか。",null,"您在找什么吗？"],
  ["我","はい、仕事で{}シャツを探しています。",[["着る","pres"]],"对，我在找上班穿的衬衫。","动词修饰名词时用简体，整句礼貌不礼貌看句尾。"],
  ["店员","こちらはいかがですか。とても{}よ。",[["軽い","pres_p"]],"这件怎么样？非常轻哦。"],
  ["我","いいですね。{}もいいですか。",[["試着する","te"]],"不错呢。可以试穿吗？","买衣服必备句：試着してもいいですか。"],
  ["店员","はい、どうぞ。試着室はあちらです。",null,"可以，请。试衣间在那边。"],

  ["我","ちょっと{}。もう少し大きいサイズは{}か。",[["小さい","pres_p"],["ある","pres_p"]],"有点小。有再大一点的尺码吗？","「もう少し＋形容词」＝再…一点。"],
  ["店员","はい、こちらです。",null,"有的，这件就是。"],
  ["我","ぴったりです。これに{}。",[["する","pres_p"]],"正合适。就要这件了。","「〜にします」＝决定要…，选东西、点餐都能用。"]
]},
{id:"t11", scene:"🛒 去店里换货", who:"商店的店员", pol:1, lines:[
  ["我","すみません、昨日ここでこのかばんを{}が、ほかの色と交換できますか。",[["買う","past_p"]],"不好意思，我昨天在这里买了这个包，能换别的颜色吗？","先用「〜ましたが」说明情况，再提要求，听起来更委婉。"],
  ["店员","はい。レシートはお持ちですか。",null,"可以。您带小票了吗？"],
  ["我","はい、これです。まだ一度も{}いません。",[["使う","te"]],"带了，给您。我还一次都没用过。","「まだ〜ていません」＝到现在还没…。"],
  ["店员","かしこまりました。何色がよろしいですか。",null,"好的。您想要什么颜色？"],
  ["我","黒は{}か。",[["ある","pres_p"]],"有黑色的吗？"],
  ["店员","申し訳ございません。黒は売り切れですが、青ならございます。",null,"非常抱歉，黑色卖完了，蓝色的有。"],
  ["我","じゃあ、青に{}。",[["する","pres_p"]],"那我要蓝色的。","「〜にします」＝决定要…。"]
]},
{id:"t12", scene:"💼 面试：自我介绍", who:"面试官", pol:1, lines:[
  ["面试官","まず、自己紹介をお願いします。",null,"首先请做一下自我介绍。"],
  ["我","王と申します。去年、大学を{}。",[["卒業する","past_p"]],"我姓王，去年大学毕业。","「と申します」是「と言います」的谦让说法。毕业用「大学を卒業する」。"],

  ["面试官","日本語はどのくらい勉強しましたか。",null,"日语学了多久？"],
  ["我","学校で二年間{}。今も毎日{}います。",[["勉強する","past_p"],["勉強する","te"]],"在学校学了两年，现在也每天在学。","已经结束的用「ました」，现在还在坚持的用「ています」。"],
  ["面试官","前の会社では、どんな仕事をしていましたか。",null,"在之前的公司做什么工作？"],
  ["我","メールを{}り、資料を{}りしていました。",[["送る","past"],["作る","past"]],"做发邮件、制作资料之类的工作。","「〜たり〜たりする」＝做做…、做做…，举例说明，前面用た形。"]
]},
{id:"t13", scene:"💼 面试：应聘理由和上班时间", who:"面试官", pol:1, lines:[
  ["面试官","どうしてこの仕事に{}か。",[["応募する","past_p"]],"为什么应聘这份工作？"],
  ["我","日本語を{}仕事がしたいからです。",[["使う","pres"]],"因为我想做用日语的工作。","「〜からです」用来回答理由。动词修饰「仕事」用简体。"],
  ["面试官","土曜日も{}ことができますか。",[["働く","pres"]],"星期六也能上班吗？","「动词原形＋ことができる」＝能够…。"],
  ["我","はい、大丈夫です。前の会社でも、土曜日に{}いました。",[["働く","te"]],"可以。在之前的公司，我星期六也上班。","「〜ていました」表示过去一段时间里经常做的事。"],
  ["面试官","いつから仕事を{}ことができますか。",[["始める","pres"]],"什么时候可以开始工作？","有「仕事を」，用他动词「始める」，不用「始まる」。"],
  ["我","来月からできます。一生懸命{}。",[["頑張る","pres_p"]],"下个月就可以。我会努力的。","表达决心用「頑張ります」。"],
  ["我","最後に、一つ{}もよろしいですか。",[["聞く","te"]],"最后，可以问一个问题吗？","「〜てもよろしいですか」比「〜てもいいですか」更客气。更正式可以说「伺ってもよろしいですか」。"],
  ["面试官","はい、どうぞ。",null,"可以，请说。"]
]},
{id:"t14", scene:"💼 打电话应聘兼职", who:"店长", pol:1, lines:[

  ["我","もしもし、アルバイトの求人を{}、お電話しました。",[["見る","te"]],"您好，我看到了兼职招聘，所以打来电话。","用て形连接前后两个动作：看到招聘，然后打电话。"],
  ["店长","ありがとうございます。飲食店で{}ことはありますか。",[["働く","past"]],"谢谢。您在餐饮店工作过吗？","「〜たことがある」＝做过…，前面用た形。"],
  ["我","いいえ、まだ{}ことがありません。でも、料理を{}のは好きです。",[["働く","past"],["作る","pres"]],"没有，还没做过。不过我喜欢做菜。","没有经验时，接着说自己的长处或兴趣，印象更好。"],
  ["店长","そうですか。では、明日の三時に面接に{}ください。",[["来る","te"]],"这样啊。那请明天三点来面试。","来る的て形读作「きて」。"],
  ["我","はい、三時に{}。よろしくお願いします。",[["行く","pres_p"]],"好的，我三点过去。请多关照。","去对方那里，日语用「行く」，不用「来る」。更客气可以说「伺います」。"]
]},
{id:"t15", scene:"💬 约朋友吃拉面", who:"好朋友", pol:0, lines:[
  ["朋友","今週の土曜日、時間{}？",[["ある","pres"]],"这周六有时间吗？","朋友之间常省略「が」，问句也不加「か」。"],
  ["我","うん、{}よ。どうしたの？",[["ある","pres"]],"嗯，有啊。怎么了？"],
  ["朋友","駅前に新しいラーメン屋ができたんだけど、一緒に{}？",[["行く","neg"]],"车站前新开了家拉面店，要不要一起去？","用「〜ない？」邀请朋友。"],
  ["我","いいね！そこ、まだ{}ことない。",[["行く","past"]],"好啊！那家我还没去过。","「〜たことない」＝没…过。行く的た形是例外：行った。"],
  ["朋友","じゃ、12時に駅で{}るね。",[["待つ","te"]],"那我12点在车站等你。","「待ってる」是「待っている」的口语说法。"],
  ["我","わかった。駅に{}ら、電話する。",[["着く","past"]],"知道了。到车站了给你打电话。","「た形＋ら」＝…之后、如果…。"]
]},
{id:"t16", scene:"💬 跟朋友说工作好累", who:"好朋友", pol:0, lines:[
  ["朋友","なんか元気ないね。どうしたの？",null,"你看起来没精神，怎么了？"],

  ["我","昨日、夜11時まで{}んだ。もう本当に{}。",[["働く","past"],["疲れる","past"]],"昨天工作到晚上11点。真的累死了。","「〜んだ」用来说明情况。「好累」日语用过去形「疲れた」。"],
  ["朋友","えー、それは{}ね。",[["大変","pres"]],"啊，那也太辛苦了。","な形容词的简体＋ね：大変だね。安慰朋友很常用。"],
  ["我","うん。昨日はあまり{}ないし。",[["寝る","te"]],"嗯，而且昨天也没怎么睡。","「寝てない」是「寝ていない」的口语说法。句尾「し」表示补充理由。"],
  ["朋友","無理しないで、今日はゆっくり{}ね。",[["休む","te"]],"别勉强，今天好好休息哦。","「〜てね」是对朋友温和的提醒。"],
  ["我","ありがとう。話を{}くれてうれしい。",[["聞く","te"]],"谢谢。你能听我说，我很开心。","「〜てくれる」＝别人为我做…，带有感谢的语气。"]
]},
{id:"t17", scene:"💬 和朋友聊寒假旅行", who:"好朋友", pol:0, lines:[
  ["朋友","この前の冬休み、どこか{}？",[["行く","past"]],"上次寒假去哪儿了吗？"],
  ["我","うん、北海道に{}きた。",[["行く","te"]],"嗯，去了趟北海道。","「行ってきた」＝去了一趟（已经回来了）。"],
  ["朋友","いいなあ。北海道、{}？",[["寒い","past"]],"真好啊。当时北海道冷吗？","问的是当时的情况，用过去形。"],
  ["我","うん、すごく{}。でも、景色はとても{}。",[["寒い","past"],["きれい","past"]],"嗯，特别冷。不过景色非常漂亮。","「きれい」是な形容词：きれいだった，不说「きれかった」。"],
  ["朋友","わたしも一度{}みたいな。",[["行く","te"]],"我也想去一次看看。","「〜てみたい」＝想试着…。句尾「な」是自言自语的感叹。"],
  ["我","じゃ、来年は一緒に{}？",[["行く","neg"]],"那明年要不要一起去？","用「〜ない？」邀请朋友。"]
]},
{id:"t1", scene:"和同事商量吃午饭", who:"关系好的同事", pol:0, lines:[
  ["同事","お昼、何{}？",[["食べる","pres"]],"午饭吃什么？","关系好的同事之间用简体：动词直接用原形，问句不加「か」。"],
  ["我","まだ何を{}か決めてない。",[["食べる","pres"]],"还没想好吃什么。","「何を食べるか」是嵌在句子里的部分，用简体。「決めてない」是「決めていない」的口语说法，意思是「还没决定」。"],
  ["同事","好きな料理とかある？",null,"有喜欢的菜吗？"],
  ["我","インド料理を{}のが好き。",[["食べる","pres"]],"我喜欢吃印度菜。","「〜のが好き」前面用动词原形：食べるのが好き＝喜欢吃。"],
  ["同事","近くのインド料理のお弁当、{}ことある？けっこうおいしいよ。",[["食べる","past"]],"你吃过附近那家印度菜便当吗？挺好吃的哦。","「〜たことがある」＝做过…（经验），前面用た形。口语里常省略「が」。"],
  ["我","ううん、まだ{}ことない。今度{}みたい。",[["食べる","past"],["食べる","te"]],"没有，还没吃过。下次想去尝尝。","「〜たことない」＝没…过；「〜てみたい」＝想试着…，前面用て形。"]
]},
{id:"t2", scene:"和部门领导聊午饭", who:"部门领导", pol:1, lines:[
  ["部长","お昼、何{}？",[["食べる","pres"]],"午饭吃什么？","上司对下属可以用简体，但你回答时要用敬体。"],
  ["我","まだ何を{}か決めていません。",[["食べる","pres"]],"还没想好吃什么。","整句用敬体（決めていません），但嵌在中间的「何を食べるか」仍然用简体。"],
  ["部长","好きな料理はある？",null,"有喜欢的菜吗？"],
  ["我","インド料理を{}のが好きです。",[["食べる","pres"]],"我喜欢吃印度菜。","敬体只体现在句尾（好きです），「食べるのが」这部分保持原形。"],
  ["部长","近くのインド料理の弁当、{}ことある？",[["食べる","past"]],"你吃过附近那家印度菜便当吗？"],
  ["我","いいえ、まだ{}ことがありません。今度{}みたいです。",[["食べる","past"],["食べる","te"]],"没有，还没吃过。下次想去尝尝。","对上司说「ことがありません」「みたいです」，句尾用敬体。"],
  ["我","部長はもうお昼を{}か。",[["食べる","past_p"]],"部长您已经吃过午饭了吗？","直接问上司时，动词用ます形：食べましたか。"]
]},
{id:"t3", scene:"和妈妈说周末的安排", who:"妈妈", pol:0, lines:[
  ["妈妈","日曜日、どこか{}？",[["行く","pres"]],"星期天要去哪儿吗？","对家人用简体。"],
  ["我","うん、友達と映画を見に{}。",[["行く","pres"]],"嗯，和朋友去看电影。","「見に行く」＝去看：ます形去掉ます＋に＋行く。"],
  ["妈妈","何時に{}？",[["帰る","pres"]],"几点回来？","「帰る」是一类动词（例外），不是二类。"],
  ["我","6時ごろ。晩ご飯は家で{}よ。",[["食べる","pres"]],"6点左右。晚饭在家吃哦。"],
  ["妈妈","先週も映画に{}？",[["行く","past"]],"上周也去看电影了吗？","「行く」的た形是例外：行った（不是行いた）。"],
  ["我","ううん、先週は{}。雨だったから。",[["行く","pneg"]],"没有，上周没去。因为下雨了。","「上周没去」是过去某个时间没做，用「〜なかった」。"]
]},
{id:"t4", scene:"在商店买伞", who:"商店的店员", pol:1, lines:[
  ["店员","いらっしゃいませ。",null,"欢迎光临。"],
  ["我","すみません、傘は{}か。",[["ある","pres_p"]],"请问，有伞吗？","对店员用敬体：あります。东西「有」用ある，人和动物用いる。"],
  ["店员","はい、こちらに{}。",[["ある","pres_p"]],"有的，在这边。"],
  ["我","この青い傘は{}か。",[["高い","pres_p"]],"这把蓝色的伞贵吗？","い形容词的敬体：后面直接加です。"],
  ["店员","いいえ、{}よ。1,000円です。",[["高い","neg_p"]],"不贵哦，1000日元。","い形容词否定：去掉い加くない，敬体再加です。"],
  ["我","じゃ、これを{}。",[["買う","pres_p"]],"那我买这个。","「買います」用现在形表示马上要做的事。"]
]},
{id:"t5", scene:"向路人问路", who:"第一次见面的人", pol:1, lines:[
  ["我","すみません、駅はどこですか。",null,"请问，车站在哪里？"],
  ["路人","駅ですか。この道をまっすぐ{}ください。",[["行く","te"]],"车站啊，请沿这条路一直走。","「〜てください」＝请…，前面用て形。行く的て形是例外：行って。"],
  ["我","ここから{}か。",[["遠い","pres_p"]],"离这里远吗？"],
  ["路人","いいえ、{}。歩いて5分ぐらいです。",[["遠い","neg_p"]],"不远，走路5分钟左右。"],
  ["我","{}。ありがとうございます。",[["分かる","past_p"]],"明白了，谢谢。","「わかりました」是「明白了」的固定说法，用过去形。"]
]},
{id:"t6", scene:"和好朋友聊电影", who:"好朋友", pol:0, lines:[
  ["朋友","昨日の映画、{}？",[["見る","past"]],"昨天那部电影看了吗？"],
  ["我","うん、{}よ。すごく{}。",[["見る","past"],["面白い","past"]],"嗯，看了。特别有意思。","い形容词过去：去い加かった。"],
  ["朋友","いいなあ。わたしは昨日、時間がなくて{}。",[["見る","pneg"]],"真好啊。我昨天没时间，没看成。","「昨天没看」是过去某个时间没做，用「見なかった」。如果是「到现在还没看」，要说「まだ見ていない」。"],
  ["我","じゃあ、週末一緒に{}？",[["行く","neg"]],"那周末一起去吧？","用否定形问「〜ない？」是朋友之间常用的邀请方式。"],
  ["朋友","うん、{}！",[["行く","pres"]],"好，去！","对朋友用简体。"]
]},
{id:"t7", scene:"老师问作业", who:"老师", pol:1, lines:[
  ["老师","宿題はもう{}か。",[["する","past_p"]],"作业已经做了吗？","「もう〜ましたか」＝已经…了吗？"],
  ["我","すみません、まだ{}いません。",[["する","te"]],"对不起，还没做。","回答「还没…」用「まだ〜ていません」，不说「まだしませんでした」。"],
  ["老师","そうですか。明日までに{}くださいね。",[["出す","te"]],"这样啊，请明天之前交哦。","「〜てください」前面用て形；出す的て形是出して。"],
  ["我","はい、今晩{}。",[["書く","pres_p"]],"好的，今天晚上写。","现在形（〜ます）也可以表示将来要做的事。"]
]},
{id:"t8", scene:"和不太熟的同事闲聊", who:"不太熟的同事", pol:1, lines:[
  ["同事","今日は{}ね。",[["寒い","pres_p"]],"今天好冷啊。","不熟的同事之间用敬体。"],
  ["我","そうですね。昨日はもっと{}よ。",[["寒い","past_p"]],"是啊，昨天更冷呢。","い形容词敬体过去：寒かったです（不能说寒いでした）。"],
  ["同事","週末は{}か。",[["暇","pres_p"]],"周末有空吗？","な形容词敬体：后面加です。"],
  ["我","いいえ、あまり{}。引っ越しがあるので。",[["暇","neg_p"]],"不，不太有空，因为要搬家。","な形容词敬体否定：暇じゃありません。「あまり〜ない」＝不太…。"],
  ["同事","それは{}ね。",[["大変","pres_p"]],"那可真辛苦啊。"]
]}
];

// ===== 小工具 =====
function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function shuf(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
function col(t, c){ return '<b style="color:' + c + '">' + t + '</b>'; }
function lexOf(k){ for (var i = 0; i < LEX.length; i++) if (LEX[i].k === k) return LEX[i]; return null; }

function store(){
  var d = {conj:{done:0, ok:0, wrong:{}}, kg:{done:0, ok:0, wrong:{}}, talk:{best:{}}};
  if (window.S && typeof S === "object") {
    if (!S.n5) S.n5 = d;
    ["conj", "kg", "talk"].forEach(function(k){ if (!S.n5[k]) S.n5[k] = d[k]; });
    if (!S.n5.conj.wrong) S.n5.conj.wrong = {};
    if (!S.n5.kg.wrong) S.n5.kg.wrong = {};
    if (!S.n5.talk.best) S.n5.talk.best = {};
    return S.n5;
  }
  try { return Object.assign(d, JSON.parse(localStorage.getItem("jp-n5")) || {}); } catch(e){ return d; }
}
function persist(st){
  if (window.S && typeof S === "object") { if (typeof window.save === "function") window.save(); }
  else { try { localStorage.setItem("jp-n5", JSON.stringify(st)); } catch(e){} }
}

// ===== 朗读 =====
function jaVoice(){ var v = (window.speechSynthesis && speechSynthesis.getVoices()) || []; return v.filter(function(x){ return /^ja/i.test(x.lang); })[0]; }
function say(t, slow){
  if (!window.speechSynthesis) { alert("这个浏览器不支持朗读"); return; }
  speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(t); u.lang = "ja-JP"; u.rate = slow ? 0.6 : 0.9;
  var v = jaVoice(); if (v) u.voice = v;
  speechSynthesis.speak(u);
}
function sayLines(lines){
  if (!window.speechSynthesis) { alert("这个浏览器不支持朗读"); return; }
  speechSynthesis.cancel();
  var roles = [], v = jaVoice();
  lines.forEach(function(l){
    if (roles.indexOf(l[0]) < 0) roles.push(l[0]);
    var u = new SpeechSynthesisUtterance(l[1]); u.lang = "ja-JP"; u.rate = 0.9;
    if (v) u.voice = v;
    u.pitch = roles.indexOf(l[0]) % 2 ? 0.8 : 1.2;
    speechSynthesis.speak(u);
  });
}

// ===== 变形引擎 =====
var ROW = {"う":"わいうえお","く":"かきくけこ","ぐ":"がぎぐげご","す":"さしすせそ","つ":"たちつてと","ぬ":"なにぬねの","ぶ":"ばびぶべぼ","む":"まみむめも","る":"らりるれろ"};
var TE = {"う":"っ","つ":"っ","る":"っ","む":"ん","ぶ":"ん","ぬ":"ん","く":"い","ぐ":"い","す":"し"};
function vForms(w, s){
  var f, b;
  if (w.p === "v2") { b = s.slice(0, -1); f = {pres:s, neg:b + "ない", past:b + "た", pneg:b + "なかった", te:b + "て", m:b}; }
  else if (w.p === "v3") {
    if (/する$/.test(s)) { b = s.slice(0, -2); f = {pres:s, neg:b + "しない", past:b + "した", pneg:b + "しなかった", te:b + "して", m:b + "し"}; }
    else { var kj = s.charAt(0) === "来"; f = {pres:s, neg:kj ? "来ない" : "こない", past:kj ? "来た" : "きた", pneg:kj ? "来なかった" : "こなかった", te:kj ? "来て" : "きて", m:kj ? "来" : "き"}; }
  } else {
    var c = s.slice(-1); b = s.slice(0, -1);
    var a = b + ROW[c].charAt(0), iku = w.r === "いく", voiced = "むぶぬぐ".indexOf(c) >= 0 && !iku, tt = iku ? "っ" : TE[c];
    f = {pres:s, neg:w.r === "ある" ? "ない" : a + "ない", pneg:w.r === "ある" ? "なかった" : a + "なかった",
         past:b + tt + (voiced ? "だ" : "た"), te:b + tt + (voiced ? "で" : "て"), m:b + ROW[c].charAt(1)};
  }
  f.pres_p = f.m + "ます"; f.neg_p = f.m + "ません"; f.past_p = f.m + "ました"; f.pneg_p = f.m + "ませんでした";
  return f;
}
function aForms(w, s){
  if (w.p === "i") {
    var b = w.r === "いい" ? "よ" : s.slice(0, -1);
    return {pres:s, neg:b + "くない", past:b + "かった", pneg:b + "くなかった", te:b + "くて",
            pres_p:s + "です", neg_p:b + "くないです", past_p:b + "かったです", pneg_p:b + "くなかったです"};
  }
  return {pres:s + "だ", neg:s + "じゃない", past:s + "だった", pneg:s + "じゃなかった", te:s + "で",
          pres_p:s + "です", neg_p:s + "じゃありません", past_p:s + "でした", pneg_p:s + "じゃありませんでした"};
}
var FC = {};
function forms(w){
  if (!FC[w.k + w.p]) { var fn = w.p.charAt(0) === "v" ? vForms : aForms; FC[w.k + w.p] = {k:fn(w, w.k), r:fn(w, w.r)}; }
  return FC[w.k + w.p];
}
function polite(f){ return /_p$/.test(f); }
function plainOf(f){ return f.replace(/_p$/, ""); }
function formName(w, f){ var n = ""; FORMS.forEach(function(x){ if (x[0] === f) n = x[1]; }); return n + (w.p.charAt(0) === "v" && VLAB[f] ? VLAB[f] : ""); }
function base(w){ return w.m || w.zh.replace(/（.*?）/g, "").split("、")[0]; }
function stemI(w){ return w.r === "いい" ? "よ" : w.k.slice(0, -1); }
// 选项里显示的写法（来る的读音会变，所以带上读音）
function disp(w, f){ var F = forms(w); return w.r === "くる" ? F.k[f] + "（" + F.r[f] + "）" : F.k[f]; }

// 变形后的意思：否定红、过去蓝、礼貌说法绿
function meanCore(w, f){
  var b = base(w), pf = plainOf(f), nw = /^有/.test(b) ? "没" : "不", then = "（" + col("那时", BLUE) + "）";
  if (w.p === "n") return {pres:"是" + b, neg:col("不是", RED) + b, past:then + "是" + b, pneg:then + col("不是", RED) + b, te:"是" + b + "，（而且）…"}[pf];
  if (w.p === "i" || w.p === "na") return {pres:b, neg:col(nw, RED) + b, past:then + b, pneg:then + col(nw, RED) + b, te:b + "，（而且）…"}[pf];
  var state = /^(有|在)/.test(b), pn = /^在/.test(b) ? "不" : "没";
  return {pres:b, neg:col(nw, RED) + b, past:state ? then + b : b + col("了", BLUE), pneg:then + col(pn, RED) + b, te:b + "，（然后）…"}[pf];
}
function meaning(w, f){ return meanCore(w, f) + (polite(f) ? " " + col("（礼貌说法）", GREEN) : ""); }
function example(w, f){
  if (f === "te" || !w.s) return null;
  return {ja:w.s.replace("～", forms(w).k[f]), zh:w.c.replace("～", meanCore(w, f))};
}

var VRULE = {
  v1:{pres:"辞书形就是词典里的原形，简体现在时直接用。",
      neg:"词尾的う段音变成あ段音，再加「ない」。以「う」结尾的要变成「わ」（買う→買わない）。",
      past:"た形有音变：う・つ・る→った，む・ぶ・ぬ→んだ，く→いた，ぐ→いだ，す→した。例外：行く→行った。",
      pneg:"先变成ない形（词尾う段→あ段＋ない），再把「ない」变成「なかった」。",
      te:"て形的音变和た形一样，只是把た换成て：う・つ・る→って，む・ぶ・ぬ→んで，く→いて，ぐ→いで，す→して。例外：行く→行って。",
      m:"先变成ます形：词尾的う段音变成い段音（飲む→飲み），再加"},
  v2:{pres:"辞书形就是词典里的原形，简体现在时直接用。", neg:"去掉词尾「る」，加「ない」。", past:"去掉词尾「る」，加「た」。",
      pneg:"去掉词尾「る」，加「なかった」。", te:"去掉词尾「る」，加「て」。", m:"去掉词尾「る」，再加"},
  v3:"三类动词只有「する」「来る」（还有「〜する」），要单独记：する→します・しない・した・しなかった・して；来る→来ます（きます）・来ない（こない）・来た（きた）・来なかった（こなかった）・来て（きて）。注意「来」的读音会变。"
};
var MASU = {pres:"「ます」", neg:"「ません」（否定）", past:"「ました」（过去）", pneg:"「ませんでした」（过去否定）"};
function rule(w, f){
  var p = w.p, pf = plainOf(f), pol = polite(f);
  if (p === "v3") return VRULE.v3;
  if (p === "v1" || p === "v2") {
    if (w.r === "ある" && !pol && (pf === "neg" || pf === "pneg")) return "「ある」是特殊的：否定直接说「ない」，过去否定说「なかった」（不能说あらない）。";
    return pol ? VRULE[p].m + MASU[pf] + "。" : VRULE[p][pf];
  }
  if (p === "i") {
    var t = {pres:pol ? "原形后面直接加「です」。" : "原形直接用。",
      neg:"去掉词尾「い」，加「くない」" + (pol ? "，再加「です」（更正式的说法是〜くありません）" : "") + "。",
      past:"去掉词尾「い」，加「かった」" + (pol ? "，再加「です」" : "") + "。",
      pneg:"去掉词尾「い」，加「くなかった」" + (pol ? "，再加「です」（更正式的说法是〜くありませんでした）" : "") + "。",
      te:"去掉词尾「い」，加「くて」（表示「又…又…」）。"}[pf];
    if (w.r === "いい") t += "「いい」变形时要换成「よ」：よくない、よかった、よくなかった。";
    return t;
  }
  return {pres:pol ? "后面加「です」。" : "后面加「だ」（问句和口语里常常省略）。",
    neg:pol ? "后面加「じゃありません」（书面说法是ではありません，口语也说じゃないです）。" : "后面加「じゃない」（书面说法是ではない）。",
    past:pol ? "后面加「でした」。" : "后面加「だった」。",
    pneg:pol ? "后面加「じゃありませんでした」（也可以说じゃなかったです）。" : "后面加「じゃなかった」。",
    te:"后面加「で」（表示「又…又…」）。"}[pf];
}
function trapNote(w, f){
  var pf = plainOf(f), n = [];
  if (w.xn) n.push(w.xn);
  else if (w.p === "v1" && w.x) n.push("「" + w.k + "」看起来像二类动词（る前面是い段或え段音），其实是一类，要特别记。常见的例外：帰る、入る、走る、切る、知る。");
  if (w.p === "na" && w.x) n.push("「" + w.k + "」以「い」结尾，但它是な形容词，不能变成〜くない、〜かった。");
  if (w.p.charAt(0) === "v" && pf === "pneg") n.push("「还没" + base(w) + "」不是〜なかった，而是「まだ〜ていない」。〜なかった是过去某个时间没做，事情已经过去了；まだ〜ていない是到现在还没做，之后可能会做。");
  if (w.p === "i" && pf !== "pres" && pf !== "te") n.push("い形容词不能像名词那样加じゃない、でした：要说「" + stemI(w) + "くない」「" + stemI(w) + "かったです」，不说「" + w.k + "じゃない」「" + w.k + "でした」。");
  return n;
}
// 常见的错误变形（当作陷阱选项）
function wrongOf(w, f){
  var pf = plainOf(f), pol = polite(f), s = w.k;
  if (w.p === "i" && w.r !== "いい") {
    if (pf === "neg") return s + (pol ? "じゃありません" : "じゃない");
    if (pf === "past") return pol ? s + "でした" : s + "だった";
    if (pf === "pneg") return s + (pol ? "じゃありませんでした" : "じゃなかった");
  }
  if (w.p === "v1" && w.x) {
    var b = s.slice(0, -1);
    if (pol) return b + {pres:"ます", neg:"ません", past:"ました", pneg:"ませんでした"}[pf];
    return {neg:b + "ない", past:b + "た", pneg:b + "なかった", te:b + "て"}[pf] || null;
  }
  if (w.p === "na" && w.x) { var st = s.slice(0, -1); if (pf === "neg") return st + "くない"; if (pf === "past") return st + "かった"; }
  if (w.r === "くる" && pf === "neg" && !pol) return "来ない（きない）";
  if (w.r === "ある" && pf === "neg" && !pol) return "あらない";
  if (w.r === "いく" && (pf === "past" || pf === "te") && !pol) return pf === "past" ? "行いた" : "行いて";
  return null;
}
function optionsFor(w, f){
  var right = disp(w, f), wr = wrongOf(w, f), opts = [right];
  if (wr && wr !== right) opts.push(wr);
  shuf(FORMS.map(function(x){ return disp(w, x[0]); })).forEach(function(o){ if (opts.length < 4 && opts.indexOf(o) < 0) opts.push(o); });
  return {right:right, wrong:wr, opts:shuf(opts)};
}
// 答案说明（单词变形、情景对话共用）
function explainHtml(w, f, chosen){
  var F = forms(w), ex = example(w, f), wr = wrongOf(w, f), notes = trapNote(w, f);
  var h = '<div class="note" style="line-height:1.9">' +
    '<div><b>答案：</b><span style="font-size:19px">' + esc(F.k[f]) + '</span>' + (F.k[f] !== F.r[f] ? '（' + esc(F.r[f]) + '）' : '') +
    ' <button class="mini" data-n5say="' + esc(F.r[f]) + '">🔊</button></div>' +
    '<div><b>意思：</b>' + meaning(w, f) + '</div>' +
    (ex ? '<div><b>例句：</b>' + esc(ex.ja) + ' <button class="mini" data-n5say="' + esc(ex.ja) + '">🔊</button><br><span class="muted">' + ex.zh + '</span></div>' : '') +
    '<div><b>词性：</b>' + LAB[w.p] + '</div>' +
    '<div><b>变形规则：</b>' + esc(rule(w, f)) + '</div></div>';
  if (chosen && wr && chosen === wr) h += '<div class="diag">你选的「' + esc(wr) + '」是很常见的错误变形。</div>';
  if (notes.length) h += '<div class="hint">⚠️ ' + notes.map(esc).join('<br>⚠️ ') + '</div>';
  return h;
}

// ===== 弹出窗口 =====
function panel(){
  var ov = document.getElementById("n5-ov");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "n5-ov";
    ov.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:9000;overflow:auto;padding:16px";
    ov.innerHTML = '<div class="card" id="n5-box" style="max-width:640px;margin:20px auto"></div>';
    document.body.appendChild(ov);
  }
  return document.getElementById("n5-box");
}
function closePanel(){ if (window.speechSynthesis) speechSynthesis.cancel(); var ov = document.getElementById("n5-ov"); if (ov) ov.remove(); }
function open(kind){ ({conj:conjMenu, kg:kgMenu, talk:talkMenu})[kind](); }
function bind(map){ Object.keys(map).forEach(function(id){ var e = document.getElementById(id); if (e) e.onclick = map[id]; }); }
document.addEventListener("click", function(e){
  var b = e.target.closest && e.target.closest("[data-n5say]");
  if (b) { e.preventDefault(); say(b.getAttribute("data-n5say")); }
});
function finishRound(title, score, n, again, menu){
  panel().innerHTML = '<div class="celebrate" style="text-align:center;font-size:18px"><div style="font-size:34px">' +
    (score / n >= 0.9 ? "⭐⭐⭐" : score / n >= 0.7 ? "⭐⭐" : score / n >= 0.5 ? "⭐" : "💪") + '</div>' + title + ' 本轮 ' + score + ' / ' + n + '</div>' +
    '<div class="btns"><button class="btn main" id="n5-again">再来一轮</button><button class="btn" id="n5-menu">返回</button><button class="btn" id="n5-close">关闭</button></div>';
  bind({"n5-again":again, "n5-menu":menu, "n5-close":closePanel});
}

// ===== 🔤 单词变形 =====
var CJ = {list:[], i:0, score:0, answered:false, filter:"all"};
function conjMenu(){
  var st = store().conj, nw = Object.keys(st.wrong).length, rate = st.done ? Math.round(st.ok / st.done * 100) : 0;
  panel().innerHTML = '<div class="qhead">🔤 单词变形</div>' +
    '<div class="muted">看原词和要变成的形式，选出正确的变形。答完会告诉你：变形后的意思（' + col("否定", RED) + '・' + col("过去", BLUE) + '・' + col("礼貌说法", GREEN) + '）、例句、词性和几类动词、变形规则。</div>' +
    '<div class="muted" style="margin-top:6px">已做 ' + st.done + ' 题 · 正确率 ' + rate + '% · 错题 ' + nw + ' 道</div>' +
    '<div class="btns"><button class="btn main" id="c-all">全部 10 题</button><button class="btn" id="c-v">只练动词</button>' +
    '<button class="btn" id="c-a">只练形容词</button><button class="btn" id="c-n">只练名词</button>' +
    '<button class="btn" id="c-w"' + (nw ? '' : ' disabled') + '>错题重练（' + nw + '）</button><button class="btn" id="c-x">关闭</button></div>';
  bind({"c-all":function(){ conjStart("all"); }, "c-v":function(){ conjStart("v"); }, "c-a":function(){ conjStart("a"); },
        "c-n":function(){ conjStart("n"); }, "c-w":function(){ conjStart("wrong"); }, "c-x":closePanel});
}
function conjStart(filter){
  var st = store().conj, list = [];
  CJ.filter = filter;
  if (filter === "wrong") {
    shuf(Object.keys(st.wrong)).forEach(function(key){ var p = key.split("|"), w = lexOf(p[0]); if (w) list.push({w:w, f:p[1]}); });
  } else {
    var ws = LEX.filter(function(w){
      return filter === "all" || (filter === "v" ? w.p.charAt(0) === "v" : filter === "a" ? (w.p === "i" || w.p === "na") : w.p === "n");
    });
    for (var i = 0; i < 10; i++) list.push({w:pick(ws), f:pick(FORMS)[0]});
  }
  CJ.list = list; CJ.i = 0; CJ.score = 0; CJ.answered = false;
  conjRender();
}
function conjRender(){
  if (CJ.i >= CJ.list.length) return finishRound("🔤 单词变形", CJ.score, CJ.list.length, function(){ conjStart(CJ.filter); }, conjMenu);
  var it = CJ.list[CJ.i], w = it.w, o = optionsFor(w, it.f);
  it.right = o.right;
  panel().innerHTML = '<div class="qtop">🔤 单词变形 · ' + (CJ.i + 1) + ' / ' + CJ.list.length + '</div>' +
    '<div class="qhead">变成下面的形式</div>' +
    '<div class="box"><span class="big">「' + esc(w.k) + '」</span>' + (w.k !== w.r ? '（' + esc(w.r) + '）' : '') +
    ' <span class="muted">' + esc(w.zh) + '</span><div style="margin-top:6px">→ <b>' + formName(w, it.f) + '</b></div></div>' +
    o.opts.map(function(x){ return '<button class="opt" data-v="' + esc(x) + '">' + esc(x) + '</button>'; }).join("") +
    '<div id="n5-fb"></div><div class="btns"><button class="link" id="n5-quit">结束返回</button></div>';
  panel().querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){ conjAnswer(b); }; });
  bind({"n5-quit":conjMenu});
}
function conjAnswer(b){
  if (CJ.answered) return; CJ.answered = true;
  var it = CJ.list[CJ.i], v = b.getAttribute("data-v"), ok = v === it.right, st = store(), key = it.w.k + "|" + it.f;
  st.conj.done++;
  if (ok) { st.conj.ok++; CJ.score++; if (st.conj.wrong[key] && --st.conj.wrong[key] <= 0) delete st.conj.wrong[key]; }
  else st.conj.wrong[key] = 2;   // 错题要连续答对 2 次才移出
  persist(st);
  panel().querySelectorAll(".opt").forEach(function(x){
    x.disabled = true;
    if (x.getAttribute("data-v") === it.right) x.classList.add("right"); else if (x === b) x.classList.add("wrong");
  });
  document.getElementById("n5-fb").innerHTML = (ok ? '<div class="ok-h">✅ 正确！</div>' : '<div class="ng-h">❌ 正确答案是「' + esc(it.right) + '」</div>') +
    explainHtml(it.w, it.f, v) + '<div class="btns"><button class="btn main" id="n5-next">下一题</button></div>';
  bind({"n5-next":function(){ CJ.i++; CJ.answered = false; conjRender(); }});
}

// ===== 🙇 单词敬体 =====
var KG = {list:[], i:0, score:0, answered:false};
function kgBuild(ti, w, si){
  var t = KT[ti], sc = SCENES[si], F = forms(w).k, x = w.c.replace("～", base(w)), pol, pla, trap = null;
  if (t.adj) {
    pol = w.s.replace("～", F.pres_p).replace(/。$/, "か。");
    pla = w.s.replace("～", w.k).replace(/。$/, "？");
    if (w.p === "na") trap = w.s.replace("～", w.k + "だ").replace(/。$/, "ですか。");
  } else {
    pol = t.pre + w.s.replace("～", F[t.fp]);
    pla = t.pre + w.s.replace("～", F[t.f]);
    if (t.q) { pol = pol.replace(/。$/, "か。"); pla = pla.replace(/。$/, "？"); }
    if (t.trap) trap = t.pre + w.s.replace("～", F[t.f]).replace(/。$/, "ですか。");
  }
  return {key:ti + "|" + w.k + "|" + si, w:w, sc:sc, t:t, zh:t.zh.replace("{who}", sc.who).replace("{x}", x), pol:pol, pla:pla, trap:trap, right:sc.pol ? pol : pla};
}
function kgRandom(){
  var ti = Math.floor(Math.random() * KT.length), t = KT[ti];
  var ws = LEX.filter(function(w){ return t.adj ? (w.p === "i" || w.p === "na") : w.kg; });
  return kgBuild(ti, pick(ws), Math.floor(Math.random() * SCENES.length));
}
function kgMenu(){
  var st = store().kg, nw = Object.keys(st.wrong).length, rate = st.done ? Math.round(st.ok / st.done * 100) : 0;
  panel().innerHTML = '<div class="qhead">🙇 单词敬体</div>' +
    '<div class="muted">看场景，判断该用敬体还是简体。答完会告诉你：对谁用、为什么、怎么用。</div>' +
    '<table style="margin-top:8px"><tr><th>' + col("用敬体（です・ます）", GREEN) + '</th><th>用简体</th></tr>' +
    '<tr><td>上司、老师、客户、店员、第一次见面的人、不熟的同事</td><td>好朋友、家人、比自己小的人、关系很好的同龄同事</td></tr></table>' +
    '<div class="muted" style="margin-top:6px">已做 ' + st.done + ' 题 · 正确率 ' + rate + '% · 错题 ' + nw + ' 道</div>' +
    '<div class="btns"><button class="btn main" id="k-go">开始 10 题</button><button class="btn" id="k-w"' + (nw ? '' : ' disabled') + '>错题重练（' + nw + '）</button><button class="btn" id="k-x">关闭</button></div>';
  bind({"k-go":function(){ kgStart(false); }, "k-w":function(){ kgStart(true); }, "k-x":closePanel});
}
function kgStart(wrongOnly){
  var list = [];
  if (wrongOnly) shuf(Object.keys(store().kg.wrong)).forEach(function(key){ var p = key.split("|"), w = lexOf(p[1]); if (w && KT[+p[0]] && SCENES[+p[2]]) list.push(kgBuild(+p[0], w, +p[2])); });
  else for (var i = 0; i < 10; i++) list.push(kgRandom());
  KG.list = list; KG.i = 0; KG.score = 0; KG.answered = false; KG.wrongOnly = wrongOnly;
  kgRender();
}
function kgRender(){
  if (KG.i >= KG.list.length) return finishRound("🙇 单词敬体", KG.score, KG.list.length, function(){ kgStart(KG.wrongOnly); }, kgMenu);
  var q = KG.list[KG.i], opts = shuf([q.pol, q.pla].concat(q.trap ? [q.trap] : []));
  panel().innerHTML = '<div class="qtop">🙇 单词敬体 · ' + (KG.i + 1) + ' / ' + KG.list.length + '</div>' +
    '<div class="qhead">这时候应该怎么说？</div><div class="box"><span class="big" style="font-size:18px">' + esc(q.zh) + '</span></div>' +
    opts.map(function(x){ return '<button class="opt" data-v="' + esc(x) + '">' + esc(x) + '</button>'; }).join("") +
    '<div id="n5-fb"></div><div class="btns"><button class="link" id="n5-quit">结束返回</button></div>';
  panel().querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){ kgAnswer(b); }; });
  bind({"n5-quit":kgMenu});
}
function kgAnswer(b){
  if (KG.answered) return; KG.answered = true;
  var q = KG.list[KG.i], v = b.getAttribute("data-v"), ok = v === q.right, st = store();
  st.kg.done++;
  if (ok) { st.kg.ok++; KG.score++; if (st.kg.wrong[q.key] && --st.kg.wrong[q.key] <= 0) delete st.kg.wrong[q.key]; }
  else st.kg.wrong[q.key] = 2;
  persist(st);
  panel().querySelectorAll(".opt").forEach(function(x){
    x.disabled = true;
    if (x.getAttribute("data-v") === q.right) x.classList.add("right"); else if (x === b) x.classList.add("wrong");
  });
  var how = q.t.adj
    ? "敬体：形容词后面加「です」，问句再加「か」。简体：直接用原形，问句不加「か」，な形容词问句也不加「だ」，句尾语调上扬。"
    : "敬体：动词用ます形（〜ます、〜ません、〜ました），问句句尾加「か」。简体：动词用原形、ない形、た形，问句不加「か」，句尾语调上扬。";
  var trapTip = "";
  if (v === q.trap) trapTip = q.t.adj ? "「〜だですか」是错的：な形容词敬体问句说「〜ですか」，简体问句直接说「〜？」。"
                                       : "「〜るですか」「〜たですか」是常见错误：动词后面不能直接加「です」，敬体要用ます形。";
  document.getElementById("n5-fb").innerHTML = (ok ? '<div class="ok-h">✅ 正确！</div>' : '<div class="ng-h">❌ 应该说「' + esc(q.right) + '」</div>') +
    '<div class="note" style="line-height:1.9">' +
    '<div><b>对谁用：</b>' + esc(q.sc.who) + ' → 用' + (q.sc.pol ? col("敬体", GREEN) : "<b>简体</b>") + '。' + esc(q.sc.why) + '</div>' +
    '<div><b>怎么用：</b>' + esc(how) + '</div>' +
    '<div>' + col("敬体", GREEN) + '：' + esc(q.pol) + ' <button class="mini" data-n5say="' + esc(q.pol) + '">🔊</button><span class="muted">（对上司、老师、客户、陌生人）</span></div>' +
    '<div><b>简体</b>：' + esc(q.pla) + ' <button class="mini" data-n5say="' + esc(q.pla) + '">🔊</button><span class="muted">（对朋友、家人）</span></div>' +
    '<div class="muted">中文意思：' + esc(q.zh.replace(/^[^：]*：/, "")) + '</div></div>' +
    (trapTip ? '<div class="hint">⚠️ ' + esc(trapTip) + '</div>' : '') +
    '<div class="btns"><button class="btn main" id="n5-next">下一题</button></div>';
  bind({"n5-next":function(){ KG.i++; KG.answered = false; kgRender(); }});
}

// ===== 💬 综合练习（情景对话） =====
var TK = null;
function talkMenu(){
  var best = store().talk.best;
  panel().innerHTML = '<div class="qhead">💬 综合练习：情景对话</div>' +
    '<div class="muted">一句一句往下看，在（ ）里选出正确的形式。同一个词在对话里会变成不同的样子，还要注意对方是谁，用敬体还是简体。</div>' +
    TALKS.map(function(t, i){
      return '<button class="opt" data-t="' + i + '"><b>' + esc(t.scene) + '</b><span class="muted">　对象：' + esc(t.who) + ' · ' +
        (t.pol ? col("敬体", GREEN) : "简体") + (best[t.id] != null ? ' · 最好成绩 ' + best[t.id] + '%' : '') + '</span></button>';
    }).join("") +
    '<div class="btns"><button class="btn" id="t-x">关闭</button></div>';
  panel().querySelectorAll("[data-t]").forEach(function(b){ b.onclick = function(){ talkStart(+b.getAttribute("data-t")); }; });
  bind({"t-x":closePanel});
}
function talkStart(i){ TK = {t:TALKS[i], li:0, bi:0, ok:0, n:0, wait:false}; talkSkip(); talkRender(); }
function talkSkip(){ while (TK.li < TK.t.lines.length && !TK.t.lines[TK.li][2]) TK.li++; }
function lineText(L, li, done){
  var parts = L[1].split("{}"), specs = L[2] || [], out = esc(parts[0]);
  for (var b = 0; b < specs.length; b++) {
    var w = lexOf(specs[b][0]), val, filled = done || li < TK.li || (li === TK.li && (b < TK.bi || (b === TK.bi && TK.wait)));
    if (filled) val = col(esc(forms(w).k[specs[b][1]]), GREEN);
    else if (li === TK.li && b === TK.bi) val = '<span class="blank" style="color:var(--gold);font-weight:bold">（' + esc(w.k) + '）</span>';
    else val = '<span class="muted">（' + esc(w.k) + '）</span>';
    out += val + esc(parts[b + 1]);
  }
  return out;
}
function fullLine(L){
  var parts = L[1].split("{}"), specs = L[2] || [], out = parts[0];
  for (var b = 0; b < specs.length; b++) out += forms(lexOf(specs[b][0])).k[specs[b][1]] + parts[b + 1];
  return out;
}
function talkRender(){
  if (TK.li >= TK.t.lines.length) return talkEnd();
  var t = TK.t, rows = "";
  for (var i = 0; i <= TK.li; i++) {
    var L = t.lines[i], me = L[0] === "我";
    rows += '<div style="margin:8px 0;padding:8px 10px;border-radius:10px;background:' + (me ? 'var(--blue-bg)' : '#f7f6f2') + '">' +
      '<b>' + esc(L[0]) + '：</b>' + lineText(L, i, false) + (i < TK.li ? '<div class="muted">' + esc(L[3]) + '</div>' : '') + '</div>';
  }
  var cur = t.lines[TK.li], sp = cur[2][TK.bi], w = lexOf(sp[0]), o = optionsFor(w, sp[1]);
  TK.right = o.right;
  panel().innerHTML = '<div class="qtop">💬 ' + esc(t.scene) + ' · 对象：' + esc(t.who) + ' · ' + (t.pol ? col("敬体", GREEN) : "简体") + '</div>' + rows +
    '<div class="muted">（' + esc(w.k) + '）应该变成什么形式？</div>' +
    o.opts.map(function(x){ return '<button class="opt" data-v="' + esc(x) + '">' + esc(x) + '</button>'; }).join("") +
    '<div id="n5-fb"></div><div class="btns"><button class="link" id="n5-quit">结束返回</button></div>';
  panel().querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){ talkAnswer(b); }; });
  bind({"n5-quit":talkMenu});
}
function talkAnswer(b){
  if (TK.wait) return; TK.wait = true;
  var L = TK.t.lines[TK.li], sp = L[2][TK.bi], w = lexOf(sp[0]), v = b.getAttribute("data-v"), ok = v === TK.right, last = TK.bi === L[2].length - 1;
  TK.n++; if (ok) TK.ok++;
  panel().querySelectorAll(".opt").forEach(function(x){
    x.disabled = true;
    if (x.getAttribute("data-v") === TK.right) x.classList.add("right"); else if (x === b) x.classList.add("wrong");
  });
  document.getElementById("n5-fb").innerHTML = (ok ? '<div class="ok-h">✅ 正确！</div>' : '<div class="ng-h">❌ 应该是「' + esc(TK.right) + '」</div>') +
    '<div class="row"><b>' + esc(L[0]) + '：</b>' + lineText(L, TK.li, last) + (last ? ' <button class="mini" data-n5say="' + esc(fullLine(L)) + '">🔊</button><div class="muted">' + esc(L[3]) + '</div>' : '') + '</div>' +
    '<div class="muted">这里是「' + formName(w, sp[1]) + '」</div>' +
    (last && L[4] ? '<div class="cheer">💡 ' + esc(L[4]) + '</div>' : '') +
    explainHtml(w, sp[1], v) +
    '<div class="btns"><button class="btn main" id="n5-next">继续</button></div>';
  bind({"n5-next":talkNext});
}
function talkNext(){
  var L = TK.t.lines[TK.li];
  TK.wait = false;
  if (TK.bi + 1 < L[2].length) TK.bi++;
  else { TK.li++; TK.bi = 0; talkSkip(); }
  talkRender();
}
function talkEnd(){
  var t = TK.t, p = TK.n ? Math.round(TK.ok / TK.n * 100) : 100, st = store();
  if (st.talk.best[t.id] == null || p > st.talk.best[t.id]) st.talk.best[t.id] = p;
  persist(st);
  var lines = t.lines.map(function(L){ return [L[0], fullLine(L)]; });
  panel().innerHTML = '<div class="celebrate" style="text-align:center;font-size:18px">💬 ' + esc(t.scene) + ' 本轮 ' + TK.ok + ' / ' + TK.n + '</div>' +
    '<div class="btns"><button class="btn main" id="t-play">🔊 朗读整段对话</button></div>' +
    t.lines.map(function(L){
      return '<div style="margin:8px 0;padding:8px 10px;border-radius:10px;background:' + (L[0] === "我" ? 'var(--blue-bg)' : '#f7f6f2') + '">' +
        '<b>' + esc(L[0]) + '：</b>' + lineText(L, 0, true) + '<div class="muted">' + esc(L[3]) + '</div></div>';
    }).join("") +
    '<div class="btns"><button class="btn" id="t-again">再练一次</button><button class="btn" id="t-menu">换一段对话</button><button class="btn" id="t-x">关闭</button></div>';
  bind({"t-play":function(){ sayLines(lines); }, "t-again":function(){ talkStart(TALKS.indexOf(t)); }, "t-menu":talkMenu, "t-x":closePanel});
}

// ===== 入口：加在「📖 单词专项」后面 =====
function mk(kind, cls){
  var b = document.createElement("button");
  b.dataset.n5 = kind; b.className = cls;
  b.textContent = {conj:"🔤 单词变形", kg:"🙇 单词敬体", talk:"💬 综合练习"}[kind];
  b.onclick = function(e){ e.preventDefault(); e.stopPropagation(); open(kind); };
  return b;
}
function ensure(){
  document.querySelectorAll('[data-ws="word"]').forEach(function(w){
    if (w.textContent !== "📖 单词专项") w.textContent = "📖 单词专项";
    var host = w.parentNode;
    if (!host.querySelector("[data-n5]")) {
      var a = mk("conj", w.className), b = mk("kg", w.className), c = mk("talk", w.className);
      host.insertBefore(a, w.nextSibling); host.insertBefore(b, a.nextSibling); host.insertBefore(c, b.nextSibling);
    }
  });
}
setInterval(ensure, 1000);
ensure();
})();
