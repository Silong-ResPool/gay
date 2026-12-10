/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：历史文明（分类 id：u-c）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-c.js
 */

SL_DATA.category("u-c", [
  { title: "联合国教科文组织", url: "https://www.unesco.org", desc: "联合国教科文组织", tags: ["权威"] },
  { title: "世界遗产中心", url: "https://whc.unesco.org", desc: "世界遗产中心", tags: ["权威"] },
  { title: "国际古迹遗址理事会", url: "https://www.icomos.org", desc: "国际古迹遗址理事会", tags: ["权威"] },
  { title: "ICCROM", url: "https://www.iccrom.org", desc: "ICCROM", tags: ["权威"] },
  { title: "大英博物馆", url: "https://www.britishmuseum.org", desc: "大英博物馆", tags: ["权威"] },
  { title: "卢浮宫", url: "https://www.louvre.fr", desc: "卢浮宫", tags: ["权威"] },
  { title: "大都会艺术博物馆", url: "https://www.metmuseum.org", desc: "大都会艺术博物馆", tags: ["权威"] },
  { title: "史密森尼学会", url: "https://www.si.edu", desc: "史密森尼学会", tags: ["权威"] },
  { title: "史密森尼亚洲艺术博物馆", url: "https://asia.si.edu", desc: "史密森尼亚洲艺术博物馆", tags: ["权威"] },
  { title: "美国国家美术馆", url: "https://www.nga.gov", desc: "美国国家美术馆", tags: ["权威"] },
  { title: "梵蒂冈博物馆", url: "https://www.museivaticani.va", desc: "梵蒂冈博物馆", tags: ["权威"] },
  { title: "乌菲齐美术馆", url: "https://www.uffizi.it", desc: "乌菲齐美术馆", tags: ["权威"] },
  { title: "普拉多博物馆", url: "https://www.museodelprado.es", desc: "普拉多博物馆", tags: ["权威"] },
  { title: "荷兰国立博物馆", url: "https://www.rijksmuseum.nl", desc: "荷兰国立博物馆", tags: ["权威"] },
  { title: "艾尔米塔什博物馆", url: "https://www.hermitagemuseum.org", desc: "艾尔米塔什博物馆", tags: ["权威"] },
  { title: "柏林国家博物馆", url: "https://www.smb.museum", desc: "柏林国家博物馆", tags: ["权威"] },
  { title: "雅典卫城博物馆", url: "https://www.theacropolismuseum.gr", desc: "雅典卫城博物馆", tags: ["权威"] },
  { title: "中国国家博物馆", url: "https://www.chnmuseum.cn", desc: "中国国家博物馆", tags: ["权威"] },
  { title: "故宫博物院", url: "https://www.dpm.org.cn", desc: "故宫博物院", tags: ["权威"] },
  { title: "台北故宫博物院", url: "https://www.npm.gov.tw", desc: "台北故宫博物院", tags: ["权威"] },
  { title: "陕西历史博物馆", url: "https://www.sxhm.com", desc: "陕西历史博物馆", tags: ["权威"] },
  { title: "上海博物馆", url: "https://www.shanghaimuseum.net", desc: "上海博物馆", tags: ["权威"] },
  { title: "南京博物院", url: "https://www.njmuseum.com", desc: "南京博物院", tags: ["权威"] },
  { title: "湖南博物院", url: "https://www.hnmuseum.com", desc: "湖南博物院", tags: ["权威"] },
  { title: "三星堆博物馆", url: "https://www.sxd.cn", desc: "三星堆博物馆", tags: ["权威"] },
  { title: "敦煌研究院", url: "https://www.e-dunhuang.com", desc: "敦煌研究院", tags: ["权威"] },
  { title: "中国国家图书馆", url: "https://www.nlc.cn", desc: "中国国家图书馆", tags: ["权威"] },
  { title: "国家文物局", url: "https://www.ncha.gov.cn", desc: "国家文物局", tags: ["权威"] },
  { title: "中国社会科学院", url: "https://www.cass.cn", desc: "中国社会科学院", tags: ["权威"] },
  { title: "中国考古网", url: "https://www.kaogu.cn", desc: "中国考古网", tags: ["权威"] },
  { title: "哈佛皮博迪博物馆", url: "https://peabody.harvard.edu", desc: "哈佛皮博迪博物馆", tags: ["权威"] },
  { title: "美国国会图书馆", url: "https://www.loc.gov", desc: "美国国会图书馆", tags: ["权威"] },
  { title: "美国国家档案馆", url: "https://www.archives.gov", desc: "美国国家档案馆", tags: ["权威"] },
  { title: "英国国家档案馆", url: "https://www.nationalarchives.gov.uk", desc: "英国国家档案馆", tags: ["权威"] },
  { title: "大英图书馆", url: "https://www.bl.uk", desc: "大英图书馆", tags: ["权威"] },
  { title: "博德利图书馆", url: "https://www.bodleian.ox.ac.uk", desc: "博德利图书馆", tags: ["权威"] },
  { title: "剑桥大学图书馆", url: "https://www.lib.cam.ac.uk", desc: "剑桥大学图书馆", tags: ["权威"] },
  { title: "互联网档案馆", url: "https://archive.org", desc: "互联网档案馆", tags: ["权威"] },
  { title: "HathiTrust", url: "https://www.hathitrust.org", desc: "HathiTrust", tags: ["权威"] },
  { title: "Europeana", url: "https://www.europeana.eu", desc: "Europeana", tags: ["权威"] },
  { title: "Gallica", url: "https://gallica.bnf.fr", desc: "Gallica", tags: ["权威"] },
  { title: "法国国家图书馆", url: "https://www.bnf.fr", desc: "法国国家图书馆", tags: ["权威"] },
  { title: "德国数字图书馆", url: "https://www.deutsche-digitale-bibliothek.de", desc: "德国数字图书馆", tags: ["权威"] },
  { title: "美国数字公共图书馆", url: "https://dp.la", desc: "美国数字公共图书馆", tags: ["权威"] },
  { title: "JSTOR", url: "https://www.jstor.org", desc: "JSTOR", tags: ["权威"] },
  { title: "Project MUSE", url: "https://muse.jhu.edu", desc: "Project MUSE", tags: ["权威"] },
  { title: "Persée", url: "https://www.persee.fr", desc: "Persée", tags: ["权威"] },
  { title: "牛津学术", url: "https://academic.oup.com", desc: "牛津学术", tags: ["权威"] },
  { title: "剑桥核心", url: "https://www.cambridge.org", desc: "剑桥核心", tags: ["权威"] },
  { title: "Taylor & Francis", url: "https://www.tandfonline.com", desc: "Taylor & Francis", tags: ["权威"] },
  { title: "Wiley在线图书馆", url: "https://onlinelibrary.wiley.com", desc: "Wiley在线图书馆", tags: ["权威"] },
  { title: "SAGE期刊", url: "https://journals.sagepub.com", desc: "SAGE期刊", tags: ["权威"] },
  { title: "Brill", url: "https://brill.com", desc: "Brill", tags: ["权威"] },
  { title: "De Gruyter", url: "https://www.degruyter.com", desc: "De Gruyter", tags: ["权威"] },
  { title: "SpringerLink", url: "https://link.springer.com", desc: "SpringerLink", tags: ["权威"] },
  { title: "美国历史学会", url: "https://www.historians.org", desc: "美国历史学会", tags: ["权威"] },
  { title: "英国皇家历史学会", url: "https://royalhistsoc.org", desc: "英国皇家历史学会", tags: ["权威"] },
  { title: "美国东方研究学会", url: "https://www.asor.org", desc: "美国东方研究学会", tags: ["权威"] },
  { title: "美国考古学会", url: "https://www.archaeological.org", desc: "美国考古学会", tags: ["权威"] },
  { title: "美国古物学会", url: "https://www.saa.org", desc: "美国古物学会", tags: ["权威"] },
  { title: "Antiquity", url: "https://www.antiquity.ac.uk", desc: "Antiquity", tags: ["权威"] },
  { title: "Archaeology Magazine", url: "https://www.archaeology.org", desc: "Archaeology Magazine", tags: ["权威"] },
  { title: "Old Bailey Online", url: "https://www.oldbaileyonline.org", desc: "Old Bailey Online", tags: ["权威"] },
  { title: "History Today", url: "https://www.historytoday.com", desc: "History Today", tags: ["权威"] },
  { title: "BBC History Extra", url: "https://www.historyextra.com", desc: "BBC History Extra", tags: ["权威"] },
  { title: "史密森尼杂志", url: "https://www.smithsonianmag.com", desc: "史密森尼杂志", tags: ["权威"] },
  { title: "国家地理", url: "https://www.nationalgeographic.com", desc: "国家地理", tags: ["权威"] },
  { title: "The Conversation", url: "https://theconversation.com", desc: "The Conversation", tags: ["权威"] },
  { title: "Aeon", url: "https://aeon.co", desc: "Aeon", tags: ["权威"] },
  { title: "中国社会科学网", url: "https://www.cssn.cn", desc: "中国社会科学网", tags: ["权威"] },
  { title: "中国哲学书电子化计划", url: "https://ctext.org", desc: "中国哲学书电子化计划", tags: ["权威"] },
  { title: "中国第一历史档案馆", url: "https://www.lsdag.com", desc: "中国第一历史档案馆", tags: ["权威"] },
  { title: "香港故宫文化博物馆", url: "https://www.hkpm.org.hk", desc: "香港故宫文化博物馆", tags: ["权威"] },
  { title: "澳门博物馆", url: "https://www.macaumuseum.gov.mo", desc: "澳门博物馆", tags: ["权威"] },
  { title: "中央研究院", url: "https://www.sinica.edu.tw", desc: "中央研究院", tags: ["权威"] },
  { title: "中研院历史语言研究所", url: "https://www.ihp.sinica.edu.tw", desc: "中研院历史语言研究所", tags: ["权威"] },
  { title: "台湾国家图书馆", url: "https://www.ncl.edu.tw", desc: "台湾国家图书馆", tags: ["权威"] },
  { title: "日本国立国会图书馆", url: "https://www.ndl.go.jp", desc: "日本国立国会图书馆", tags: ["权威"] },
  { title: "东京国立博物馆", url: "https://www.tnm.jp", desc: "东京国立博物馆", tags: ["权威"] },
  { title: "京都大学人文科学研究所", url: "https://www.zinbun.kyoto-u.ac.jp", desc: "京都大学人文科学研究所", tags: ["权威"] },
  { title: "奈良国立博物馆", url: "https://www.narahaku.go.jp", desc: "奈良国立博物馆", tags: ["权威"] },
  { title: "韩国国立中央博物馆", url: "https://www.museum.go.kr", desc: "韩国国立中央博物馆", tags: ["权威"] },
  { title: "维多利亚与阿尔伯特博物馆", url: "https://www.vam.ac.uk", desc: "维多利亚与阿尔伯特博物馆", tags: ["权威"] },
  { title: "泰特美术馆", url: "https://www.tate.org.uk", desc: "泰特美术馆", tags: ["权威"] },
  { title: "英国国家美术馆", url: "https://www.nationalgallery.org.uk", desc: "英国国家美术馆", tags: ["权威"] },
  { title: "奥赛博物馆", url: "https://www.musee-orsay.fr", desc: "奥赛博物馆", tags: ["权威"] },
  { title: "蓬皮杜中心", url: "https://www.centrepompidou.fr", desc: "蓬皮杜中心", tags: ["权威"] },
  { title: "World History Encyclopedia", url: "https://www.worldhistory.org", desc: "World History Encyclopedia", tags: ["权威"] },
  { title: "大英百科全书", url: "https://www.britannica.com", desc: "大英百科全书", tags: ["权威"] },
  { title: "斯坦福哲学百科全书", url: "https://plato.stanford.edu", desc: "斯坦福哲学百科全书", tags: ["权威"] },
  { title: "牛津研究百科全书", url: "https://oxfordre.com", desc: "牛津研究百科全书", tags: ["权威"] },
  { title: "伦敦大学历史研究所", url: "https://www.history.ac.uk", desc: "伦敦大学历史研究所", tags: ["权威"] },
  { title: "德国历史研究所", url: "https://www.ghi-dc.org", desc: "德国历史研究所", tags: ["权威"] },
  { title: "殖民地威廉斯堡", url: "https://www.colonialwilliamsburg.org", desc: "殖民地威廉斯堡", tags: ["权威"] },
  { title: "弗农山庄", url: "https://www.mountvernon.org", desc: "弗农山庄", tags: ["权威"] },
  { title: "罗马斗兽场考古公园", url: "https://parcocolosseo.it", desc: "罗马斗兽场考古公园", tags: ["权威"] },
  { title: "意大利文化部", url: "https://www.cultura.gov.it", desc: "意大利文化部", tags: ["权威"] },
  { title: "希腊文化部", url: "https://www.culture.gov.gr", desc: "希腊文化部", tags: ["权威"] },
  { title: "中国非物质文化遗产网", url: "https://www.ihchina.cn", desc: "中国非物质文化遗产网", tags: ["权威"] },
  { title: "中国历代人物传记资料库", url: "https://cbdb.fas.harvard.edu", desc: "中国历代人物传记资料库", tags: ["权威"] },
]);
