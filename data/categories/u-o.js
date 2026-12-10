/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：生活健康（分类 id：u-o）
 * ══════════════════════════════════════════════════════════════
 *  【顺序】页面上的卡片顺序 = 下面数组从上到下的顺序。
 *          想调整顺序，把整段 { ... }, 剪切后粘到目标位置即可。
 *  【新增】复制任意一段 { ... }, 粘贴后改文字。每段之间用英文逗号隔开。
 *  【符号】引号、逗号、冒号一律用英文输入法的 " , :
 *
 *  【字段说明】
 *    title  条目标题（必填）
 *    url    跳转链接（必填；还没确定就留空 ""，页面显示“链接待填写”，不要编网址）
 *    desc   简介（必填，可以留空 ""；卡片最多显示两行）
 *    icon   图标（选填）：图标名（见 README 里的图标列表），
 *           或图片路径，如 "assets/img/icons/xx.png"；留空时用标题首字做字母徽标
 *    cover  封面图路径（选填），在详情面板和图片结果里显示
 *    tags   标签数组（选填），如 ["免费", "高清"]，参与站内搜索
 *    note   站点卡第三行的附加说明（选填）；不写时显示链接域名
 *  还可以自行添加字段（如 author: "某某"），详情面板会原样列出，页面不会出错。
 *
 *  【路径】图片等文件路径一律以 index.html 所在文件夹为起点填写。
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-o.js
 */

SL_DATA.category("u-o", [
  { title: "世界卫生组织", url: "https://www.who.int", desc: "世界卫生组织", tags: ["权威"] },
  { title: "国家卫生健康委员会", url: "https://www.nhc.gov.cn", desc: "国家卫生健康委员会", tags: ["权威"] },
  { title: "中国疾病预防控制中心", url: "https://www.chinacdc.cn", desc: "中国疾病预防控制中心", tags: ["权威"] },
  { title: "美国疾病控制与预防中心", url: "https://www.cdc.gov", desc: "美国疾病控制与预防中心", tags: ["权威"] },
  { title: "美国国立卫生研究院", url: "https://www.nih.gov", desc: "美国国立卫生研究院", tags: ["权威"] },
  { title: "国家医疗保障局", url: "https://www.nhsa.gov.cn", desc: "国家医疗保障局", tags: ["权威"] },
  { title: "国家药品监督管理局", url: "https://www.nmpa.gov.cn", desc: "国家药品监督管理局", tags: ["权威"] },
  { title: "美国食品药品监督管理局", url: "https://www.fda.gov", desc: "美国食品药品监督管理局", tags: ["权威"] },
  { title: "欧洲药品管理局", url: "https://www.ema.europa.eu", desc: "欧洲药品管理局", tags: ["权威"] },
  { title: "丁香园", url: "https://www.dxy.cn", desc: "丁香园", tags: ["权威"] },
  { title: "丁香医生", url: "https://dxy.com", desc: "丁香医生", tags: ["权威"] },
  { title: "好大夫在线", url: "https://www.haodf.com", desc: "好大夫在线", tags: ["权威"] },
  { title: "挂号网", url: "https://www.guahao.com", desc: "挂号网", tags: ["权威"] },
  { title: "春雨医生", url: "https://www.chunyuyisheng.com", desc: "春雨医生", tags: ["权威"] },
  { title: "京东健康", url: "https://healthjd.com", desc: "京东健康", tags: ["权威"] },
  { title: "阿里健康", url: "https://www.alijk.com", desc: "阿里健康", tags: ["权威"] },
  { title: "中华医学会", url: "https://www.cma.org.cn", desc: "中华医学会", tags: ["权威"] },
  { title: "梅奥诊所", url: "https://www.mayoclinic.org", desc: "梅奥诊所", tags: ["权威"] },
  { title: "克利夫兰诊所", url: "https://my.clevelandclinic.org", desc: "克利夫兰诊所", tags: ["权威"] },
  { title: "约翰霍普金斯医学", url: "https://www.hopkinsmedicine.org", desc: "约翰霍普金斯医学", tags: ["权威"] },
  { title: "哈佛健康", url: "https://www.health.harvard.edu", desc: "哈佛健康", tags: ["权威"] },
  { title: "WebMD", url: "https://www.webmd.com", desc: "WebMD", tags: ["权威"] },
  { title: "MedlinePlus", url: "https://medlineplus.gov", desc: "MedlinePlus", tags: ["权威"] },
  { title: "英国国家医疗服务体系", url: "https://www.nhs.uk", desc: "英国国家医疗服务体系", tags: ["权威"] },
  { title: "中国营养学会", url: "https://www.cnsoc.org", desc: "中国营养学会", tags: ["权威"] },
  { title: "MyPlate", url: "https://www.myplate.gov", desc: "MyPlate", tags: ["权威"] },
  { title: "Eat Right", url: "https://www.eatright.org", desc: "Eat Right", tags: ["权威"] },
  { title: "Examine", url: "https://examine.com", desc: "Examine", tags: ["权威"] },
  { title: "薄荷健康", url: "https://www.boohee.com", desc: "薄荷健康", tags: ["权威"] },
  { title: "Keep", url: "https://www.gotokeep.com", desc: "Keep", tags: ["权威"] },
  { title: "Nike", url: "https://www.nike.com", desc: "Nike", tags: ["权威"] },
  { title: "Strava", url: "https://www.strava.com", desc: "Strava", tags: ["权威"] },
  { title: "MyFitnessPal", url: "https://www.myfitnesspal.com", desc: "MyFitnessPal", tags: ["权威"] },
  { title: "Peloton", url: "https://www.onepeloton.com", desc: "Peloton", tags: ["权威"] },
  { title: "Fitbit", url: "https://www.fitbit.com", desc: "Fitbit", tags: ["权威"] },
  { title: "Garmin", url: "https://www.garmin.com", desc: "Garmin", tags: ["权威"] },
  { title: "国家体育总局", url: "https://www.sport.gov.cn", desc: "国家体育总局", tags: ["权威"] },
  { title: "国际奥委会", url: "https://olympics.com", desc: "国际奥委会", tags: ["权威"] },
  { title: "中国心理学会", url: "https://www.cpsbeijing.org", desc: "中国心理学会", tags: ["权威"] },
  { title: "简单心理", url: "https://www.jiandanxinli.com", desc: "简单心理", tags: ["权威"] },
  { title: "壹心理", url: "https://www.xinli001.com", desc: "壹心理", tags: ["权威"] },
  { title: "美国心理学会", url: "https://www.apa.org", desc: "美国心理学会", tags: ["权威"] },
  { title: "Mind", url: "https://www.mind.org.uk", desc: "Mind", tags: ["权威"] },
  { title: "联合国儿童基金会", url: "https://www.unicef.org", desc: "联合国儿童基金会", tags: ["权威"] },
  { title: "宝宝树", url: "https://www.babytree.com", desc: "宝宝树", tags: ["权威"] },
  { title: "亲宝宝", url: "https://www.qbaobao.com", desc: "亲宝宝", tags: ["权威"] },
  { title: "育儿网", url: "https://www.ci123.com", desc: "育儿网", tags: ["权威"] },
  { title: "美国儿科学会", url: "https://www.healthychildren.org", desc: "美国儿科学会", tags: ["权威"] },
  { title: "Zero to Three", url: "https://www.zerotothree.org", desc: "Zero to Three", tags: ["权威"] },
  { title: "Common Sense Media", url: "https://www.commonsensemedia.org", desc: "Common Sense Media", tags: ["权威"] },
  { title: "好好住", url: "https://www.haohaozhu.com", desc: "好好住", tags: ["权威"] },
  { title: "Airbnb", url: "https://www.airbnb.com", desc: "Airbnb", tags: ["权威"] },
  { title: "Booking.com", url: "https://www.booking.com", desc: "Booking.com", tags: ["权威"] },
  { title: "携程", url: "https://www.ctrip.com", desc: "携程", tags: ["权威"] },
  { title: "去哪儿", url: "https://www.qunar.com", desc: "去哪儿", tags: ["权威"] },
  { title: "飞猪", url: "https://www.fliggy.com", desc: "飞猪", tags: ["权威"] },
  { title: "马蜂窝", url: "https://www.mafengwo.cn", desc: "马蜂窝", tags: ["权威"] },
  { title: "穷游", url: "https://www.qyer.com", desc: "穷游", tags: ["权威"] },
  { title: "Tripadvisor", url: "https://www.tripadvisor.com", desc: "Tripadvisor", tags: ["权威"] },
  { title: "Lonely Planet", url: "https://www.lonelyplanet.com", desc: "Lonely Planet", tags: ["权威"] },
  { title: "国家地理", url: "https://www.nationalgeographic.com", desc: "国家地理", tags: ["权威"] },
  { title: "联合国世界旅游组织", url: "https://www.unwto.org", desc: "联合国世界旅游组织", tags: ["权威"] },
  { title: "文化和旅游部", url: "https://www.mct.gov.cn", desc: "文化和旅游部", tags: ["权威"] },
  { title: "中国消费者协会", url: "https://www.cca.org.cn", desc: "中国消费者协会", tags: ["权威"] },
  { title: "消费者报告", url: "https://www.consumerreports.org", desc: "消费者报告", tags: ["权威"] },
  { title: "什么值得买", url: "https://www.smzdm.com", desc: "什么值得买", tags: ["权威"] },
  { title: "国家市场监督管理总局", url: "https://www.samr.gov.cn", desc: "国家市场监督管理总局", tags: ["权威"] },
  { title: "中国质量认证中心", url: "https://www.cqc.com.cn", desc: "中国质量认证中心", tags: ["权威"] },
  { title: "无国界医生", url: "https://www.msf.org", desc: "无国界医生", tags: ["权威"] },
  { title: "红十字会与红新月会国际联合会", url: "https://www.ifrc.org", desc: "红十字会与红新月会国际联合会", tags: ["权威"] },
  { title: "中国红十字会", url: "https://www.redcross.org.cn", desc: "中国红十字会", tags: ["权威"] },
  { title: "美国红十字会", url: "https://www.redcross.org", desc: "美国红十字会", tags: ["权威"] },
  { title: "比尔及梅琳达盖茨基金会", url: "https://www.gatesfoundation.org", desc: "比尔及梅琳达盖茨基金会", tags: ["权威"] },
  { title: "世界癌症研究基金会", url: "https://www.wcrf.org", desc: "世界癌症研究基金会", tags: ["权威"] },
  { title: "美国心脏协会", url: "https://www.heart.org", desc: "美国心脏协会", tags: ["权威"] },
  { title: "美国癌症协会", url: "https://www.cancer.org", desc: "美国癌症协会", tags: ["权威"] },
  { title: "中国抗癌协会", url: "https://www.caca.org.cn", desc: "中国抗癌协会", tags: ["权威"] },
  { title: "美国糖尿病协会", url: "https://diabetes.org", desc: "美国糖尿病协会", tags: ["权威"] },
  { title: "联合国艾滋病规划署", url: "https://www.unaids.org", desc: "联合国艾滋病规划署", tags: ["权威"] },
  { title: "世界粮食计划署", url: "https://www.wfp.org", desc: "世界粮食计划署", tags: ["权威"] },
  { title: "国家食品安全风险评估中心", url: "https://www.cfs.gov.cn", desc: "国家食品安全风险评估中心", tags: ["权威"] },
  { title: "中国健康教育中心", url: "https://www.nihe.org.cn", desc: "中国健康教育中心", tags: ["权威"] },
  { title: "医学界", url: "https://www.yxj.org.cn", desc: "医学界", tags: ["权威"] },
  { title: "健康时报", url: "https://www.jksb.com.cn", desc: "健康时报", tags: ["权威"] },
  { title: "生命时报", url: "https://www.lifetimes.com.cn", desc: "生命时报", tags: ["权威"] },
  { title: "果壳", url: "https://www.guokr.com", desc: "果壳", tags: ["权威"] },
  { title: "睡眠基金会", url: "https://www.sleepfoundation.org", desc: "睡眠基金会", tags: ["权威"] },
  { title: "12306", url: "https://www.12306.cn", desc: "12306", tags: ["权威"] },
  { title: "中国国航", url: "https://www.airchina.com.cn", desc: "中国国航", tags: ["权威"] },
  { title: "东方航空", url: "https://www.ceair.com", desc: "东方航空", tags: ["权威"] },
  { title: "南方航空", url: "https://www.csair.com", desc: "南方航空", tags: ["权威"] },
  { title: "美团", url: "https://www.meituan.com", desc: "美团", tags: ["权威"] },
  { title: "大众点评", url: "https://www.dianping.com", desc: "大众点评", tags: ["权威"] },
  { title: "饿了么", url: "https://www.ele.me", desc: "饿了么", tags: ["权威"] },
  { title: "盒马", url: "https://www.freshippo.com", desc: "盒马", tags: ["权威"] },
  { title: "京东", url: "https://www.jd.com", desc: "京东", tags: ["权威"] },
  { title: "淘宝", url: "https://www.taobao.com", desc: "淘宝", tags: ["权威"] },
  { title: "天猫", url: "https://www.tmall.com", desc: "天猫", tags: ["权威"] },
  { title: "亚马逊", url: "https://www.amazon.com", desc: "亚马逊", tags: ["权威"] },
  { title: "宜家", url: "https://www.ikea.com", desc: "宜家", tags: ["权威"] },
]);
