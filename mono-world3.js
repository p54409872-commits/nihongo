// mono-world3.js — 大富翁世界数据 第 3 批：电影、动物、追星
// 动物的保护等级来自世界自然保护联盟（IUCN）红色名录；明星只写不会变的事实
(function(){
var MW = window.MW = window.MW || {};
MW.T = MW.T || {};

// ===== 🎬 电影（适合孩子看的作品）=====
MW.T.movie = {
JP:[["千と千尋の神隠し|せんとちひろのかみかくし|千与千寻|Spirited Away","2001年の宮崎駿監督のアニメです。アカデミー賞の長編アニメ映画賞をとりました。|宫崎骏2001年的动画电影，获得奥斯卡最佳动画长片奖。|A 2001 anime by Hayao Miyazaki that won the Academy Award for Best Animated Feature."],
    ["となりのトトロ||龙猫|My Neighbor Totoro","1988年の宮崎駿監督のアニメで、森にすむ大きな生き物トトロが出てきます。|宫崎骏1988年的动画电影，森林里住着大个子龙猫。|A 1988 Miyazaki anime about Totoro, a big creature living in the forest."]],
CN:[["西遊記 ヒーロー・イズ・バック|さいゆうき ヒーロー・イズ・バック|西游记之大圣归来|Monkey King: Hero Is Back","2015年の中国のアニメ映画で、孫悟空が主人公です。|2015年的中国动画电影，主角是孙悟空。|A 2015 Chinese animated film starring the Monkey King."]],
IN:[["きっと、うまくいく||三傻大闹宝莱坞|3 Idiots","2009年のインド映画で、大学生の友情をえがいたコメディです。|2009年的印度电影，讲大学生友情的喜剧。|A 2009 Indian comedy about friendship at university."]],
FR:[["リトルプリンス 星の王子さまと私|リトルプリンス ほしのおうじさまとわたし|小王子|The Little Prince","2015年のフランスのアニメ映画で、名作『星の王子さま』がもとになっています。|2015年的法国动画电影，改编自名著《小王子》。|A 2015 French animated film based on the classic book The Little Prince."]],
UK:[["ハリー・ポッターと賢者の石|ハリー・ポッターとけんじゃのいし|哈利·波特与魔法石|Harry Potter and the Philosopher's Stone","2001年の映画で、イギリスの作家の小説がもとになっています。イギリスで撮影されました。|2001年的电影，改编自英国作家的小说，在英国拍摄。|A 2001 film based on a British novel and filmed in the UK."]],
US:[["トイ・ストーリー||玩具总动员|Toy Story","1995年の、世界ではじめて全部コンピューターで作られた長編アニメです。|1995年上映，世界第一部完全用电脑制作的动画长片。|Released in 1995, the world's first fully computer-animated feature film."],
    ["オズの魔法使|オズのまほうつかい|绿野仙踪|The Wizard of Oz","1939年の映画で、ドロシーがふしぎな国を旅します。|1939年的电影，讲多萝西在奇幻国度的旅行。|A 1939 film about Dorothy's journey through a magical land."]],
IT:[["ライフ・イズ・ビューティフル||美丽人生|Life Is Beautiful","1997年のイタリア映画で、アカデミー賞の主演男優賞などをとりました。|1997年的意大利电影，获得奥斯卡最佳男主角等奖项。|A 1997 Italian film that won Academy Awards including Best Actor."]],
NZ:[["ロード・オブ・ザ・リング||指环王|The Lord of the Rings","ニュージーランド出身のピーター・ジャクソン監督の映画で、ニュージーランドで撮影されました。|新西兰导演彼得·杰克逊的电影，在新西兰拍摄。|Films by New Zealand director Peter Jackson, shot in New Zealand."]],
AU:[["ハッピー フィート||快乐的大脚|Happy Feet","オーストラリアのジョージ・ミラー監督のアニメで、歌は苦手でもタップダンスが得意なペンギンの話です。アカデミー賞をとりました。|澳大利亚导演乔治·米勒的动画，讲一只不会唱歌却很会跳踢踏舞的企鹅，获得奥斯卡奖。|An animated film by Australian director George Miller about a penguin who can't sing but loves tap dancing; it won an Academy Award."]],
DE:[["ネバーエンディング・ストーリー||大魔域|The NeverEnding Story","1984年の西ドイツの映画で、本の中のふしぎな世界を冒険します。|1984年的西德电影，讲书中奇幻世界的冒险。|A 1984 West German film about an adventure in a magical world inside a book."]],
SE:[["長くつ下のピッピ|ながくつしたのピッピ|长袜子皮皮|Pippi Longstocking","スウェーデンの作家リンドグレーンの物語で、力持ちの女の子ピッピが主人公です。|瑞典作家林格伦的故事，主角是力大无比的女孩皮皮。|Based on stories by Swedish author Astrid Lindgren about Pippi, a super-strong girl."]]
};

// ===== 🐼 动物（近絶滅種＝极危，絶滅危惧種＝濒危，危急種＝易危）=====
MW.T.animal = {
JP:[["ニホンザル||日本猕猴|Japanese macaque","世界でいちばん北にすむサルです。長野県では温泉に入るサルが有名です。|世界上生活在最北边的猴子，长野县泡温泉的猴子很有名。|The monkey that lives farthest north in the world; the hot-spring monkeys of Nagano are famous."],
    ["タンチョウ||丹顶鹤|red-crowned crane","北海道にすむ、頭の上が赤いツルです。危急種です。|生活在北海道、头顶是红色的鹤，属于「易危」。|A crane with a red crown that lives in Hokkaido; it is Vulnerable."]],
KR:[["ツキノワグマ||亚洲黑熊|Asiatic black bear","胸に白い三日月のもようがあるクマです。韓国の智異山（チリサン）で数をふやす取り組みが行われています。|胸前有白色月牙花纹的熊，韩国在智异山开展了恢复数量的项目。|A bear with a white crescent on its chest; Korea runs a project to restore them on Jirisan."]],
CN:[["ジャイアントパンダ||大熊猫|giant panda","1日に十数キロも竹を食べます。2015年の調査で野生は約1,864頭。2016年に絶滅危惧種から危急種になりました。|一天要吃十几公斤竹子。2015年调查野生约1864只，2016年从「濒危」降为「易危」。|Eats over ten kilograms of bamboo a day. About 1,864 lived in the wild in the 2015 survey; moved from Endangered to Vulnerable in 2016."],
    ["キンシコウ||金丝猴|golden snub-nosed monkey","金色の毛と青い顔の、山にすむサルです。絶滅危惧種です。|金色毛发、蓝色脸的猴子，住在山里，属于「濒危」。|A mountain monkey with golden fur and a blue face; it is Endangered."]],
ID:[["コモドドラゴン||科莫多巨蜥|Komodo dragon","世界でいちばん大きいトカゲで、長さ3メートルになることもあります。絶滅危惧種です。|世界上最大的蜥蜴，长度可达3米，属于「濒危」。|The world's largest lizard, up to 3 meters long; it is Endangered."],
    ["オランウータン||猩猩|orangutan","「森の人」という意味の名前で、木の上で暮らします。ボルネオオランウータンは近絶滅種です。|名字的意思是「森林里的人」，住在树上。婆罗洲猩猩属于「极危」。|Its name means “person of the forest”; it lives in trees. The Bornean orangutan is Critically Endangered."]],

AU:[["コアラ||考拉|koala","ユーカリの葉を食べ、1日に18〜20時間ねます。|吃桉树叶，一天要睡18到20个小时。|Eats eucalyptus leaves and sleeps 18 to 20 hours a day."],
    ["カンガルー||袋鼠|kangaroo","おなかの袋で赤ちゃんを育てます。後ろ足でジャンプして進みます。|用肚子上的育儿袋养宝宝，用后腿跳着走。|Raises its baby in a pouch and moves by jumping on its back legs."]],
IN:[["ベンガルトラ||孟加拉虎|Bengal tiger","世界の野生のトラの半分以上がインドにすんでいます。トラは絶滅危惧種です。|世界上一半以上的野生老虎生活在印度。老虎属于「濒危」。|More than half of the world's wild tigers live in India. Tigers are Endangered."],
    ["インドクジャク||蓝孔雀|Indian peafowl","インドの国鳥で、オスは大きくてきれいな羽を広げます。|印度的国鸟，雄孔雀会展开又大又美的尾羽。|India's national bird; males spread huge, beautiful feathers."]],
SA:[["アラビアオリックス||阿拉伯大羚羊|Arabian oryx","1972年に野生で一度いなくなりましたが、保護されてまた野生にもどりました。|1972年野外一度灭绝，经过保护又回到了野外。|It once disappeared from the wild in 1972, but was protected and returned to the wild."]],
TR:[["ターキッシュバン||土耳其梵猫|Turkish Van cat","トルコのヴァン湖のあたりの猫で、泳ぐのが好きなことで有名です。|来自土耳其凡湖一带的猫，以喜欢游泳闻名。|A cat from the Lake Van area, famous for liking to swim."]],
RU:[["アムールトラ||东北虎|Amur tiger","いちばん大きいトラの仲間で、雪の多い森にすみます。|体型最大的老虎之一，生活在多雪的森林里。|One of the largest tigers, living in snowy forests."],
    ["ホッキョクグマ||北极熊|polar bear","北極の氷の上でアザラシをつかまえます。危急種です。|在北极冰面上捕捉海豹，属于「易危」。|Hunts seals on Arctic sea ice; it is Vulnerable."]],
CH:[["セントバーナード||圣伯纳犬|Saint Bernard","スイスの雪山で、道にまよった人を助けたことで有名な犬です。|以在瑞士雪山里救助迷路的人而闻名的狗。|A dog famous for rescuing lost travelers in the snowy Swiss mountains."]],
UK:[["ハリネズミ||刺猬|hedgehog","背中に針がある小さな動物で、イギリスの庭でよく見られます。こわいと体をまるめます。|背上有刺的小动物，常出现在英国的院子里，害怕时会缩成一团。|A small spiny animal often seen in British gardens; it rolls into a ball when scared."]],
ES:[["イベリアオオヤマネコ||伊比利亚猞猁|Iberian lynx","一時はとても数が少なくなりましたが、保護で回復し、2024年に危急種になりました。|曾经数量非常少，经过保护恢复，2024年降为「易危」。|Once extremely rare, it recovered thanks to protection and was moved to Vulnerable in 2024."]],
BR:[["ジャガー||美洲豹|jaguar","アメリカ大陸でいちばん大きいネコ科の動物で、泳ぐのが得意です。|美洲最大的猫科动物，很会游泳。|The largest wild cat in the Americas, and a good swimmer."],
    ["アマゾンカワイルカ||亚马逊河豚|Amazon river dolphin","ピンク色の川のイルカです。絶滅危惧種です。|粉红色的河豚，属于「濒危」。|A pink river dolphin; it is Endangered."]],
MX:[["アホロートル||墨西哥钝口螈（六角恐龙）|axolotl","手や足がなくなっても、また生えてくるふしぎな生き物です。野生では近絶滅種です。|手脚断了还能再长出来，野生的属于「极危」。|It can regrow lost legs; in the wild it is Critically Endangered."]],
US:[["ハクトウワシ||白头海雕|bald eagle","アメリカの国鳥です。一時は数が減りましたが、保護で回復しました。|美国的国鸟，曾经数量减少，经过保护恢复了。|The national bird of the US; its numbers fell but recovered thanks to protection."],
    ["アメリカバイソン||美洲野牛|American bison","昔はとてもたくさんいましたが、ほとんどいなくなりました。今は保護されて数がふえています。|以前数量非常多，后来几乎消失，现在受保护数量在增加。|Huge herds once roamed, then almost disappeared; now they are protected and increasing."]],
CA:[["ビーバー||河狸|beaver","カナダの国の動物で、木をかじって川にダムを作ります。|加拿大的国家动物，会啃树在河里筑坝。|Canada's national animal; it gnaws trees to build dams in rivers."]],
VN:[["サオラ||中南大羚|saola","1992年に発見された、ほとんど見られないめずらしい動物です。近絶滅種です。|1992年才被发现，非常罕见，属于「极危」。|Discovered in 1992 and almost never seen; it is Critically Endangered."]],
TH:[["アジアゾウ||亚洲象|Asian elephant","タイの国の動物で、昔は木を運ぶ仕事をしていました。絶滅危惧種です。|泰国的国家动物，以前会帮人搬运木头，属于「濒危」。|Thailand's national animal, once used to carry logs; it is Endangered."]],
SG:[["スムースコートカワウソ||江獭|smooth-coated otter","シンガポールの川や町の中を、家族で泳ぐ姿が人気です。危急種です。|在新加坡的河里和城市里一家子游泳的样子很受欢迎，属于「易危」。|Families of these otters swimming through Singapore are very popular; they are Vulnerable."]],
NZ:[["キーウィ||几维鸟|kiwi","飛べない鳥で、夜に活動します。体に比べてとても大きい卵を産みます。|不会飞的鸟，晚上活动，生的蛋相对身体非常大。|A flightless bird active at night that lays a very large egg for its body size."]],
AE:[["ジュゴン||儒艮|dugong","海草を食べる海のほにゅう類で、アブダビの海にもたくさんすんでいます。危急種です。|吃海草的海洋哺乳动物，阿布扎比的海里也有很多，属于「易危」。|A sea mammal that eats seagrass; many live in the waters of Abu Dhabi. It is Vulnerable."]],
EG:[["ナイルワニ||尼罗鳄|Nile crocodile","ナイル川などにすむ大きなワニです。古代エジプトでは神さまとして大切にされました。|生活在尼罗河等地的大鳄鱼，古埃及人把它当作神。|A large crocodile of the Nile; ancient Egyptians honored it as a god."]],
KE:[["キリン||长颈鹿|giraffe","首はとても長いですが、首の骨の数は人と同じ7個です。危急種です。|脖子很长，但颈椎骨和人一样是7块，属于「易危」。|Its neck is very long, but it has the same seven neck bones as people. It is Vulnerable."],
    ["アフリカゾウ||非洲象|African elephant","陸でいちばん大きい動物です。サバンナゾウは2021年に絶滅危惧種になりました。|陆地上最大的动物，草原象在2021年被列为「濒危」。|The largest land animal; the savanna elephant was listed as Endangered in 2021."]],
ZA:[["ケープペンギン||非洲企鹅|African penguin","アフリカにすむペンギンで、数が大きく減り、2024年に近絶滅種になりました。|生活在非洲的企鹅，数量大减，2024年被列为「极危」。|A penguin that lives in Africa; its numbers fell sharply and it was listed as Critically Endangered in 2024."]],
NG:[["クロスリバーゴリラ||克罗斯河大猩猩|Cross River gorilla","いちばん数が少ないゴリラで、野生は数百頭ほどしかいません。近絶滅種です。|数量最少的大猩猩，野生只有几百只，属于「极危」。|The rarest gorilla, with only a few hundred in the wild; it is Critically Endangered."]],
GR:[["アカウミガメ||红海龟|loggerhead sea turtle","ザキントス島などの砂浜に卵を産みに来ます。危急種です。|会到扎金索斯岛等沙滩产卵，属于「易危」。|Comes to beaches such as Zakynthos to lay eggs; it is Vulnerable."]],
SE:[["ヘラジカ||驼鹿|moose","世界でいちばん大きいシカです。スウェーデンの森にたくさんすんでいます。|世界上最大的鹿，瑞典森林里有很多。|The largest deer in the world; many live in Swedish forests."]],
AR:[["マゼランペンギン||麦哲伦企鹅|Magellanic penguin","パタゴニアの海岸で、たくさん集まって子育てをします。|在巴塔哥尼亚的海岸成群结队地养育宝宝。|Gathers in large colonies on the coast of Patagonia to raise chicks."]],
CL:[["フンボルトペンギン||洪堡企鹅|Humboldt penguin","チリとペルーの海岸にすむペンギンです。危急種です。|生活在智利和秘鲁海岸的企鹅，属于「易危」。|A penguin that lives on the coasts of Chile and Peru; it is Vulnerable."]]
};


// ===== ⭐ 追星（只写国籍、代表作、获奖等固定事实）=====
MW.T.star = {
JP:[["大谷翔平|おおたにしょうへい|大谷翔平|Shohei Ohtani","アメリカのメジャーリーグで、ピッチャーとバッターの両方で活躍する「二刀流」の野球選手です。MVPに何度も選ばれました。|在美国职业棒球大联盟，投手和打者两边都很厉害的「二刀流」选手，多次获得MVP。|A Major League Baseball star who excels as both pitcher and hitter; he has won MVP several times."]],
KR:[["BTS（防弾少年団）|ビーティーエス（ぼうだんしょうねんだん）|BTS（防弹少年团）|BTS","2020年の「Dynamite」で、韓国の歌手としてはじめてアメリカのビルボードHot 100で1位になりました。|2020年凭《Dynamite》成为首个登上美国公告牌Hot 100榜首的韩国歌手。|With the song Dynamite in 2020, they became the first Korean act to top the US Billboard Hot 100."]],
CN:[["姚明|ヤオ・ミン|姚明|Yao Ming","上海出身のバスケットボール選手で、身長229センチ。NBAのロケッツで活躍し、2016年に殿堂入りしました。|上海出生的篮球运动员，身高2米29，曾效力NBA火箭队，2016年入选名人堂。|A basketball player from Shanghai, 229 cm tall, who starred for the Rockets and entered the Hall of Fame in 2016."]],
IN:[["シャー・ルク・カーン||沙鲁克·汗|Shah Rukh Khan","ボリウッド映画の大スターで、「キング・カーン」と呼ばれています。|宝莱坞超级巨星，被称为「汗王」。|A huge Bollywood film star known as King Khan."]],
US:[["テイラー・スウィフト||泰勒·斯威夫特|Taylor Swift","グラミー賞の最優秀アルバム賞を、史上はじめて4回受賞した歌手です。|史上第一位4次获得格莱美年度专辑奖的歌手。|The first artist to win the Grammy for Album of the Year four times."]],
UK:[["エド・シーラン||艾德·希兰|Ed Sheeran","2017年の「Shape of You」が世界中で大ヒットしたシンガーソングライターです。|2017年的《Shape of You》风靡全世界的创作歌手。|A singer-songwriter whose 2017 song Shape of You was a worldwide hit."]],
CA:[["セリーヌ・ディオン||席琳·迪翁|Celine Dion","ケベック州出身の歌手で、映画『タイタニック』の主題歌「My Heart Will Go On」を歌いました。|魁北克出身的歌手，演唱了电影《泰坦尼克号》主题曲《My Heart Will Go On》。|A singer from Quebec who sang My Heart Will Go On, the theme song of Titanic."]],
FR:[["キリアン・エムバペ||基利安·姆巴佩|Kylian Mbappe","2018年、19歳でサッカーワールドカップ優勝を経験したフランスのストライカーです。|法国前锋，2018年19岁时就随队夺得世界杯冠军。|A French striker who won the World Cup at 19 in 2018."]],
AR:[["リオネル・メッシ||利昂内尔·梅西|Lionel Messi","2022年のワールドカップで優勝し、バロンドールを8回受賞したサッカー選手です。|2022年世界杯冠军，获得过8次金球奖的足球运动员。|A footballer who won the 2022 World Cup and the Ballon d Or eight times."]],
BR:[["ペレ||贝利|Pele","ワールドカップで3回優勝した、ただ一人の選手です。2022年に亡くなりました。|唯一一位三次获得世界杯冠军的球员，2022年去世。|The only player to win the World Cup three times; he died in 2022."]],
ES:[["ラファエル・ナダル||拉斐尔·纳达尔|Rafael Nadal","テニスの全仏オープンで14回優勝した選手です。2024年に引退しました。|网球法网14次冠军，2024年退役。|A tennis player who won the French Open 14 times; he retired in 2024."]],
CH:[["ロジャー・フェデラー||罗杰·费德勒|Roger Federer","ウィンブルドンで8回優勝したテニス選手です。2022年に引退しました。|温网8次冠军的网球运动员，2022年退役。|A tennis player who won Wimbledon eight times; he retired in 2022."]],
DE:[["ミハエル・シューマッハ||迈克尔·舒马赫|Michael Schumacher","F1で世界チャンピオンに7回なったドライバーです。|7次获得F1世界冠军的车手。|A Formula 1 driver who became world champion seven times."]],
IT:[["アンドレア・ボチェッリ||安德烈·波切利|Andrea Bocelli","目が見えないテノール歌手で、1995年の「Con te partirò」が有名です。|失明的男高音歌唱家，1995年的《Con te partirò》很有名。|A blind tenor famous for the 1995 song Con te partiro."]],
SE:[["ABBA（アバ）|アバ|ABBA乐队|ABBA","1974年のユーロビジョン・ソング・コンテストで「恋のウォータールー」を歌って優勝したグループです。|1974年凭《Waterloo》赢得欧洲歌唱大赛的组合。|The group that won the 1974 Eurovision Song Contest with Waterloo."]],
KE:[["エリウド・キプチョゲ||埃鲁德·基普乔格|Eliud Kipchoge","2019年に、非公式ですがマラソンをはじめて2時間を切って走りました。オリンピックでも金メダルを2回とりました。|2019年首次跑进马拉松2小时（非正式纪录），奥运会两次夺金。|In 2019 he ran a marathon in under two hours (unofficially), and he won Olympic gold twice."]],
EG:[["モハメド・サラー||穆罕默德·萨拉赫|Mohamed Salah","イングランドのリバプールで活躍する、エジプト代表のサッカー選手です。|效力英格兰利物浦队的埃及国脚。|An Egyptian footballer who stars for Liverpool in England."]],
GR:[["ヤニス・アデトクンボ||扬尼斯·阿德托昆博|Giannis Antetokounmpo","ギリシャ出身のバスケットボール選手で、NBAのMVPに2回選ばれました。|希腊籍篮球运动员，两次获得NBA常规赛MVP。|A basketball player from Greece who was named NBA MVP twice."]],
NZ:[["ロード||洛德|Lorde","「Royals」で2014年のグラミー賞最優秀楽曲賞をとった歌手です。|凭《Royals》获得2014年格莱美年度歌曲。|A singer whose song Royals won Song of the Year at the 2014 Grammys."]],
RU:[["マリア・シャラポワ||玛丽亚·莎拉波娃|Maria Sharapova","2004年、17歳でウィンブルドンに優勝したテニス選手です。|2004年17岁就夺得温网冠军的网球运动员。|A tennis player who won Wimbledon at 17 in 2004."]],
NL:[["マックス・フェルスタッペン||马克斯·维斯塔潘|Max Verstappen","2021年から2024年まで、4年連続でF1チャンピオンになったドライバーです。|2021年到2024年连续4年获得F1世界冠军的车手。|An F1 driver who won four straight world titles from 2021 to 2024."]],
AU:[["イアン・ソープ||伊恩·索普|Ian Thorpe","オリンピックで金メダルを5個とった水泳選手です。|奥运会获得5枚金牌的游泳运动员。|A swimmer who won five Olympic gold medals."]]
};

})();
