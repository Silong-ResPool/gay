/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：体育竞技（分类 id：u-u）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-u.js
 */

SL_DATA.category("u-u", [
  { title: "国际奥委会", url: "https://www.olympics.com", desc: "国际奥委会", tags: ["权威"] },
  { title: "国际残奥委会", url: "https://www.paralympic.org", desc: "国际残奥委会", tags: ["权威"] },
  { title: "世界反兴奋剂机构", url: "https://www.wada-ama.org", desc: "世界反兴奋剂机构", tags: ["权威"] },
  { title: "国际体育仲裁法庭", url: "https://www.tas-cas.org", desc: "国际体育仲裁法庭", tags: ["权威"] },
  { title: "国际足联", url: "https://www.fifa.com", desc: "国际足联", tags: ["权威"] },
  { title: "欧足联", url: "https://www.uefa.com", desc: "欧足联", tags: ["权威"] },
  { title: "亚足联", url: "https://www.the-afc.com", desc: "亚足联", tags: ["权威"] },
  { title: "国际篮联", url: "https://www.fiba.basketball", desc: "国际篮联", tags: ["权威"] },
  { title: "NBA", url: "https://www.nba.com", desc: "NBA", tags: ["权威"] },
  { title: "WNBA", url: "https://www.wnba.com", desc: "WNBA", tags: ["权威"] },
  { title: "国际排联", url: "https://www.fivb.com", desc: "国际排联", tags: ["权威"] },
  { title: "国际乒联", url: "https://www.ittf.com", desc: "国际乒联", tags: ["权威"] },
  { title: "世界羽联", url: "https://bwfbadminton.com", desc: "世界羽联", tags: ["权威"] },
  { title: "国际网联", url: "https://www.itftennis.com", desc: "国际网联", tags: ["权威"] },
  { title: "ATP", url: "https://www.atptour.com", desc: "ATP", tags: ["权威"] },
  { title: "WTA", url: "https://www.wtatennis.com", desc: "WTA", tags: ["权威"] },
  { title: "世界田联", url: "https://worldathletics.org", desc: "世界田联", tags: ["权威"] },
  { title: "世界泳联", url: "https://www.worldaquatics.com", desc: "世界泳联", tags: ["权威"] },
  { title: "国际体操联合会", url: "https://www.gymnastics.sport", desc: "国际体操联合会", tags: ["权威"] },
  { title: "国际自行车联盟", url: "https://www.uci.org", desc: "国际自行车联盟", tags: ["权威"] },
  { title: "国际滑冰联盟", url: "https://www.isu.org", desc: "国际滑冰联盟", tags: ["权威"] },
  { title: "国际冰球联合会", url: "https://www.iihf.com", desc: "国际冰球联合会", tags: ["权威"] },
  { title: "世界橄榄球", url: "https://www.world.rugby", desc: "世界橄榄球", tags: ["权威"] },
  { title: "国际曲棍球联合会", url: "https://www.fih.hockey", desc: "国际曲棍球联合会", tags: ["权威"] },
  { title: "国际手球联合会", url: "https://www.ihf.info", desc: "国际手球联合会", tags: ["权威"] },
  { title: "国际射击联合会", url: "https://www.issf-sports.org", desc: "国际射击联合会", tags: ["权威"] },
  { title: "世界射箭", url: "https://www.worldarchery.sport", desc: "世界射箭", tags: ["权威"] },
  { title: "国际举重联合会", url: "https://www.iwf.sport", desc: "国际举重联合会", tags: ["权威"] },
  { title: "国际柔道联合会", url: "https://www.ijf.org", desc: "国际柔道联合会", tags: ["权威"] },
  { title: "世界摔跤联合会", url: "https://uww.org", desc: "世界摔跤联合会", tags: ["权威"] },
  { title: "世界跆拳道", url: "https://www.worldtaekwondo.org", desc: "世界跆拳道", tags: ["权威"] },
  { title: "国际马术联合会", url: "https://www.fei.org", desc: "国际马术联合会", tags: ["权威"] },
  { title: "世界帆船", url: "https://www.sailing.org", desc: "世界帆船", tags: ["权威"] },
  { title: "世界赛艇", url: "https://worldrowing.com", desc: "世界赛艇", tags: ["权威"] },
  { title: "国际皮划艇联合会", url: "https://www.canoeicf.com", desc: "国际皮划艇联合会", tags: ["权威"] },
  { title: "国际登山联合会", url: "https://www.theuiaa.org", desc: "国际登山联合会", tags: ["权威"] },
  { title: "国际滑雪联合会", url: "https://www.fis-ski.com", desc: "国际滑雪联合会", tags: ["权威"] },
  { title: "国际冬季两项联盟", url: "https://www.biathlonworld.com", desc: "国际冬季两项联盟", tags: ["权威"] },
  { title: "国际无舵雪橇联合会", url: "https://www.fil-luge.org", desc: "国际无舵雪橇联合会", tags: ["权威"] },
  { title: "国际雪车联合会", url: "https://www.ibsf.org", desc: "国际雪车联合会", tags: ["权威"] },
  { title: "世界冰壶联合会", url: "https://worldcurling.org", desc: "世界冰壶联合会", tags: ["权威"] },
  { title: "国际大学生体育联合会", url: "https://www.fisu.net", desc: "国际大学生体育联合会", tags: ["权威"] },
  { title: "世界运动会", url: "https://www.theworldgames.org", desc: "世界运动会", tags: ["权威"] },
  { title: "亚奥理事会", url: "https://www.ocasia.org", desc: "亚奥理事会", tags: ["权威"] },
  { title: "美国奥委会", url: "https://www.teamusa.org", desc: "美国奥委会", tags: ["权威"] },
  { title: "英国奥委会", url: "https://www.teamgb.com", desc: "英国奥委会", tags: ["权威"] },
  { title: "中国奥委会", url: "https://www.olympic.cn", desc: "中国奥委会", tags: ["权威"] },
  { title: "日本奥委会", url: "https://www.joc.or.jp", desc: "日本奥委会", tags: ["权威"] },
  { title: "澳大利亚奥委会", url: "https://www.olympics.com.au", desc: "澳大利亚奥委会", tags: ["权威"] },
  { title: "加拿大奥委会", url: "https://olympic.ca", desc: "加拿大奥委会", tags: ["权威"] },
  { title: "德国奥委会", url: "https://www.dosb.de", desc: "德国奥委会", tags: ["权威"] },
  { title: "法国奥委会", url: "https://www.franceolympique.com", desc: "法国奥委会", tags: ["权威"] },
  { title: "意大利奥委会", url: "https://www.coni.it", desc: "意大利奥委会", tags: ["权威"] },
  { title: "西班牙奥委会", url: "https://www.coe.es", desc: "西班牙奥委会", tags: ["权威"] },
  { title: "英格兰超级联赛", url: "https://www.premierleague.com", desc: "英格兰超级联赛", tags: ["权威"] },
  { title: "西班牙足球甲级联赛", url: "https://www.laliga.com", desc: "西班牙足球甲级联赛", tags: ["权威"] },
  { title: "意大利足球甲级联赛", url: "https://www.legaseriea.it", desc: "意大利足球甲级联赛", tags: ["权威"] },
  { title: "德国足球甲级联赛", url: "https://www.bundesliga.com", desc: "德国足球甲级联赛", tags: ["权威"] },
  { title: "法国足球甲级联赛", url: "https://www.ligue1.com", desc: "法国足球甲级联赛", tags: ["权威"] },
  { title: "美国职业棒球大联盟", url: "https://www.mlb.com", desc: "美国职业棒球大联盟", tags: ["权威"] },
  { title: "美国职业橄榄球大联盟", url: "https://www.nfl.com", desc: "美国职业橄榄球大联盟", tags: ["权威"] },
  { title: "美国职业冰球联盟", url: "https://www.nhl.com", desc: "美国职业冰球联盟", tags: ["权威"] },
  { title: "美国职业足球大联盟", url: "https://www.mlssoccer.com", desc: "美国职业足球大联盟", tags: ["权威"] },
  { title: "中国足球协会", url: "https://www.thecfa.cn", desc: "中国足球协会", tags: ["权威"] },
  { title: "CBA 联赛", url: "https://www.cba.net.cn", desc: "CBA 联赛", tags: ["权威"] },
  { title: "中国排球协会", url: "https://www.volleyball.org.cn", desc: "中国排球协会", tags: ["权威"] },
  { title: "中国羽毛球协会", url: "https://www.badminton.org.cn", desc: "中国羽毛球协会", tags: ["权威"] },
  { title: "中国田径协会", url: "https://www.athletics.org.cn", desc: "中国田径协会", tags: ["权威"] },
  { title: "中国游泳协会", url: "https://www.swimming.org.cn", desc: "中国游泳协会", tags: ["权威"] },
  { title: "中国网球协会", url: "https://www.tennis.org.cn", desc: "中国网球协会", tags: ["权威"] },
  { title: "国家体育总局", url: "https://www.sport.gov.cn", desc: "国家体育总局", tags: ["权威"] },
  { title: "中华全国体育总会", url: "https://www.sport.org.cn", desc: "中华全国体育总会", tags: ["权威"] },
  { title: "中国体育科学学会", url: "https://www.csss.cn", desc: "中国体育科学学会", tags: ["权威"] },
  { title: "北京体育大学", url: "https://www.bsu.edu.cn", desc: "北京体育大学", tags: ["权威"] },
  { title: "上海体育大学", url: "https://www.sus.edu.cn", desc: "上海体育大学", tags: ["权威"] },
  { title: "国家体育总局体育科学研究所", url: "https://www.ciss.cn", desc: "国家体育总局体育科学研究所", tags: ["权威"] },
  { title: "美国运动医学会", url: "https://www.acsm.org", desc: "美国运动医学会", tags: ["权威"] },
  { title: "美国国家体能协会", url: "https://www.nsca.com", desc: "美国国家体能协会", tags: ["权威"] },
  { title: "英国运动医学杂志", url: "https://bjsm.bmj.com", desc: "英国运动医学杂志", tags: ["权威"] },
  { title: "国际运动生物力学学会", url: "https://www.isbs.org", desc: "国际运动生物力学学会", tags: ["权威"] },
  { title: "ESPN", url: "https://www.espn.com", desc: "ESPN", tags: ["权威"] },
  { title: "BBC 体育", url: "https://www.bbc.com", desc: "BBC 体育", tags: ["权威"] },
  { title: "Sky Sports", url: "https://www.skysports.com", desc: "Sky Sports", tags: ["权威"] },
  { title: "Strava", url: "https://www.strava.com", desc: "Strava", tags: ["权威"] },
  { title: "Bleacher Report", url: "https://bleacherreport.com", desc: "Bleacher Report", tags: ["权威"] },
  { title: "Yahoo 体育", url: "https://sports.yahoo.com", desc: "Yahoo 体育", tags: ["权威"] },
  { title: "虎扑", url: "https://www.hupu.com", desc: "虎扑", tags: ["权威"] },
  { title: "新浪体育", url: "https://sports.sina.com.cn", desc: "新浪体育", tags: ["权威"] },
  { title: "腾讯体育", url: "https://sports.qq.com", desc: "腾讯体育", tags: ["权威"] },
  { title: "懂球帝", url: "https://www.dongqiudi.com", desc: "懂球帝", tags: ["权威"] },
  { title: "直播吧", url: "https://www.zhibo8.cc", desc: "直播吧", tags: ["权威"] },
  { title: "中国中央电视台", url: "https://www.cctv.com", desc: "中国中央电视台", tags: ["权威"] },
  { title: "新华网", url: "https://www.xinhuanet.com", desc: "新华网", tags: ["权威"] },
  { title: "国际攀岩联合会", url: "https://www.ifsc-climbing.org", desc: "国际攀岩联合会", tags: ["权威"] },
  { title: "Sports Reference", url: "https://www.sports-reference.com", desc: "Sports Reference", tags: ["权威"] },
  { title: "FBref", url: "https://fbref.com", desc: "FBref", tags: ["权威"] },
  { title: "Transfermarkt", url: "https://www.transfermarkt.com", desc: "Transfermarkt", tags: ["权威"] },
  { title: "Sofascore", url: "https://www.sofascore.com", desc: "Sofascore", tags: ["权威"] },
  { title: "国际越野跑协会", url: "https://itra.run", desc: "国际越野跑协会", tags: ["权威"] },
  { title: "世界马拉松大满贯", url: "https://www.worldmarathonmajors.com", desc: "世界马拉松大满贯", tags: ["权威"] },
]);
