/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：生命演化（分类 id：u-b）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-b.js
 */

SL_DATA.category("u-b", [
  { title: "NCBI", url: "https://www.ncbi.nlm.nih.gov", desc: "NCBI", tags: ["权威"] },
  { title: "Ensembl", url: "https://www.ensembl.org", desc: "Ensembl", tags: ["权威"] },
  { title: "UniProt", url: "https://www.uniprot.org", desc: "UniProt", tags: ["权威"] },
  { title: "PDB", url: "https://www.rcsb.org", desc: "PDB", tags: ["权威"] },
  { title: "EMBL-EBI", url: "https://www.ebi.ac.uk", desc: "EMBL-EBI", tags: ["权威"] },
  { title: "EMBL", url: "https://www.embl.org", desc: "EMBL", tags: ["权威"] },
  { title: "Wellcome Sanger研究所", url: "https://www.sanger.ac.uk", desc: "Wellcome Sanger研究所", tags: ["权威"] },
  { title: "Broad研究所", url: "https://www.broadinstitute.org", desc: "Broad研究所", tags: ["权威"] },
  { title: "美国国家人类基因组研究所", url: "https://www.genome.gov", desc: "美国国家人类基因组研究所", tags: ["权威"] },
  { title: "NIH", url: "https://www.nih.gov", desc: "NIH", tags: ["权威"] },
  { title: "美国国家癌症研究所", url: "https://www.cancer.gov", desc: "美国国家癌症研究所", tags: ["权威"] },
  { title: "CDC", url: "https://www.cdc.gov", desc: "CDC", tags: ["权威"] },
  { title: "世界卫生组织", url: "https://www.who.int", desc: "世界卫生组织", tags: ["权威"] },
  { title: "美国食品药品监督管理局", url: "https://www.fda.gov", desc: "美国食品药品监督管理局", tags: ["权威"] },
  { title: "欧洲药品管理局", url: "https://www.ema.europa.eu", desc: "欧洲药品管理局", tags: ["权威"] },
  { title: "英国国家医疗服务体系", url: "https://www.nhs.uk", desc: "英国国家医疗服务体系", tags: ["权威"] },
  { title: "梅奥诊所", url: "https://www.mayoclinic.org", desc: "梅奥诊所", tags: ["权威"] },
  { title: "克利夫兰诊所", url: "https://my.clevelandclinic.org", desc: "克利夫兰诊所", tags: ["权威"] },
  { title: "约翰霍普金斯医学", url: "https://www.hopkinsmedicine.org", desc: "约翰霍普金斯医学", tags: ["权威"] },
  { title: "哈佛医学院", url: "https://hms.harvard.edu", desc: "哈佛医学院", tags: ["权威"] },
  { title: "Nature", url: "https://www.nature.com", desc: "Nature", tags: ["权威"] },
  { title: "Science", url: "https://www.science.org", desc: "Science", tags: ["权威"] },
  { title: "Cell", url: "https://www.cell.com", desc: "Cell", tags: ["权威"] },
  { title: "柳叶刀", url: "https://www.thelancet.com", desc: "柳叶刀", tags: ["权威"] },
  { title: "新英格兰医学杂志", url: "https://www.nejm.org", desc: "新英格兰医学杂志", tags: ["权威"] },
  { title: "BMJ", url: "https://www.bmj.com", desc: "BMJ", tags: ["权威"] },
  { title: "JAMA", url: "https://jamanetwork.com", desc: "JAMA", tags: ["权威"] },
  { title: "PLOS", url: "https://journals.plos.org", desc: "PLOS", tags: ["权威"] },
  { title: "eLife", url: "https://elifesciences.org", desc: "eLife", tags: ["权威"] },
  { title: "PNAS", url: "https://www.pnas.org", desc: "PNAS", tags: ["权威"] },
  { title: "bioRxiv", url: "https://www.biorxiv.org", desc: "bioRxiv", tags: ["权威"] },
  { title: "medRxiv", url: "https://www.medrxiv.org", desc: "medRxiv", tags: ["权威"] },
  { title: "Cochrane", url: "https://www.cochrane.org", desc: "Cochrane", tags: ["权威"] },
  { title: "ClinicalTrials.gov", url: "https://clinicaltrials.gov", desc: "ClinicalTrials.gov", tags: ["权威"] },
  { title: "ISRCTN", url: "https://www.isrctn.com", desc: "ISRCTN", tags: ["权威"] },
  { title: "GBIF", url: "https://www.gbif.org", desc: "GBIF", tags: ["权威"] },
  { title: "IUCN红色名录", url: "https://www.iucnredlist.org", desc: "IUCN红色名录", tags: ["权威"] },
  { title: "物种名录", url: "https://www.catalogueoflife.org", desc: "物种名录", tags: ["权威"] },
  { title: "生命百科全书", url: "https://eol.org", desc: "生命百科全书", tags: ["权威"] },
  { title: "生命之树", url: "https://tolweb.org", desc: "生命之树", tags: ["权威"] },
  { title: "iNaturalist", url: "https://www.inaturalist.org", desc: "iNaturalist", tags: ["权威"] },
  { title: "eBird", url: "https://ebird.org", desc: "eBird", tags: ["权威"] },
  { title: "BirdLife International", url: "https://www.birdlife.org", desc: "BirdLife International", tags: ["权威"] },
  { title: "奥杜邦学会", url: "https://www.audubon.org", desc: "奥杜邦学会", tags: ["权威"] },
  { title: "Xeno-canto", url: "https://xeno-canto.org", desc: "Xeno-canto", tags: ["权威"] },
  { title: "FishBase", url: "https://www.fishbase.se", desc: "FishBase", tags: ["权威"] },
  { title: "WoRMS", url: "https://www.marinespecies.org", desc: "WoRMS", tags: ["权威"] },
  { title: "AlgaeBase", url: "https://www.algaebase.org", desc: "AlgaeBase", tags: ["权威"] },
  { title: "Index Fungorum", url: "https://www.indexfungorum.org", desc: "Index Fungorum", tags: ["权威"] },
  { title: "MycoBank", url: "https://www.mycobank.org", desc: "MycoBank", tags: ["权威"] },
  { title: "IPNI", url: "https://www.ipni.org", desc: "IPNI", tags: ["权威"] },
  { title: "Tropicos", url: "https://www.tropicos.org", desc: "Tropicos", tags: ["权威"] },
  { title: "英国皇家植物园", url: "https://www.kew.org", desc: "英国皇家植物园", tags: ["权威"] },
  { title: "eFloras", url: "https://www.efloras.org", desc: "eFloras", tags: ["权威"] },
  { title: "国际植物园保护联盟", url: "https://www.bgci.org", desc: "国际植物园保护联盟", tags: ["权威"] },
  { title: "伦敦动物学会", url: "https://www.zsl.org", desc: "伦敦动物学会", tags: ["权威"] },
  { title: "史密森尼国家动物园", url: "https://nationalzoo.si.edu", desc: "史密森尼国家动物园", tags: ["权威"] },
  { title: "圣地亚哥动物园", url: "https://zoo.sandiegozoo.org", desc: "圣地亚哥动物园", tags: ["权威"] },
  { title: "伦敦自然历史博物馆", url: "https://www.nhm.ac.uk", desc: "伦敦自然历史博物馆", tags: ["权威"] },
  { title: "美国自然历史博物馆", url: "https://www.amnh.org", desc: "美国自然历史博物馆", tags: ["权威"] },
  { title: "菲尔德自然历史博物馆", url: "https://www.fieldmuseum.org", desc: "菲尔德自然历史博物馆", tags: ["权威"] },
  { title: "史密森尼国家自然历史博物馆", url: "https://naturalhistory.si.edu", desc: "史密森尼国家自然历史博物馆", tags: ["权威"] },
  { title: "中国科学院动物研究所", url: "https://www.ioz.cas.cn", desc: "中国科学院动物研究所", tags: ["权威"] },
  { title: "中国科学院植物研究所", url: "https://www.ibcas.ac.cn", desc: "中国科学院植物研究所", tags: ["权威"] },
  { title: "中国科学院微生物研究所", url: "https://www.im.cas.cn", desc: "中国科学院微生物研究所", tags: ["权威"] },
  { title: "中国医学科学院", url: "https://www.cams.cn", desc: "中国医学科学院", tags: ["权威"] },
  { title: "中国疾控中心", url: "https://www.chinacdc.cn", desc: "中国疾控中心", tags: ["权威"] },
  { title: "国家卫生健康委员会", url: "https://www.nhc.gov.cn", desc: "国家卫生健康委员会", tags: ["权威"] },
  { title: "中国科学院", url: "https://www.cas.cn", desc: "中国科学院", tags: ["权威"] },
  { title: "国家基因库", url: "https://www.cngb.org", desc: "国家基因库", tags: ["权威"] },
  { title: "华大基因", url: "https://www.genomics.cn", desc: "华大基因", tags: ["权威"] },
  { title: "UCSC基因组浏览器", url: "https://genome.ucsc.edu", desc: "UCSC基因组浏览器", tags: ["权威"] },
  { title: "艾伦脑图谱", url: "https://portal.brain-map.org", desc: "艾伦脑图谱", tags: ["权威"] },
  { title: "人类脑计划", url: "https://www.humanbrainproject.eu", desc: "人类脑计划", tags: ["权威"] },
  { title: "美国神经科学学会", url: "https://www.sfn.org", desc: "美国神经科学学会", tags: ["权威"] },
  { title: "Dana基金会", url: "https://dana.org", desc: "Dana基金会", tags: ["权威"] },
  { title: "马克斯·普朗克学会", url: "https://www.mpg.de", desc: "马克斯·普朗克学会", tags: ["权威"] },
  { title: "卡罗林斯卡医学院", url: "https://ki.se", desc: "卡罗林斯卡医学院", tags: ["权威"] },
  { title: "诺贝尔奖", url: "https://www.nobelprize.org", desc: "诺贝尔奖", tags: ["权威"] },
  { title: "霍华德·休斯医学研究所", url: "https://www.hhmi.org", desc: "霍华德·休斯医学研究所", tags: ["权威"] },
  { title: "惠康基金会", url: "https://wellcome.org", desc: "惠康基金会", tags: ["权威"] },
  { title: "巴斯德研究所", url: "https://www.pasteur.fr", desc: "巴斯德研究所", tags: ["权威"] },
  { title: "弗朗西斯·克里克研究所", url: "https://www.crick.ac.uk", desc: "弗朗西斯·克里克研究所", tags: ["权威"] },
  { title: "斯克里普斯研究所", url: "https://www.scripps.edu", desc: "斯克里普斯研究所", tags: ["权威"] },
  { title: "索尔克研究所", url: "https://www.salk.edu", desc: "索尔克研究所", tags: ["权威"] },
  { title: "冷泉港实验室", url: "https://www.cshl.edu", desc: "冷泉港实验室", tags: ["权威"] },
  { title: "杰克逊实验室", url: "https://www.jax.org", desc: "杰克逊实验室", tags: ["权威"] },
  { title: "MBL", url: "https://www.mbl.edu", desc: "MBL", tags: ["权威"] },
  { title: "伍兹霍尔海洋研究所", url: "https://www.whoi.edu", desc: "伍兹霍尔海洋研究所", tags: ["权威"] },
  { title: "蒙特雷湾水族馆", url: "https://www.montereybayaquarium.org", desc: "蒙特雷湾水族馆", tags: ["权威"] },
  { title: "NOAA渔业", url: "https://www.fisheries.noaa.gov", desc: "NOAA渔业", tags: ["权威"] },
  { title: "美国鱼类及野生动物管理局", url: "https://www.fws.gov", desc: "美国鱼类及野生动物管理局", tags: ["权威"] },
  { title: "美国国家公园管理局", url: "https://www.nps.gov", desc: "美国国家公园管理局", tags: ["权威"] },
  { title: "生物多样性公约", url: "https://www.cbd.int", desc: "生物多样性公约", tags: ["权威"] },
  { title: "CITES", url: "https://cites.org", desc: "CITES", tags: ["权威"] },
  { title: "TRAFFIC", url: "https://www.traffic.org", desc: "TRAFFIC", tags: ["权威"] },
  { title: "保护国际基金会", url: "https://www.conservation.org", desc: "保护国际基金会", tags: ["权威"] },
  { title: "大自然保护协会", url: "https://www.nature.org", desc: "大自然保护协会", tags: ["权威"] },
  { title: "世界自然基金会中国", url: "https://www.wwfchina.org", desc: "世界自然基金会中国", tags: ["权威"] },
  { title: "自然之友", url: "https://www.fon.org.cn", desc: "自然之友", tags: ["权威"] },
]);
