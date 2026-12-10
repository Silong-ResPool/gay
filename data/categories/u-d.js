/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：语言文字（分类 id：u-d）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-d.js
 */

SL_DATA.category("u-d", [
  { title: "Ethnologue", url: "https://www.ethnologue.com", desc: "Ethnologue", tags: ["权威"] },
  { title: "Glottolog", url: "https://glottolog.org", desc: "Glottolog", tags: ["权威"] },
  { title: "世界语言结构地图集", url: "https://wals.info", desc: "世界语言结构地图集", tags: ["权威"] },
  { title: "美国语言学会", url: "https://www.linguisticsociety.org", desc: "美国语言学会", tags: ["权威"] },
  { title: "SIL International", url: "https://www.sil.org", desc: "SIL International", tags: ["权威"] },
  { title: "濒危语言项目", url: "https://www.endangeredlanguages.com", desc: "濒危语言项目", tags: ["权威"] },
  { title: "ELAR", url: "https://www.elararchive.org", desc: "ELAR", tags: ["权威"] },
  { title: "PARADISEC", url: "https://www.paradisec.org.au", desc: "PARADISEC", tags: ["权威"] },
  { title: "AILLA", url: "https://ailla.utexas.org", desc: "AILLA", tags: ["权威"] },
  { title: "CLARIN", url: "https://www.clarin.eu", desc: "CLARIN", tags: ["权威"] },
  { title: "ELRA", url: "https://www.elra.info", desc: "ELRA", tags: ["权威"] },
  { title: "语言数据联盟", url: "https://www.ldc.upenn.edu", desc: "语言数据联盟", tags: ["权威"] },
  { title: "Universal Dependencies", url: "https://universaldependencies.org", desc: "Universal Dependencies", tags: ["权威"] },
  { title: "ACL Anthology", url: "https://aclanthology.org", desc: "ACL Anthology", tags: ["权威"] },
  { title: "国际计算语言学协会", url: "https://www.aclweb.org", desc: "国际计算语言学协会", tags: ["权威"] },
  { title: "NLTK", url: "https://www.nltk.org", desc: "NLTK", tags: ["权威"] },
  { title: "spaCy", url: "https://spacy.io", desc: "spaCy", tags: ["权威"] },
  { title: "Hugging Face", url: "https://huggingface.co", desc: "Hugging Face", tags: ["权威"] },
  { title: "斯坦福NLP", url: "https://nlp.stanford.edu", desc: "斯坦福NLP", tags: ["权威"] },
  { title: "汉典", url: "https://www.zdic.net", desc: "汉典", tags: ["权威"] },
  { title: "汉语大词典", url: "https://www.hanyudacidian.cn", desc: "汉语大词典", tags: ["权威"] },
  { title: "教育部国家语委", url: "https://www.moe.gov.cn", desc: "教育部国家语委", tags: ["权威"] },
  { title: "中国语言文字网", url: "https://www.china-language.edu.cn", desc: "中国语言文字网", tags: ["权威"] },
  { title: "术语在线", url: "https://www.termonline.cn", desc: "术语在线", tags: ["权威"] },
  { title: "中国翻译协会", url: "https://www.tac-online.org.cn", desc: "中国翻译协会", tags: ["权威"] },
  { title: "中国外文局", url: "https://www.cipg.org.cn", desc: "中国外文局", tags: ["权威"] },
  { title: "商务印书馆", url: "https://www.cp.com.cn", desc: "商务印书馆", tags: ["权威"] },
  { title: "中华书局", url: "https://www.zhbc.com.cn", desc: "中华书局", tags: ["权威"] },
  { title: "上海辞书出版社", url: "https://www.cishu.com.cn", desc: "上海辞书出版社", tags: ["权威"] },
  { title: "外语教学与研究出版社", url: "https://www.fltrp.com", desc: "外语教学与研究出版社", tags: ["权威"] },
  { title: "人民教育出版社", url: "https://www.pep.com.cn", desc: "人民教育出版社", tags: ["权威"] },
  { title: "语文出版社", url: "https://www.ywcbs.com", desc: "语文出版社", tags: ["权威"] },
  { title: "中国知网", url: "https://www.cnki.net", desc: "中国知网", tags: ["权威"] },
  { title: "万方数据", url: "https://www.wanfangdata.com.cn", desc: "万方数据", tags: ["权威"] },
  { title: "维普", url: "https://www.cqvip.com", desc: "维普", tags: ["权威"] },
  { title: "国家哲学社会科学文献中心", url: "https://www.ncpssd.org", desc: "国家哲学社会科学文献中心", tags: ["权威"] },
  { title: "中国国家图书馆", url: "https://www.nlc.cn", desc: "中国国家图书馆", tags: ["权威"] },
  { title: "中研院语言学研究所", url: "https://www.ling.sinica.edu.tw", desc: "中研院语言学研究所", tags: ["权威"] },
  { title: "台湾教育部国语辞典", url: "https://dict.revised.moe.edu.tw", desc: "台湾教育部国语辞典", tags: ["权威"] },
  { title: "香港中文大学", url: "https://www.cuhk.edu.hk", desc: "香港中文大学", tags: ["权威"] },
  { title: "香港大学", url: "https://www.hku.hk", desc: "香港大学", tags: ["权威"] },
  { title: "澳门大学", url: "https://www.um.edu.mo", desc: "澳门大学", tags: ["权威"] },
  { title: "北京大学中文系", url: "https://chinese.pku.edu.cn", desc: "北京大学中文系", tags: ["权威"] },
  { title: "北京语言大学", url: "https://www.blcu.edu.cn", desc: "北京语言大学", tags: ["权威"] },
  { title: "清华大学", url: "https://www.tsinghua.edu.cn", desc: "清华大学", tags: ["权威"] },
  { title: "复旦大学", url: "https://www.fudan.edu.cn", desc: "复旦大学", tags: ["权威"] },
  { title: "上海交通大学", url: "https://www.sjtu.edu.cn", desc: "上海交通大学", tags: ["权威"] },
  { title: "浙江大学", url: "https://www.zju.edu.cn", desc: "浙江大学", tags: ["权威"] },
  { title: "南京大学", url: "https://www.nju.edu.cn", desc: "南京大学", tags: ["权威"] },
  { title: "武汉大学", url: "https://www.whu.edu.cn", desc: "武汉大学", tags: ["权威"] },
  { title: "中山大学", url: "https://www.sysu.edu.cn", desc: "中山大学", tags: ["权威"] },
  { title: "四川大学", url: "https://www.scu.edu.cn", desc: "四川大学", tags: ["权威"] },
  { title: "山东大学", url: "https://www.sdu.edu.cn", desc: "山东大学", tags: ["权威"] },
  { title: "厦门大学", url: "https://www.xmu.edu.cn", desc: "厦门大学", tags: ["权威"] },
  { title: "牛津英语词典", url: "https://www.oed.com", desc: "牛津英语词典", tags: ["权威"] },
  { title: "Merriam-Webster", url: "https://www.merriam-webster.com", desc: "Merriam-Webster", tags: ["权威"] },
  { title: "Dictionary.com", url: "https://www.dictionary.com", desc: "Dictionary.com", tags: ["权威"] },
  { title: "剑桥词典", url: "https://dictionary.cambridge.org", desc: "剑桥词典", tags: ["权威"] },
  { title: "柯林斯词典", url: "https://www.collinsdictionary.com", desc: "柯林斯词典", tags: ["权威"] },
  { title: "牛津学习者词典", url: "https://www.oxfordlearnersdictionaries.com", desc: "牛津学习者词典", tags: ["权威"] },
  { title: "朗文词典", url: "https://www.ldoceonline.com", desc: "朗文词典", tags: ["权威"] },
  { title: "Wiktionary", url: "https://www.wiktionary.org", desc: "Wiktionary", tags: ["权威"] },
  { title: "WordNet", url: "https://wordnet.princeton.edu", desc: "WordNet", tags: ["权威"] },
  { title: "Vocabulary.com", url: "https://www.vocabulary.com", desc: "Vocabulary.com", tags: ["权威"] },
  { title: "哈佛语言学系", url: "https://linguistics.harvard.edu", desc: "哈佛语言学系", tags: ["权威"] },
  { title: "MIT语言学系", url: "https://linguistics.mit.edu", desc: "MIT语言学系", tags: ["权威"] },
  { title: "剑桥语言学系", url: "https://www.ling.cam.ac.uk", desc: "剑桥语言学系", tags: ["权威"] },
  { title: "牛津语言学系", url: "https://www.ling-phil.ox.ac.uk", desc: "牛津语言学系", tags: ["权威"] },
  { title: "爱丁堡大学", url: "https://www.ed.ac.uk", desc: "爱丁堡大学", tags: ["权威"] },
  { title: "伦敦大学学院", url: "https://www.ucl.ac.uk", desc: "伦敦大学学院", tags: ["权威"] },
  { title: "SOAS", url: "https://www.soas.ac.uk", desc: "SOAS", tags: ["权威"] },
  { title: "莱顿大学", url: "https://www.universiteitleiden.nl", desc: "莱顿大学", tags: ["权威"] },
  { title: "马普心理语言学研究所", url: "https://www.mpi.nl", desc: "马普心理语言学研究所", tags: ["权威"] },
  { title: "柏林-勃兰登堡科学院", url: "https://www.bbaw.de", desc: "柏林-勃兰登堡科学院", tags: ["权威"] },
  { title: "DWDS", url: "https://www.dwds.de", desc: "DWDS", tags: ["权威"] },
  { title: "德语语言研究所", url: "https://www.ids-mannheim.de", desc: "德语语言研究所", tags: ["权威"] },
  { title: "法兰西学术院", url: "https://www.academie-francaise.fr", desc: "法兰西学术院", tags: ["权威"] },
  { title: "CNRTL", url: "https://www.cnrtl.fr", desc: "CNRTL", tags: ["权威"] },
  { title: "西班牙皇家语言学院", url: "https://www.rae.es", desc: "西班牙皇家语言学院", tags: ["权威"] },
  { title: "秕糠学会", url: "https://accademiadellacrusca.it", desc: "秕糠学会", tags: ["权威"] },
  { title: "塞万提斯学院", url: "https://www.cervantes.es", desc: "塞万提斯学院", tags: ["权威"] },
  { title: "歌德学院", url: "https://www.goethe.de", desc: "歌德学院", tags: ["权威"] },
  { title: "法语联盟", url: "https://www.fondation-alliancefr.org", desc: "法语联盟", tags: ["权威"] },
  { title: "英国文化协会", url: "https://www.britishcouncil.org", desc: "英国文化协会", tags: ["权威"] },
  { title: "中文教育网", url: "https://www.chinese.cn", desc: "中文教育网", tags: ["权威"] },
  { title: "日本国立国语研究所", url: "https://www.ninjal.ac.jp", desc: "日本国立国语研究所", tags: ["权威"] },
  { title: "日本国际交流基金会", url: "https://www.jpf.go.jp", desc: "日本国际交流基金会", tags: ["权威"] },
  { title: "韩国国立国语院", url: "https://www.korean.go.kr", desc: "韩国国立国语院", tags: ["权威"] },
  { title: "韩国学中央研究院", url: "https://www.aks.ac.kr", desc: "韩国学中央研究院", tags: ["权威"] },
  { title: "科隆梵语词典", url: "https://www.sanskrit-lexicon.uni-koeln.de", desc: "科隆梵语词典", tags: ["权威"] },
  { title: "Perseus数字图书馆", url: "https://www.perseus.tufts.edu", desc: "Perseus数字图书馆", tags: ["权威"] },
  { title: "希腊语词库", url: "https://stephanus.tlg.uci.edu", desc: "希腊语词库", tags: ["权威"] },
  { title: "洛布古典丛书", url: "https://www.loebclassics.com", desc: "洛布古典丛书", tags: ["权威"] },
  { title: "Bible Gateway", url: "https://www.biblegateway.com", desc: "Bible Gateway", tags: ["权威"] },
  { title: "Blue Letter Bible", url: "https://www.blueletterbible.org", desc: "Blue Letter Bible", tags: ["权威"] },
  { title: "梵蒂冈", url: "https://www.vatican.va", desc: "梵蒂冈", tags: ["权威"] },
  { title: "皮尤研究中心宗教研究", url: "https://www.pewresearch.org", desc: "皮尤研究中心宗教研究", tags: ["权威"] },
  { title: "中国佛教协会", url: "https://www.chinabuddhism.com.cn", desc: "中国佛教协会", tags: ["权威"] },
  { title: "中国道教协会", url: "https://www.taoist.org.cn", desc: "中国道教协会", tags: ["权威"] },
  { title: "中国伊斯兰教协会", url: "https://www.chinaislam.net.cn", desc: "中国伊斯兰教协会", tags: ["权威"] },
]);
