/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：科技工程（分类 id：u-g）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-g.js
 */

SL_DATA.category("u-g", [
  { title: "IEEE", url: "https://www.ieee.org", desc: "IEEE", tags: ["权威"] },
  { title: "Nature", url: "https://www.nature.com", desc: "Nature", tags: ["权威"] },
  { title: "Science", url: "https://www.science.org", desc: "Science", tags: ["权威"] },
  { title: "ACM", url: "https://www.acm.org", desc: "ACM", tags: ["权威"] },
  { title: "arXiv", url: "https://arxiv.org", desc: "arXiv", tags: ["权威"] },
  { title: "麻省理工学院", url: "https://www.mit.edu", desc: "麻省理工学院", tags: ["权威"] },
  { title: "斯坦福大学", url: "https://www.stanford.edu", desc: "斯坦福大学", tags: ["权威"] },
  { title: "加州理工学院", url: "https://www.caltech.edu", desc: "加州理工学院", tags: ["权威"] },
  { title: "牛津大学", url: "https://www.ox.ac.uk", desc: "牛津大学", tags: ["权威"] },
  { title: "剑桥大学", url: "https://www.cam.ac.uk", desc: "剑桥大学", tags: ["权威"] },
  { title: "清华大学", url: "https://www.tsinghua.edu.cn", desc: "清华大学", tags: ["权威"] },
  { title: "北京大学", url: "https://www.pku.edu.cn", desc: "北京大学", tags: ["权威"] },
  { title: "中国科学院", url: "https://www.cas.cn", desc: "中国科学院", tags: ["权威"] },
  { title: "国家自然科学基金委员会", url: "https://www.nsfc.gov.cn", desc: "国家自然科学基金委员会", tags: ["权威"] },
  { title: "中国工程院", url: "https://www.cae.cn", desc: "中国工程院", tags: ["权威"] },
  { title: "中国科学技术协会", url: "https://www.cast.org.cn", desc: "中国科学技术协会", tags: ["权威"] },
  { title: "NASA", url: "https://www.nasa.gov", desc: "NASA", tags: ["权威"] },
  { title: "欧洲空间局", url: "https://www.esa.int", desc: "欧洲空间局", tags: ["权威"] },
  { title: "中国国家航天局", url: "https://www.cnsa.gov.cn", desc: "中国国家航天局", tags: ["权威"] },
  { title: "中国航天科技集团", url: "https://www.spacechina.com", desc: "中国航天科技集团", tags: ["权威"] },
  { title: "SpaceX", url: "https://www.spacex.com", desc: "SpaceX", tags: ["权威"] },
  { title: "波音", url: "https://www.boeing.com", desc: "波音", tags: ["权威"] },
  { title: "空客", url: "https://www.airbus.com", desc: "空客", tags: ["权威"] },
  { title: "CERN", url: "https://home.cern", desc: "CERN", tags: ["权威"] },
  { title: "费米实验室", url: "https://www.fnal.gov", desc: "费米实验室", tags: ["权威"] },
  { title: "美国国家标准与技术研究院", url: "https://www.nist.gov", desc: "美国国家标准与技术研究院", tags: ["权威"] },
  { title: "ISO", url: "https://www.iso.org", desc: "ISO", tags: ["权威"] },
  { title: "IEC", url: "https://www.iec.ch", desc: "IEC", tags: ["权威"] },
  { title: "ITU", url: "https://www.itu.int", desc: "ITU", tags: ["权威"] },
  { title: "W3C", url: "https://www.w3.org", desc: "W3C", tags: ["权威"] },
  { title: "IETF", url: "https://www.ietf.org", desc: "IETF", tags: ["权威"] },
  { title: "ICANN", url: "https://www.icann.org", desc: "ICANN", tags: ["权威"] },
  { title: "3GPP", url: "https://www.3gpp.org", desc: "3GPP", tags: ["权威"] },
  { title: "ETSI", url: "https://www.etsi.org", desc: "ETSI", tags: ["权威"] },
  { title: "国家标准化管理委员会", url: "https://www.sac.gov.cn", desc: "国家标准化管理委员会", tags: ["权威"] },
  { title: "工业和信息化部", url: "https://www.miit.gov.cn", desc: "工业和信息化部", tags: ["权威"] },
  { title: "科学技术部", url: "https://www.most.gov.cn", desc: "科学技术部", tags: ["权威"] },
  { title: "国家发展和改革委员会", url: "https://www.ndrc.gov.cn", desc: "国家发展和改革委员会", tags: ["权威"] },
  { title: "国家能源局", url: "https://www.nea.gov.cn", desc: "国家能源局", tags: ["权威"] },
  { title: "国际能源署", url: "https://www.iea.org", desc: "国际能源署", tags: ["权威"] },
  { title: "国际原子能机构", url: "https://www.iaea.org", desc: "国际原子能机构", tags: ["权威"] },
  { title: "美国能源部", url: "https://www.energy.gov", desc: "美国能源部", tags: ["权威"] },
  { title: "美国国家可再生能源实验室", url: "https://www.nrel.gov", desc: "美国国家可再生能源实验室", tags: ["权威"] },
  { title: "阿贡国家实验室", url: "https://www.anl.gov", desc: "阿贡国家实验室", tags: ["权威"] },
  { title: "橡树岭国家实验室", url: "https://www.ornl.gov", desc: "橡树岭国家实验室", tags: ["权威"] },
  { title: "劳伦斯伯克利国家实验室", url: "https://www.lbl.gov", desc: "劳伦斯伯克利国家实验室", tags: ["权威"] },
  { title: "马克斯·普朗克学会", url: "https://www.mpg.de", desc: "马克斯·普朗克学会", tags: ["权威"] },
  { title: "弗劳恩霍夫协会", url: "https://www.fraunhofer.de", desc: "弗劳恩霍夫协会", tags: ["权威"] },
  { title: "法国国家科研中心", url: "https://www.cnrs.fr", desc: "法国国家科研中心", tags: ["权威"] },
  { title: "苏黎世联邦理工学院", url: "https://ethz.ch", desc: "苏黎世联邦理工学院", tags: ["权威"] },
  { title: "洛桑联邦理工学院", url: "https://www.epfl.ch", desc: "洛桑联邦理工学院", tags: ["权威"] },
  { title: "韩国科学技术院", url: "https://www.kaist.ac.kr", desc: "韩国科学技术院", tags: ["权威"] },
  { title: "东京大学", url: "https://www.u-tokyo.ac.jp", desc: "东京大学", tags: ["权威"] },
  { title: "新加坡国立大学", url: "https://www.nus.edu.sg", desc: "新加坡国立大学", tags: ["权威"] },
  { title: "香港科技大学", url: "https://hkust.edu.hk", desc: "香港科技大学", tags: ["权威"] },
  { title: "香港中文大学", url: "https://www.cuhk.edu.hk", desc: "香港中文大学", tags: ["权威"] },
  { title: "香港大学", url: "https://www.hku.hk", desc: "香港大学", tags: ["权威"] },
  { title: "浙江大学", url: "https://www.zju.edu.cn", desc: "浙江大学", tags: ["权威"] },
  { title: "上海交通大学", url: "https://www.sjtu.edu.cn", desc: "上海交通大学", tags: ["权威"] },
  { title: "复旦大学", url: "https://www.fudan.edu.cn", desc: "复旦大学", tags: ["权威"] },
  { title: "中国科学技术大学", url: "https://www.ustc.edu.cn", desc: "中国科学技术大学", tags: ["权威"] },
  { title: "哈尔滨工业大学", url: "https://www.hit.edu.cn", desc: "哈尔滨工业大学", tags: ["权威"] },
  { title: "北京航空航天大学", url: "https://www.buaa.edu.cn", desc: "北京航空航天大学", tags: ["权威"] },
  { title: "西安交通大学", url: "https://www.xjtu.edu.cn", desc: "西安交通大学", tags: ["权威"] },
  { title: "华中科技大学", url: "https://www.hust.edu.cn", desc: "华中科技大学", tags: ["权威"] },
  { title: "中国计算机学会", url: "https://www.ccf.org.cn", desc: "中国计算机学会", tags: ["权威"] },
  { title: "中国电子学会", url: "https://www.cie.org.cn", desc: "中国电子学会", tags: ["权威"] },
  { title: "中国物理学会", url: "https://www.cps-net.org.cn", desc: "中国物理学会", tags: ["权威"] },
  { title: "中国化学会", url: "https://www.chemsoc.org.cn", desc: "中国化学会", tags: ["权威"] },
  { title: "中国航空学会", url: "https://www.csaa.org.cn", desc: "中国航空学会", tags: ["权威"] },
  { title: "中国电机工程学会", url: "https://www.csee.org.cn", desc: "中国电机工程学会", tags: ["权威"] },
  { title: "中国人工智能学会", url: "https://www.caai.cn", desc: "中国人工智能学会", tags: ["权威"] },
  { title: "NCBI", url: "https://www.ncbi.nlm.nih.gov", desc: "NCBI", tags: ["权威"] },
  { title: "Europe PMC", url: "https://europepmc.org", desc: "Europe PMC", tags: ["权威"] },
  { title: "谷歌学术", url: "https://scholar.google.com", desc: "谷歌学术", tags: ["权威"] },
  { title: "Semantic Scholar", url: "https://www.semanticscholar.org", desc: "Semantic Scholar", tags: ["权威"] },
  { title: "ResearchGate", url: "https://www.researchgate.net", desc: "ResearchGate", tags: ["权威"] },
  { title: "ORCID", url: "https://orcid.org", desc: "ORCID", tags: ["权威"] },
  { title: "Crossref", url: "https://www.crossref.org", desc: "Crossref", tags: ["权威"] },
  { title: "Zenodo", url: "https://zenodo.org", desc: "Zenodo", tags: ["权威"] },
  { title: "Figshare", url: "https://figshare.com", desc: "Figshare", tags: ["权威"] },
  { title: "CORE", url: "https://core.ac.uk", desc: "CORE", tags: ["权威"] },
  { title: "Scopus", url: "https://www.scopus.com", desc: "Scopus", tags: ["权威"] },
  { title: "Web of Science", url: "https://www.webofscience.com", desc: "Web of Science", tags: ["权威"] },
  { title: "JSTOR", url: "https://www.jstor.org", desc: "JSTOR", tags: ["权威"] },
  { title: "ScienceDirect", url: "https://www.sciencedirect.com", desc: "ScienceDirect", tags: ["权威"] },
  { title: "Springer", url: "https://www.springer.com", desc: "Springer", tags: ["权威"] },
  { title: "Wiley", url: "https://www.wiley.com", desc: "Wiley", tags: ["权威"] },
  { title: "美国化学会", url: "https://www.acs.org", desc: "美国化学会", tags: ["权威"] },
  { title: "美国物理学会", url: "https://www.aps.org", desc: "美国物理学会", tags: ["权威"] },
  { title: "GitHub", url: "https://github.com", desc: "GitHub", tags: ["权威"] },
  { title: "Linux基金会", url: "https://www.linuxfoundation.org", desc: "Linux基金会", tags: ["权威"] },
  { title: "Apache软件基金会", url: "https://www.apache.org", desc: "Apache软件基金会", tags: ["权威"] },
  { title: "Python", url: "https://www.python.org", desc: "Python", tags: ["权威"] },
  { title: "TensorFlow", url: "https://www.tensorflow.org", desc: "TensorFlow", tags: ["权威"] },
  { title: "PyTorch", url: "https://pytorch.org", desc: "PyTorch", tags: ["权威"] },
  { title: "Hugging Face", url: "https://huggingface.co", desc: "Hugging Face", tags: ["权威"] },
  { title: "OpenAI", url: "https://openai.com", desc: "OpenAI", tags: ["权威"] },
  { title: "NVIDIA", url: "https://www.nvidia.com", desc: "NVIDIA", tags: ["权威"] },
  { title: "华为", url: "https://www.huawei.com", desc: "华为", tags: ["权威"] },
]);
