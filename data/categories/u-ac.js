/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：交叉学科（分类 id：u-ac）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-ac.js
 */

SL_DATA.category("u-ac", [
  { title: "Santa Fe Institute", url: "https://www.santafe.edu", desc: "Santa Fe Institute", tags: ["权威"] },
  { title: "New England Complex Systems Institute", url: "https://necsi.edu", desc: "New England Complex Systems Institute", tags: ["权威"] },
  { title: "Complexity Science Hub Vienna", url: "https://csh.ac.at", desc: "Complexity Science Hub Vienna", tags: ["权威"] },
  { title: "Max Planck Institute for Dynamics and Self-Organization", url: "https://www.ds.mpg.de", desc: "Max Planck Institute for Dynamics and Self-Organization", tags: ["权威"] },
  { title: "University of Michigan Center for the Study of Complex Systems", url: "https://lsa.umich.edu/cscs", desc: "University of Michigan Center for the Study of Complex Systems", tags: ["权威"] },
  { title: "Northwestern Institute on Complex Systems", url: "https://www.nico.northwestern.edu", desc: "Northwestern Institute on Complex Systems", tags: ["权威"] },
  { title: "Northeastern Network Science Institute", url: "https://www.networkscienceinstitute.org", desc: "Northeastern Network Science Institute", tags: ["权威"] },
  { title: "Barabasi Lab", url: "https://barabasi.com", desc: "Barabasi Lab", tags: ["权威"] },
  { title: "Complex Systems Society", url: "https://cssociety.org", desc: "Complex Systems Society", tags: ["权威"] },
  { title: "Journal of Complex Networks", url: "https://academic.oup.com/comnet", desc: "Journal of Complex Networks", tags: ["权威"] },
  { title: "Chaos", url: "https://pubs.aip.org/chaos", desc: "Chaos", tags: ["权威"] },
  { title: "Complexity", url: "https://www.hindawi.com/journals/complexity", desc: "Complexity", tags: ["权威"] },
  { title: "Wolfram Research", url: "https://www.wolfram.com", desc: "Wolfram Research", tags: ["权威"] },
  { title: "AnyLogic", url: "https://www.anylogic.com", desc: "AnyLogic", tags: ["权威"] },
  { title: "Gephi", url: "https://gephi.org", desc: "Gephi", tags: ["权威"] },
  { title: "NetworkX", url: "https://networkx.org", desc: "NetworkX", tags: ["权威"] },
  { title: "Cytoscape", url: "https://cytoscape.org", desc: "Cytoscape", tags: ["权威"] },
  { title: "SageMath", url: "https://www.sagemath.org", desc: "SageMath", tags: ["权威"] },
  { title: "R Project", url: "https://www.r-project.org", desc: "R Project", tags: ["权威"] },
  { title: "MATLAB", url: "https://www.mathworks.com", desc: "MATLAB", tags: ["权威"] },
  { title: "Cognitive Science Society", url: "https://cognitivesciencesociety.org", desc: "Cognitive Science Society", tags: ["权威"] },
  { title: "Rutgers Center for Cognitive Science", url: "https://ruccs.rutgers.edu", desc: "Rutgers Center for Cognitive Science", tags: ["权威"] },
  { title: "MIT Brain and Cognitive Sciences", url: "https://bcs.mit.edu", desc: "MIT Brain and Cognitive Sciences", tags: ["权威"] },
  { title: "UC San Diego Cognitive Science", url: "https://cogsci.ucsd.edu", desc: "UC San Diego Cognitive Science", tags: ["权威"] },
  { title: "Johns Hopkins Cognitive Science", url: "https://cogsci.jhu.edu", desc: "Johns Hopkins Cognitive Science", tags: ["权威"] },
  { title: "Emory Center for Mind, Brain, and Culture", url: "https://cmbc.emory.edu", desc: "Emory Center for Mind, Brain, and Culture", tags: ["权威"] },
  { title: "Carnegie Mellon Department of Psychology", url: "https://www.cmu.edu/dietrich/psychology", desc: "Carnegie Mellon Department of Psychology", tags: ["权威"] },
  { title: "Association for Psychological Science", url: "https://www.psychologicalscience.org", desc: "Association for Psychological Science", tags: ["权威"] },
  { title: "American Psychological Association", url: "https://www.apa.org", desc: "American Psychological Association", tags: ["权威"] },
  { title: "Cognitive Neuroscience Society", url: "https://www.cogneurosociety.org", desc: "Cognitive Neuroscience Society", tags: ["权威"] },
  { title: "Organization for Human Brain Mapping", url: "https://www.humanbrainmapping.org", desc: "Organization for Human Brain Mapping", tags: ["权威"] },
  { title: "Trends in Cognitive Sciences", url: "https://www.cell.com/trends/cognitive-sciences", desc: "Trends in Cognitive Sciences", tags: ["权威"] },
  { title: "Yale School of the Environment", url: "https://environment.yale.edu", desc: "Yale School of the Environment", tags: ["权威"] },
  { title: "Stanford Woods Institute for the Environment", url: "https://woods.stanford.edu", desc: "Stanford Woods Institute for the Environment", tags: ["权威"] },
  { title: "Harvard Center for the Environment", url: "https://environment.harvard.edu", desc: "Harvard Center for the Environment", tags: ["权威"] },
  { title: "Columbia Climate School", url: "https://climate.columbia.edu", desc: "Columbia Climate School", tags: ["权威"] },
  { title: "UC Berkeley College of Natural Resources", url: "https://nature.berkeley.edu", desc: "UC Berkeley College of Natural Resources", tags: ["权威"] },
  { title: "UCLA Institute of the Environment and Sustainability", url: "https://www.ioes.ucla.edu", desc: "UCLA Institute of the Environment and Sustainability", tags: ["权威"] },
  { title: "Duke Nicholas School of the Environment", url: "https://nicholas.duke.edu", desc: "Duke Nicholas School of the Environment", tags: ["权威"] },
  { title: "Oxford Environmental Change Institute", url: "https://www.eci.ox.ac.uk", desc: "Oxford Environmental Change Institute", tags: ["权威"] },
  { title: "UN Environment Programme", url: "https://www.unep.org", desc: "UN Environment Programme", tags: ["权威"] },
  { title: "IPCC", url: "https://www.ipcc.ch", desc: "IPCC", tags: ["权威"] },
  { title: "IPBES", url: "https://www.ipbes.net", desc: "IPBES", tags: ["权威"] },
  { title: "IUCN", url: "https://www.iucn.org", desc: "IUCN", tags: ["权威"] },
  { title: "World Wildlife Fund", url: "https://www.worldwildlife.org", desc: "World Wildlife Fund", tags: ["权威"] },
  { title: "Conservation International", url: "https://www.conservation.org", desc: "Conservation International", tags: ["权威"] },
  { title: "The Nature Conservancy", url: "https://www.nature.org", desc: "The Nature Conservancy", tags: ["权威"] },
  { title: "World Resources Institute", url: "https://www.wri.org", desc: "World Resources Institute", tags: ["权威"] },
  { title: "Stockholm Environment Institute", url: "https://www.sei.org", desc: "Stockholm Environment Institute", tags: ["权威"] },
  { title: "Potsdam Institute for Climate Impact Research", url: "https://www.pik-potsdam.de", desc: "Potsdam Institute for Climate Impact Research", tags: ["权威"] },
  { title: "National Center for Atmospheric Research", url: "https://ncar.ucar.edu", desc: "National Center for Atmospheric Research", tags: ["权威"] },
  { title: "NOAA", url: "https://www.noaa.gov", desc: "NOAA", tags: ["权威"] },
  { title: "NASA Earth Observatory", url: "https://earthobservatory.nasa.gov", desc: "NASA Earth Observatory", tags: ["权威"] },
  { title: "Copernicus", url: "https://www.copernicus.eu", desc: "Copernicus", tags: ["权威"] },
  { title: "European Environment Agency", url: "https://www.eea.europa.eu", desc: "European Environment Agency", tags: ["权威"] },
  { title: "US Environmental Protection Agency", url: "https://www.epa.gov", desc: "US Environmental Protection Agency", tags: ["权威"] },
  { title: "US Geological Survey", url: "https://www.usgs.gov", desc: "US Geological Survey", tags: ["权威"] },
  { title: "Alliance of Digital Humanities Organizations", url: "https://adho.org", desc: "Alliance of Digital Humanities Organizations", tags: ["权威"] },
  { title: "Digital Humanities Quarterly", url: "https://www.digitalhumanities.org", desc: "Digital Humanities Quarterly", tags: ["权威"] },
  { title: "HathiTrust Research Center", url: "https://www.hathitrust.org", desc: "HathiTrust Research Center", tags: ["权威"] },
  { title: "Text Encoding Initiative", url: "https://tei-c.org", desc: "Text Encoding Initiative", tags: ["权威"] },
  { title: "DARIAH-EU", url: "https://www.dariah.eu", desc: "DARIAH-EU", tags: ["权威"] },
  { title: "CLARIN", url: "https://www.clarin.eu", desc: "CLARIN", tags: ["权威"] },
  { title: "Europeana", url: "https://www.europeana.eu", desc: "Europeana", tags: ["权威"] },
  { title: "Digital Public Library of America", url: "https://dp.la", desc: "Digital Public Library of America", tags: ["权威"] },
  { title: "Internet Archive", url: "https://archive.org", desc: "Internet Archive", tags: ["权威"] },
  { title: "Library of Congress", url: "https://www.loc.gov", desc: "Library of Congress", tags: ["权威"] },
  { title: "National Endowment for the Humanities", url: "https://www.neh.gov", desc: "National Endowment for the Humanities", tags: ["权威"] },
  { title: "Mellon Foundation", url: "https://www.mellon.org", desc: "Mellon Foundation", tags: ["权威"] },
  { title: "Roy Rosenzweig Center for History and New Media", url: "https://rrchnm.org", desc: "Roy Rosenzweig Center for History and New Media", tags: ["权威"] },
  { title: "Kings College London", url: "https://www.kcl.ac.uk", desc: "Kings College London", tags: ["权威"] },
  { title: "University College London", url: "https://www.ucl.ac.uk", desc: "University College London", tags: ["权威"] },
  { title: "Society for Social Studies of Science", url: "https://www.4sonline.org", desc: "Society for Social Studies of Science", tags: ["权威"] },
  { title: "EASST", url: "https://www.easst.net", desc: "EASST", tags: ["权威"] },
  { title: "Social Studies of Science", url: "https://journals.sagepub.com/home/sss", desc: "Social Studies of Science", tags: ["权威"] },
  { title: "Issues in Science and Technology", url: "https://issues.org", desc: "Issues in Science and Technology", tags: ["权威"] },
  { title: "Research Policy", url: "https://www.sciencedirect.com/journal/research-policy", desc: "Research Policy", tags: ["权威"] },
  { title: "Data & Society", url: "https://datasociety.net", desc: "Data & Society", tags: ["权威"] },
  { title: "AI Now Institute", url: "https://ainowinstitute.org", desc: "AI Now Institute", tags: ["权威"] },
  { title: "Ada Lovelace Institute", url: "https://www.adalovelaceinstitute.org", desc: "Ada Lovelace Institute", tags: ["权威"] },
  { title: "Internet Policy Review", url: "https://policyreview.info", desc: "Internet Policy Review", tags: ["权威"] },
  { title: "Electronic Frontier Foundation", url: "https://www.eff.org", desc: "Electronic Frontier Foundation", tags: ["权威"] },
  { title: "Center for Democracy and Technology", url: "https://cdt.org", desc: "Center for Democracy and Technology", tags: ["权威"] },
  { title: "Mozilla Foundation", url: "https://www.mozilla.org", desc: "Mozilla Foundation", tags: ["权威"] },
  { title: "RAND Corporation", url: "https://www.rand.org", desc: "RAND Corporation", tags: ["权威"] },
  { title: "NCBI", url: "https://www.ncbi.nlm.nih.gov", desc: "NCBI", tags: ["权威"] },
  { title: "Ensembl", url: "https://www.ensembl.org", desc: "Ensembl", tags: ["权威"] },
  { title: "UniProt", url: "https://www.uniprot.org", desc: "UniProt", tags: ["权威"] },
  { title: "RCSB PDB", url: "https://www.rcsb.org", desc: "RCSB PDB", tags: ["权威"] },
  { title: "AlphaFold", url: "https://alphafold.ebi.ac.uk", desc: "AlphaFold", tags: ["权威"] },
  { title: "Broad Institute", url: "https://www.broadinstitute.org", desc: "Broad Institute", tags: ["权威"] },
  { title: "Sanger Institute", url: "https://www.sanger.ac.uk", desc: "Sanger Institute", tags: ["权威"] },
  { title: "Galaxy Project", url: "https://galaxyproject.org", desc: "Galaxy Project", tags: ["权威"] },
  { title: "IC2S2", url: "https://www.ic2s2.org", desc: "IC2S2", tags: ["权威"] },
  { title: "GESIS", url: "https://www.gesis.org", desc: "GESIS", tags: ["权威"] },
  { title: "UK Data Service", url: "https://ukdataservice.ac.uk", desc: "UK Data Service", tags: ["权威"] },
  { title: "OpenAlex", url: "https://openalex.org", desc: "OpenAlex", tags: ["权威"] },
  { title: "Semantic Scholar", url: "https://www.semanticscholar.org", desc: "Semantic Scholar", tags: ["权威"] },
  { title: "Google Scholar", url: "https://scholar.google.com", desc: "Google Scholar", tags: ["权威"] },
  { title: "World Values Survey", url: "https://www.worldvaluessurvey.org", desc: "World Values Survey", tags: ["权威"] },
]);
