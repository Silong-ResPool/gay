/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：艺术设计（分类 id：u-n）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-n.js
 */

SL_DATA.category("u-n", [
  { title: "大都会艺术博物馆", url: "https://www.metmuseum.org", desc: "大都会艺术博物馆", tags: ["权威"] },
  { title: "卢浮宫", url: "https://www.louvre.fr", desc: "卢浮宫", tags: ["权威"] },
  { title: "大英博物馆", url: "https://www.britishmuseum.org", desc: "大英博物馆", tags: ["权威"] },
  { title: "现代艺术博物馆", url: "https://www.moma.org", desc: "现代艺术博物馆", tags: ["权威"] },
  { title: "泰特美术馆", url: "https://www.tate.org.uk", desc: "泰特美术馆", tags: ["权威"] },
  { title: "英国国家美术馆", url: "https://www.nationalgallery.org.uk", desc: "英国国家美术馆", tags: ["权威"] },
  { title: "盖蒂博物馆", url: "https://www.getty.edu", desc: "盖蒂博物馆", tags: ["权威"] },
  { title: "史密森尼学会", url: "https://www.si.edu", desc: "史密森尼学会", tags: ["权威"] },
  { title: "美国国家美术馆", url: "https://www.nga.gov", desc: "美国国家美术馆", tags: ["权威"] },
  { title: "惠特尼美术馆", url: "https://whitney.org", desc: "惠特尼美术馆", tags: ["权威"] },
  { title: "古根海姆美术馆", url: "https://www.guggenheim.org", desc: "古根海姆美术馆", tags: ["权威"] },
  { title: "芝加哥艺术博物馆", url: "https://www.artic.edu", desc: "芝加哥艺术博物馆", tags: ["权威"] },
  { title: "费城艺术博物馆", url: "https://www.philamuseum.org", desc: "费城艺术博物馆", tags: ["权威"] },
  { title: "波士顿美术博物馆", url: "https://www.mfa.org", desc: "波士顿美术博物馆", tags: ["权威"] },
  { title: "普拉多博物馆", url: "https://www.museodelprado.es", desc: "普拉多博物馆", tags: ["权威"] },
  { title: "乌菲兹美术馆", url: "https://www.uffizi.it", desc: "乌菲兹美术馆", tags: ["权威"] },
  { title: "梵蒂冈博物馆", url: "https://www.museivaticani.va", desc: "梵蒂冈博物馆", tags: ["权威"] },
  { title: "阿姆斯特丹国立博物馆", url: "https://www.rijksmuseum.nl", desc: "阿姆斯特丹国立博物馆", tags: ["权威"] },
  { title: "凡尔赛宫", url: "https://www.chateauversailles.fr", desc: "凡尔赛宫", tags: ["权威"] },
  { title: "奥赛博物馆", url: "https://www.musee-orsay.fr", desc: "奥赛博物馆", tags: ["权威"] },
  { title: "蓬皮杜中心", url: "https://www.centredepompidou.fr", desc: "蓬皮杜中心", tags: ["权威"] },
  { title: "维多利亚与阿尔伯特博物馆", url: "https://www.vam.ac.uk", desc: "维多利亚与阿尔伯特博物馆", tags: ["权威"] },
  { title: "台北故宫博物院", url: "https://www.npm.gov.tw", desc: "台北故宫博物院", tags: ["权威"] },
  { title: "故宫博物院", url: "https://www.dpm.org.cn", desc: "故宫博物院", tags: ["权威"] },
  { title: "中国国家博物馆", url: "https://www.chnmuseum.cn", desc: "中国国家博物馆", tags: ["权威"] },
  { title: "上海博物馆", url: "https://www.shanghaimuseum.net", desc: "上海博物馆", tags: ["权威"] },
  { title: "中国美术馆", url: "https://www.namoc.org", desc: "中国美术馆", tags: ["权威"] },
  { title: "苏州博物馆", url: "https://www.szmuseum.com", desc: "苏州博物馆", tags: ["权威"] },
  { title: "陕西历史博物馆", url: "https://www.sxhm.com", desc: "陕西历史博物馆", tags: ["权威"] },
  { title: "三星堆博物馆", url: "https://www.sxd.cn", desc: "三星堆博物馆", tags: ["权威"] },
  { title: "敦煌研究院", url: "https://www.e-dunhuang.com", desc: "敦煌研究院", tags: ["权威"] },
  { title: "湖南省博物馆", url: "https://www.hnmuseum.com", desc: "湖南省博物馆", tags: ["权威"] },
  { title: "南京博物院", url: "https://www.njmuseum.com", desc: "南京博物院", tags: ["权威"] },
  { title: "浙江美术馆", url: "https://www.zjam.org.cn", desc: "浙江美术馆", tags: ["权威"] },
  { title: "广东美术馆", url: "https://www.gdmoa.org", desc: "广东美术馆", tags: ["权威"] },
  { title: "香港艺术馆", url: "https://hk.art.museum", desc: "香港艺术馆", tags: ["权威"] },
  { title: "M+博物馆", url: "https://www.mplus.org.hk", desc: "M+博物馆", tags: ["权威"] },
  { title: "798艺术区", url: "https://www.798art.org", desc: "798艺术区", tags: ["权威"] },
  { title: "Artsy", url: "https://www.artsy.net", desc: "Artsy", tags: ["权威"] },
  { title: "Artnet", url: "https://www.artnet.com", desc: "Artnet", tags: ["权威"] },
  { title: "Artforum", url: "https://www.artforum.com", desc: "Artforum", tags: ["权威"] },
  { title: "艺术新闻中文版", url: "https://www.theartnewspaper.cn", desc: "艺术新闻中文版", tags: ["权威"] },
  { title: "Hyperallergic", url: "https://hyperallergic.com", desc: "Hyperallergic", tags: ["权威"] },
  { title: "Colossal", url: "https://www.thisiscolossal.com", desc: "Colossal", tags: ["权威"] },
  { title: "Behance", url: "https://www.behance.net", desc: "Behance", tags: ["权威"] },
  { title: "Dribbble", url: "https://dribbble.com", desc: "Dribbble", tags: ["权威"] },
  { title: "DeviantArt", url: "https://www.deviantart.com", desc: "DeviantArt", tags: ["权威"] },
  { title: "Pixiv", url: "https://www.pixiv.net", desc: "Pixiv", tags: ["权威"] },
  { title: "ArtStation", url: "https://www.artstation.com", desc: "ArtStation", tags: ["权威"] },
  { title: "Designboom", url: "https://www.designboom.com", desc: "Designboom", tags: ["权威"] },
  { title: "Dezeen", url: "https://www.dezeen.com", desc: "Dezeen", tags: ["权威"] },
  { title: "ArchDaily", url: "https://www.archdaily.com", desc: "ArchDaily", tags: ["权威"] },
  { title: "Domus", url: "https://www.domusweb.it", desc: "Domus", tags: ["权威"] },
  { title: "Wallpaper", url: "https://www.wallpaper.com", desc: "Wallpaper", tags: ["权威"] },
  { title: "Its Nice That", url: "https://www.itsnicethat.com", desc: "Its Nice That", tags: ["权威"] },
  { title: "Creative Review", url: "https://www.creativereview.co.uk", desc: "Creative Review", tags: ["权威"] },
  { title: "AIGA", url: "https://www.aiga.org", desc: "AIGA", tags: ["权威"] },
  { title: "Design Museum", url: "https://designmuseum.org", desc: "Design Museum", tags: ["权威"] },
  { title: "Cooper Hewitt", url: "https://www.cooperhewitt.org", desc: "Cooper Hewitt", tags: ["权威"] },
  { title: "站酷", url: "https://www.zcool.com.cn", desc: "站酷", tags: ["权威"] },
  { title: "花瓣网", url: "https://huaban.com", desc: "花瓣网", tags: ["权威"] },
  { title: "视觉中国", url: "https://www.vcg.com", desc: "视觉中国", tags: ["权威"] },
  { title: "UI中国", url: "https://www.ui.cn", desc: "UI中国", tags: ["权威"] },
  { title: "优设网", url: "https://www.uisdc.com", desc: "优设网", tags: ["权威"] },
  { title: "中国美术学院", url: "https://www.caa.edu.cn", desc: "中国美术学院", tags: ["权威"] },
  { title: "中央美术学院", url: "https://www.cafa.edu.cn", desc: "中央美术学院", tags: ["权威"] },
  { title: "清华大学美术学院", url: "https://ad.tsinghua.edu.cn", desc: "清华大学美术学院", tags: ["权威"] },
  { title: "罗德岛设计学院", url: "https://www.risd.edu", desc: "罗德岛设计学院", tags: ["权威"] },
  { title: "帕森斯设计学院", url: "https://www.newschool.edu", desc: "帕森斯设计学院", tags: ["权威"] },
  { title: "皇家艺术学院", url: "https://www.rca.ac.uk", desc: "皇家艺术学院", tags: ["权威"] },
  { title: "伦敦艺术大学", url: "https://www.arts.ac.uk", desc: "伦敦艺术大学", tags: ["权威"] },
  { title: "iF设计奖", url: "https://ifdesign.com", desc: "iF设计奖", tags: ["权威"] },
  { title: "红点设计大奖", url: "https://www.red-dot.org", desc: "红点设计大奖", tags: ["权威"] },
  { title: "美国工业设计师协会", url: "https://www.idsa.org", desc: "美国工业设计师协会", tags: ["权威"] },
  { title: "D&AD", url: "https://www.dandad.org", desc: "D&AD", tags: ["权威"] },
  { title: "One Show", url: "https://www.oneshow.org", desc: "One Show", tags: ["权威"] },
  { title: "Tokyo TDC", url: "https://www.tokyotypedirectorsclub.org", desc: "Tokyo TDC", tags: ["权威"] },
  { title: "金点设计奖", url: "https://www.goldenpin.org.tw", desc: "金点设计奖", tags: ["权威"] },
  { title: "中国设计智造大奖", url: "https://www.dianaward.com", desc: "中国设计智造大奖", tags: ["权威"] },
  { title: "中国红星奖", url: "https://www.redstaraward.org", desc: "中国红星奖", tags: ["权威"] },
  { title: "A Design Award", url: "https://adesignaward.com", desc: "A Design Award", tags: ["权威"] },
  { title: "威尼斯双年展", url: "https://www.labiennale.org", desc: "威尼斯双年展", tags: ["权威"] },
  { title: "卡塞尔文献展", url: "https://www.documenta.de", desc: "卡塞尔文献展", tags: ["权威"] },
  { title: "圣保罗双年展", url: "https://www.bienal.org.br", desc: "圣保罗双年展", tags: ["权威"] },
  { title: "上海双年展", url: "https://www.shanghaibiennale.org", desc: "上海双年展", tags: ["权威"] },
  { title: "马格南图片社", url: "https://www.magnumphotos.com", desc: "马格南图片社", tags: ["权威"] },
  { title: "世界新闻摄影比赛", url: "https://www.worldpressphoto.org", desc: "世界新闻摄影比赛", tags: ["权威"] },
  { title: "国际摄影中心", url: "https://www.icp.org", desc: "国际摄影中心", tags: ["权威"] },
  { title: "光圈基金会", url: "https://aperture.org", desc: "光圈基金会", tags: ["权威"] },
  { title: "LensCulture", url: "https://www.lensculture.com", desc: "LensCulture", tags: ["权威"] },
  { title: "Foam摄影博物馆", url: "https://www.foam.org", desc: "Foam摄影博物馆", tags: ["权威"] },
  { title: "中国摄影家协会", url: "https://www.cpanet.org.cn", desc: "中国摄影家协会", tags: ["权威"] },
  { title: "三影堂摄影艺术中心", url: "https://www.threeshadows.cn", desc: "三影堂摄影艺术中心", tags: ["权威"] },
  { title: "谷德设计网", url: "https://www.gooood.cn", desc: "谷德设计网", tags: ["权威"] },
  { title: "Architizer", url: "https://architizer.com", desc: "Architizer", tags: ["权威"] },
  { title: "有方", url: "https://www.archiposition.com", desc: "有方", tags: ["权威"] },
  { title: "中国建筑学会", url: "https://www.chinaasc.org", desc: "中国建筑学会", tags: ["权威"] },
  { title: "英国皇家建筑师学会", url: "https://www.architecture.com", desc: "英国皇家建筑师学会", tags: ["权威"] },
  { title: "美国建筑师协会", url: "https://www.aia.org", desc: "美国建筑师协会", tags: ["权威"] },
  { title: "加拿大建筑中心", url: "https://www.cca.qc.ca", desc: "加拿大建筑中心", tags: ["权威"] },
]);
