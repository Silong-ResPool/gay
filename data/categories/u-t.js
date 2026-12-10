/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：文博档案（分类 id：u-t）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-t.js
 */

SL_DATA.category("u-t", [
  { title: "故宫博物院", url: "https://www.dpm.org.cn", desc: "故宫博物院", tags: ["权威"] },
  { title: "中国国家博物馆", url: "https://www.chnmuseum.cn", desc: "中国国家博物馆", tags: ["权威"] },
  { title: "上海博物馆", url: "https://www.shanghaimuseum.net", desc: "上海博物馆", tags: ["权威"] },
  { title: "南京博物院", url: "https://www.njmuseum.com", desc: "南京博物院", tags: ["权威"] },
  { title: "陕西历史博物馆", url: "https://www.sxhm.com", desc: "陕西历史博物馆", tags: ["权威"] },
  { title: "湖南博物院", url: "https://www.hnmuseum.com", desc: "湖南博物院", tags: ["权威"] },
  { title: "浙江省博物馆", url: "https://www.zhejiangmuseum.com", desc: "浙江省博物馆", tags: ["权威"] },
  { title: "广东省博物馆", url: "https://www.gdmuseum.com", desc: "广东省博物馆", tags: ["权威"] },
  { title: "辽宁省博物馆", url: "https://www.lnmuseum.com.cn", desc: "辽宁省博物馆", tags: ["权威"] },
  { title: "四川博物院", url: "https://www.scmuseum.cn", desc: "四川博物院", tags: ["权威"] },
  { title: "首都博物馆", url: "https://www.capitalmuseum.org.cn", desc: "首都博物馆", tags: ["权威"] },
  { title: "中国美术馆", url: "https://www.namoc.org", desc: "中国美术馆", tags: ["权威"] },
  { title: "中华艺术宫", url: "https://www.artmuseumonline.org", desc: "中华艺术宫", tags: ["权威"] },
  { title: "上海当代艺术博物馆", url: "https://www.powerstationofart.com", desc: "上海当代艺术博物馆", tags: ["权威"] },
  { title: "中央美术学院美术馆", url: "https://cafamuseum.org", desc: "中央美术学院美术馆", tags: ["权威"] },
  { title: "UCCA 尤伦斯当代艺术中心", url: "https://ucca.org.cn", desc: "UCCA 尤伦斯当代艺术中心", tags: ["权威"] },
  { title: "敦煌研究院", url: "https://www.dha.ac.cn", desc: "敦煌研究院", tags: ["权威"] },
  { title: "数字敦煌", url: "https://www.e-dunhuang.com", desc: "数字敦煌", tags: ["权威"] },
  { title: "秦始皇帝陵博物院", url: "https://www.bmy.com.cn", desc: "秦始皇帝陵博物院", tags: ["权威"] },
  { title: "三星堆博物馆", url: "https://www.sxd.cn", desc: "三星堆博物馆", tags: ["权威"] },
  { title: "金沙遗址博物馆", url: "https://www.jinshasitemuseum.com", desc: "金沙遗址博物馆", tags: ["权威"] },
  { title: "苏州博物馆", url: "https://www.szmuseum.com", desc: "苏州博物馆", tags: ["权威"] },
  { title: "中国国家图书馆", url: "https://www.nlc.cn", desc: "中国国家图书馆", tags: ["权威"] },
  { title: "上海图书馆", url: "https://www.library.sh.cn", desc: "上海图书馆", tags: ["权威"] },
  { title: "国家文物局", url: "https://www.ncha.gov.cn", desc: "国家文物局", tags: ["权威"] },
  { title: "国家档案局", url: "https://www.saac.gov.cn", desc: "国家档案局", tags: ["权威"] },
  { title: "中国第一历史档案馆", url: "https://www.lsdag.com", desc: "中国第一历史档案馆", tags: ["权威"] },
  { title: "中国第二历史档案馆", url: "https://www.shac.net.cn", desc: "中国第二历史档案馆", tags: ["权威"] },
  { title: "中国文化遗产研究院", url: "https://www.cachi.org.cn", desc: "中国文化遗产研究院", tags: ["权威"] },
  { title: "中国非物质文化遗产网", url: "https://www.ihchina.cn", desc: "中国非物质文化遗产网", tags: ["权威"] },
  { title: "中国考古网", url: "https://www.kaogu.cn", desc: "中国考古网", tags: ["权威"] },
  { title: "中国哲学书电子化计划", url: "https://ctext.org", desc: "中国哲学书电子化计划", tags: ["权威"] },
  { title: "中国丝绸博物馆", url: "https://www.chinasilkmuseum.com", desc: "中国丝绸博物馆", tags: ["权威"] },
  { title: "山西博物院", url: "https://www.shanximuseum.com", desc: "山西博物院", tags: ["权威"] },
  { title: "天津博物馆", url: "https://www.tjbwg.com", desc: "天津博物馆", tags: ["权威"] },
  { title: "重庆中国三峡博物馆", url: "https://www.3gmuseum.cn", desc: "重庆中国三峡博物馆", tags: ["权威"] },
  { title: "湖北省博物馆", url: "https://www.hbww.org", desc: "湖北省博物馆", tags: ["权威"] },
  { title: "广东美术馆", url: "https://www.gdmoa.org", desc: "广东美术馆", tags: ["权威"] },
  { title: "龙美术馆", url: "https://www.thelongmuseum.org", desc: "龙美术馆", tags: ["权威"] },
  { title: "今日美术馆", url: "https://www.todayartmuseum.com", desc: "今日美术馆", tags: ["权威"] },
  { title: "香港故宫文化博物馆", url: "https://www.hkpm.org.hk", desc: "香港故宫文化博物馆", tags: ["权威"] },
  { title: "台北故宫博物院", url: "https://www.npm.gov.tw", desc: "台北故宫博物院", tags: ["权威"] },
  { title: "侵华日军南京大屠杀遇难同胞纪念馆", url: "https://www.nj1937.org", desc: "侵华日军南京大屠杀遇难同胞纪念馆", tags: ["权威"] },
  { title: "中国人民抗日战争纪念馆", url: "https://www.1937china.com", desc: "中国人民抗日战争纪念馆", tags: ["权威"] },
  { title: "大英博物馆", url: "https://www.britishmuseum.org", desc: "大英博物馆", tags: ["权威"] },
  { title: "卢浮宫", url: "https://www.louvre.fr", desc: "卢浮宫", tags: ["权威"] },
  { title: "奥赛博物馆", url: "https://www.musee-orsay.fr", desc: "奥赛博物馆", tags: ["权威"] },
  { title: "蓬皮杜中心", url: "https://www.centredepompidou.fr", desc: "蓬皮杜中心", tags: ["权威"] },
  { title: "凡尔赛宫", url: "https://www.chateauversailles.fr", desc: "凡尔赛宫", tags: ["权威"] },
  { title: "大都会艺术博物馆", url: "https://www.metmuseum.org", desc: "大都会艺术博物馆", tags: ["权威"] },
  { title: "现代艺术博物馆", url: "https://www.moma.org", desc: "现代艺术博物馆", tags: ["权威"] },
  { title: "古根海姆博物馆", url: "https://www.guggenheim.org", desc: "古根海姆博物馆", tags: ["权威"] },
  { title: "芝加哥艺术博物馆", url: "https://www.artic.edu", desc: "芝加哥艺术博物馆", tags: ["权威"] },
  { title: "波士顿美术博物馆", url: "https://www.mfa.org", desc: "波士顿美术博物馆", tags: ["权威"] },
  { title: "费城艺术博物馆", url: "https://philamuseum.org", desc: "费城艺术博物馆", tags: ["权威"] },
  { title: "克利夫兰艺术博物馆", url: "https://www.clevelandart.org", desc: "克利夫兰艺术博物馆", tags: ["权威"] },
  { title: "洛杉矶郡立艺术博物馆", url: "https://www.lacma.org", desc: "洛杉矶郡立艺术博物馆", tags: ["权威"] },
  { title: "盖蒂中心", url: "https://www.getty.edu", desc: "盖蒂中心", tags: ["权威"] },
  { title: "史密森学会", url: "https://www.si.edu", desc: "史密森学会", tags: ["权威"] },
  { title: "美国国家美术馆", url: "https://www.nga.gov", desc: "美国国家美术馆", tags: ["权威"] },
  { title: "哈佛艺术博物馆", url: "https://harvardartmuseums.org", desc: "哈佛艺术博物馆", tags: ["权威"] },
  { title: "耶鲁大学美术馆", url: "https://artgallery.yale.edu", desc: "耶鲁大学美术馆", tags: ["权威"] },
  { title: "普林斯顿大学艺术博物馆", url: "https://artmuseum.princeton.edu", desc: "普林斯顿大学艺术博物馆", tags: ["权威"] },
  { title: "大英图书馆", url: "https://www.bl.uk", desc: "大英图书馆", tags: ["权威"] },
  { title: "美国国会图书馆", url: "https://www.loc.gov", desc: "美国国会图书馆", tags: ["权威"] },
  { title: "法国国家图书馆", url: "https://www.bnf.fr", desc: "法国国家图书馆", tags: ["权威"] },
  { title: "德国国家图书馆", url: "https://www.dnb.de", desc: "德国国家图书馆", tags: ["权威"] },
  { title: "荷兰国家图书馆", url: "https://www.kb.nl", desc: "荷兰国家图书馆", tags: ["权威"] },
  { title: "澳大利亚国家图书馆", url: "https://www.nla.gov.au", desc: "澳大利亚国家图书馆", tags: ["权威"] },
  { title: "新西兰国家图书馆", url: "https://natlib.govt.nz", desc: "新西兰国家图书馆", tags: ["权威"] },
  { title: "加拿大图书档案馆", url: "https://www.bac-lac.gc.ca", desc: "加拿大图书档案馆", tags: ["权威"] },
  { title: "美国国家档案馆", url: "https://www.archives.gov", desc: "美国国家档案馆", tags: ["权威"] },
  { title: "英国国家档案馆", url: "https://www.nationalarchives.gov.uk", desc: "英国国家档案馆", tags: ["权威"] },
  { title: "澳大利亚国家档案馆", url: "https://www.naa.gov.au", desc: "澳大利亚国家档案馆", tags: ["权威"] },
  { title: "联合国教科文组织世界遗产中心", url: "https://whc.unesco.org", desc: "联合国教科文组织世界遗产中心", tags: ["权威"] },
  { title: "联合国教科文组织非物质文化遗产", url: "https://ich.unesco.org", desc: "联合国教科文组织非物质文化遗产", tags: ["权威"] },
  { title: "国际博物馆协会", url: "https://icom.museum", desc: "国际博物馆协会", tags: ["权威"] },
  { title: "国际古迹遗址理事会", url: "https://www.icomos.org", desc: "国际古迹遗址理事会", tags: ["权威"] },
  { title: "国际档案理事会", url: "https://www.ica.org", desc: "国际档案理事会", tags: ["权威"] },
  { title: "国际文物保护与修复研究中心", url: "https://www.iccrom.org", desc: "国际文物保护与修复研究中心", tags: ["权威"] },
  { title: "Europeana", url: "https://www.europeana.eu", desc: "Europeana", tags: ["权威"] },
  { title: "美国数字公共图书馆", url: "https://dp.la", desc: "美国数字公共图书馆", tags: ["权威"] },
  { title: "谷歌艺术与文化", url: "https://artsandculture.google.com", desc: "谷歌艺术与文化", tags: ["权威"] },
  { title: "荷兰国立博物馆", url: "https://www.rijksmuseum.nl", desc: "荷兰国立博物馆", tags: ["权威"] },
  { title: "梵高博物馆", url: "https://www.vangoghmuseum.nl", desc: "梵高博物馆", tags: ["权威"] },
  { title: "毛里茨皇家美术馆", url: "https://www.mauritshuis.nl", desc: "毛里茨皇家美术馆", tags: ["权威"] },
  { title: "梵蒂冈博物馆", url: "https://www.museivaticani.va", desc: "梵蒂冈博物馆", tags: ["权威"] },
  { title: "乌菲兹美术馆", url: "https://www.uffizi.it", desc: "乌菲兹美术馆", tags: ["权威"] },
  { title: "普拉多博物馆", url: "https://www.museodelprado.es", desc: "普拉多博物馆", tags: ["权威"] },
  { title: "柏林国家博物馆", url: "https://www.smb.museum", desc: "柏林国家博物馆", tags: ["权威"] },
  { title: "德意志博物馆", url: "https://www.deutsches-museum.de", desc: "德意志博物馆", tags: ["权威"] },
  { title: "维也纳艺术史博物馆", url: "https://www.khm.at", desc: "维也纳艺术史博物馆", tags: ["权威"] },
  { title: "挪威国家博物馆", url: "https://www.nasjonalmuseet.no", desc: "挪威国家博物馆", tags: ["权威"] },
  { title: "艾尔米塔什博物馆", url: "https://www.hermitagemuseum.org", desc: "艾尔米塔什博物馆", tags: ["权威"] },
  { title: "东京国立博物馆", url: "https://www.tnm.jp", desc: "东京国立博物馆", tags: ["权威"] },
  { title: "京都国立博物馆", url: "https://www.kyohaku.go.jp", desc: "京都国立博物馆", tags: ["权威"] },
  { title: "韩国国立中央博物馆", url: "https://www.museum.go.kr", desc: "韩国国立中央博物馆", tags: ["权威"] },
  { title: "泰特美术馆", url: "https://www.tate.org.uk", desc: "泰特美术馆", tags: ["权威"] },
  { title: "英国国家美术馆", url: "https://www.nationalgallery.org.uk", desc: "英国国家美术馆", tags: ["权威"] },
  { title: "维多利亚与阿尔伯特博物馆", url: "https://www.vam.ac.uk", desc: "维多利亚与阿尔伯特博物馆", tags: ["权威"] },
]);
