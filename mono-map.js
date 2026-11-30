// mono-map.js — 大富翁世界地图 + 局部放大：两个人的位置、走过的路线、谁领先
// 坐标都在 mono.js 里（城市、特殊格都有真实经纬度），这里只负责画
// 需要 mono.js 里的 window.MONO，以及 index.html 已加载的 d3、topojson
(function(){

// 棋盘国家 → world-atlas 里的国家编号（用来给国家上色、写中文国名）
var ISO = {JP:"392",KR:"410",CN:"156",ID:"360",AU:"036",IN:"356",SA:"682",TR:"792",RU:"643",DE:"276",
  NL:"528",CH:"756",FR:"250",UK:"826",ES:"724",IT:"380",BR:"076",MX:"484",US:"840",CA:"124",VN:"704",
  TH:"764",SG:"702",NZ:"554",AE:"784",EG:"818",KE:"404",ZA:"710",NG:"566",GR:"300",SE:"752",AR:"032",CL:"152"};
// 每个国家属于哪个大洲
var CONT = {JP:"亚洲",KR:"亚洲",CN:"亚洲",ID:"亚洲",AU:"大洋洲",IN:"亚洲",SA:"亚洲",TR:"亚洲",RU:"欧洲",
  DE:"欧洲",NL:"欧洲",CH:"欧洲",FR:"欧洲",UK:"欧洲",ES:"欧洲",IT:"欧洲",BR:"南美洲",MX:"北美洲",US:"北美洲",
  CA:"北美洲",VN:"亚洲",TH:"亚洲",SG:"亚洲",NZ:"大洋洲",AE:"亚洲",EG:"非洲",KE:"非洲",ZA:"非洲",NG:"非洲",
  GR:"欧洲",SE:"欧洲",AR:"南美洲",CL:"南美洲"};
// 棋盘以外、放大图里会看到的邻国（地图数据里的英文名 → 中文）
var ZH = {
  "North Korea":"朝鲜","Mongolia":"蒙古","Myanmar":"缅甸","Laos":"老挝","Cambodia":"柬埔寨","Malaysia":"马来西亚",
  "Philippines":"菲律宾","Brunei":"文莱","Timor-Leste":"东帝汶","Papua New Guinea":"巴布亚新几内亚","Nepal":"尼泊尔",
  "Bhutan":"不丹","Bangladesh":"孟加拉国","Sri Lanka":"斯里兰卡","Pakistan":"巴基斯坦","Afghanistan":"阿富汗",
  "Iran":"伊朗","Iraq":"伊拉克","Kuwait":"科威特","Qatar":"卡塔尔","Oman":"阿曼","Yemen":"也门","Jordan":"约旦",
  "Israel":"以色列","Lebanon":"黎巴嫩","Syria":"叙利亚","Cyprus":"塞浦路斯","Georgia":"格鲁吉亚","Armenia":"亚美尼亚",
  "Azerbaijan":"阿塞拜疆","Kazakhstan":"哈萨克斯坦","Uzbekistan":"乌兹别克斯坦","Turkmenistan":"土库曼斯坦",
  "Kyrgyzstan":"吉尔吉斯斯坦","Tajikistan":"塔吉克斯坦",
  "Ukraine":"乌克兰","Belarus":"白俄罗斯","Poland":"波兰","Lithuania":"立陶宛","Latvia":"拉脱维亚","Estonia":"爱沙尼亚",
  "Finland":"芬兰","Norway":"挪威","Denmark":"丹麦","Iceland":"冰岛","Ireland":"爱尔兰","Belgium":"比利时",
  "Luxembourg":"卢森堡","Austria":"奥地利","Czechia":"捷克","Slovakia":"斯洛伐克","Hungary":"匈牙利","Slovenia":"斯洛文尼亚",
  "Croatia":"克罗地亚","Bosnia and Herz.":"波黑","Serbia":"塞尔维亚","Montenegro":"黑山","Albania":"阿尔巴尼亚",
  "Macedonia":"北马其顿","North Macedonia":"北马其顿","Bulgaria":"保加利亚","Romania":"罗马尼亚","Moldova":"摩尔多瓦",
  "Portugal":"葡萄牙","Greenland":"格陵兰",
  "Morocco":"摩洛哥","Algeria":"阿尔及利亚","Tunisia":"突尼斯","Libya":"利比亚","Sudan":"苏丹","S. Sudan":"南苏丹",
  "Ethiopia":"埃塞俄比亚","Eritrea":"厄立特里亚","Djibouti":"吉布提","Somalia":"索马里","Uganda":"乌干达","Rwanda":"卢旺达",
  "Burundi":"布隆迪","Tanzania":"坦桑尼亚","Mozambique":"莫桑比克","Malawi":"马拉维","Zambia":"赞比亚","Zimbabwe":"津巴布韦",
  "Botswana":"博茨瓦纳","Namibia":"纳米比亚","Angola":"安哥拉","Lesotho":"莱索托","eSwatini":"斯威士兰","Madagascar":"马达加斯加",
  "Dem. Rep. Congo":"刚果（金）","Congo":"刚果（布）","Gabon":"加蓬","Cameroon":"喀麦隆","Central African Rep.":"中非",
  "Chad":"乍得","Niger":"尼日尔","Mali":"马里","Mauritania":"毛里塔尼亚","Senegal":"塞内加尔","Guinea":"几内亚",
  "Sierra Leone":"塞拉利昂","Liberia":"利比里亚","Côte d'Ivoire":"科特迪瓦","Ghana":"加纳","Togo":"多哥","Benin":"贝宁",
  "Burkina Faso":"布基纳法索","Eq. Guinea":"赤道几内亚",
  "Guatemala":"危地马拉","Belize":"伯利兹","Honduras":"洪都拉斯","El Salvador":"萨尔瓦多","Nicaragua":"尼加拉瓜",
  "Costa Rica":"哥斯达黎加","Panama":"巴拿马","Cuba":"古巴","Jamaica":"牙买加","Haiti":"海地","Dominican Rep.":"多米尼加",
  "Bahamas":"巴哈马","Colombia":"哥伦比亚","Venezuela":"委内瑞拉","Guyana":"圭亚那","Suriname":"苏里南","Ecuador":"厄瓜多尔",
  "Peru":"秘鲁","Bolivia":"玻利维亚","Paraguay":"巴拉圭","Uruguay":"乌拉圭",
  "Fiji":"斐济","Vanuatu":"瓦努阿图","New Caledonia":"新喀里多尼亚","Solomon Is.":"所罗门群岛"
};
// 世界地图上的大洋：[名字, [经度, 纬度], 字号]
var SEAS = [
  ["太平洋", [-165, 8], 26], ["太平洋", [-125, -32], 18],
  ["大西洋", [-52, 30], 15], ["大西洋", [-12, -20], 15],
  ["印度洋", [78, -22], 20], ["北冰洋", [120, 80], 13], ["南冰洋", [150, -63], 13]
];
// 大洲
var LANDS = [
  ["亚洲", [95, 47]], ["欧洲", [40, 64]], ["非洲", [22, 3]], ["北美洲", [-105, 56]],
  ["南美洲", [-63, -12]], ["大洋洲", [133, -30]], ["南极洲", [150, -80]]
];
// 放大图里的大洋（多放几个点，放大到哪里都能看到附近的大洋名）
var OCEAN_PTS = [
  ["太平洋",[150,30]],["太平洋",[-170,20]],["太平洋",[-130,0]],["太平洋",[175,-30]],["太平洋",[-100,-30]],["太平洋",[140,8]],
  ["大西洋",[-40,35]],["大西洋",[-28,5]],["大西洋",[-15,-30]],["大西洋",[-60,30]],["大西洋",[-25,55]],
  ["印度洋",[70,-10]],["印度洋",[95,-25]],["印度洋",[60,-35]],
  ["北冰洋",[0,80]],["北冰洋",[100,78]],["南冰洋",[60,-60]],["南冰洋",[-60,-62]]
