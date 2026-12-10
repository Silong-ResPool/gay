/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：哲学思想（分类 id：u-ab）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-ab.js
 */

SL_DATA.category("u-ab", [
  { title: "Stanford Encyclopedia of Philosophy", url: "https://plato.stanford.edu", desc: "Stanford Encyclopedia of Philosophy", tags: ["权威"] },
  { title: "Internet Encyclopedia of Philosophy", url: "https://iep.utm.edu", desc: "Internet Encyclopedia of Philosophy", tags: ["权威"] },
  { title: "PhilPapers", url: "https://philpapers.org", desc: "PhilPapers", tags: ["权威"] },
  { title: "PhilArchive", url: "https://philarchive.org", desc: "PhilArchive", tags: ["权威"] },
  { title: "Philosophy Now", url: "https://philosophynow.org", desc: "Philosophy Now", tags: ["权威"] },
  { title: "The Philosophers Magazine", url: "https://philosophersmag.com", desc: "The Philosophers Magazine", tags: ["权威"] },
  { title: "Aeon", url: "https://aeon.co", desc: "Aeon", tags: ["权威"] },
  { title: "The Point", url: "https://thepointmag.com", desc: "The Point", tags: ["权威"] },
  { title: "London Review of Books", url: "https://www.lrb.co.uk", desc: "London Review of Books", tags: ["权威"] },
  { title: "New York Review of Books", url: "https://www.nybooks.com", desc: "New York Review of Books", tags: ["权威"] },
  { title: "Mind", url: "https://academic.oup.com/mind", desc: "Mind", tags: ["权威"] },
  { title: "Ethics", url: "https://www.journals.uchicago.edu/toc/et/current", desc: "Ethics", tags: ["权威"] },
  { title: "Philosophical Review", url: "https://www.dukeupress.edu/philosophical-review", desc: "Philosophical Review", tags: ["权威"] },
  { title: "Kant-Studien", url: "https://www.degruyter.com/journal/key/kant/html", desc: "Kant-Studien", tags: ["权威"] },
  { title: "Journal of the History of Philosophy", url: "https://www.jhponline.org", desc: "Journal of the History of Philosophy", tags: ["权威"] },
  { title: "Notre Dame Philosophical Reviews", url: "https://ndpr.nd.edu", desc: "Notre Dame Philosophical Reviews", tags: ["权威"] },
  { title: "Philosophers Imprint", url: "https://www.philosophersimprint.org", desc: "Philosophers Imprint", tags: ["权威"] },
  { title: "Ergo", url: "https://www.ergophiljournal.org", desc: "Ergo", tags: ["权威"] },
  { title: "Synthese", url: "https://link.springer.com/journal/11229", desc: "Synthese", tags: ["权威"] },
  { title: "Australasian Journal of Philosophy", url: "https://www.tandfonline.com/journals/cajp20", desc: "Australasian Journal of Philosophy", tags: ["权威"] },
  { title: "Cambridge University Press", url: "https://www.cambridge.org", desc: "Cambridge University Press", tags: ["权威"] },
  { title: "Routledge", url: "https://www.routledge.com", desc: "Routledge", tags: ["权威"] },
  { title: "Bloomsbury", url: "https://www.bloomsbury.com", desc: "Bloomsbury", tags: ["权威"] },
  { title: "Penguin Classics", url: "https://www.penguin.co.uk", desc: "Penguin Classics", tags: ["权威"] },
  { title: "University of California Press", url: "https://www.ucpress.edu", desc: "University of California Press", tags: ["权威"] },
  { title: "Princeton University Press", url: "https://press.princeton.edu", desc: "Princeton University Press", tags: ["权威"] },
  { title: "Stanford University Press", url: "https://www.sup.org", desc: "Stanford University Press", tags: ["权威"] },
  { title: "Edinburgh University Press", url: "https://edinburghuniversitypress.com", desc: "Edinburgh University Press", tags: ["权威"] },
  { title: "University of Toronto Press", url: "https://utorontopress.com", desc: "University of Toronto Press", tags: ["权威"] },
  { title: "Project Gutenberg", url: "https://www.gutenberg.org", desc: "Project Gutenberg", tags: ["权威"] },
  { title: "Perseus Digital Library", url: "https://www.perseus.tufts.edu", desc: "Perseus Digital Library", tags: ["权威"] },
  { title: "Loeb Classical Library", url: "https://www.loebclassics.com", desc: "Loeb Classical Library", tags: ["权威"] },
  { title: "The Latin Library", url: "https://www.thelatinlibrary.com", desc: "The Latin Library", tags: ["权威"] },
  { title: "Open Logic Project", url: "https://openlogicproject.org", desc: "Open Logic Project", tags: ["权威"] },
  { title: "Wikisource", url: "https://wikisource.org", desc: "Wikisource", tags: ["权威"] },
  { title: "Sacred Texts", url: "https://www.sacred-texts.com", desc: "Sacred Texts", tags: ["权威"] },
  { title: "MIT OpenCourseWare", url: "https://ocw.mit.edu", desc: "MIT OpenCourseWare", tags: ["权威"] },
  { title: "Coursera", url: "https://www.coursera.org", desc: "Coursera", tags: ["权威"] },
  { title: "edX", url: "https://www.edx.org", desc: "edX", tags: ["权威"] },
  { title: "Khan Academy", url: "https://www.khanacademy.org", desc: "Khan Academy", tags: ["权威"] },
  { title: "Open Yale Courses", url: "https://oyc.yale.edu", desc: "Open Yale Courses", tags: ["权威"] },
  { title: "Association for Symbolic Logic", url: "https://aslonline.org", desc: "Association for Symbolic Logic", tags: ["权威"] },
  { title: "Munich Center for Mathematical Philosophy", url: "https://www.mcmp.philosophie.uni-muenchen.de", desc: "Munich Center for Mathematical Philosophy", tags: ["权威"] },
  { title: "Tilburg University", url: "https://www.tilburguniversity.edu", desc: "Tilburg University", tags: ["权威"] },
  { title: "Carnegie Mellon University", url: "https://www.cmu.edu", desc: "Carnegie Mellon University", tags: ["权威"] },
  { title: "University of St Andrews", url: "https://www.st-andrews.ac.uk", desc: "University of St Andrews", tags: ["权威"] },
  { title: "University of Edinburgh", url: "https://www.ed.ac.uk", desc: "University of Edinburgh", tags: ["权威"] },
  { title: "Kings College London", url: "https://www.kcl.ac.uk", desc: "Kings College London", tags: ["权威"] },
  { title: "University of Warwick", url: "https://warwick.ac.uk", desc: "University of Warwick", tags: ["权威"] },
  { title: "Markkula Center for Applied Ethics", url: "https://www.scu.edu/ethics", desc: "Markkula Center for Applied Ethics", tags: ["权威"] },
  { title: "Ethics Centre", url: "https://ethics.org.au", desc: "Ethics Centre", tags: ["权威"] },
  { title: "W. Maurice Young Centre for Applied Ethics", url: "https://ethics.ubc.ca", desc: "W. Maurice Young Centre for Applied Ethics", tags: ["权威"] },
  { title: "Edmond J. Safra Center for Ethics", url: "https://ethics.harvard.edu", desc: "Edmond J. Safra Center for Ethics", tags: ["权威"] },
  { title: "Institute for Ethics and Emerging Technologies", url: "https://ieet.org", desc: "Institute for Ethics and Emerging Technologies", tags: ["权威"] },
  { title: "Oxford Uehiro Centre for Practical Ethics", url: "https://www.practicalethics.ox.ac.uk", desc: "Oxford Uehiro Centre for Practical Ethics", tags: ["权威"] },
  { title: "Carnegie Council for Ethics in International Affairs", url: "https://www.carnegiecouncil.org", desc: "Carnegie Council for Ethics in International Affairs", tags: ["权威"] },
  { title: "Ethics & Public Policy Center", url: "https://eppc.org", desc: "Ethics & Public Policy Center", tags: ["权威"] },
  { title: "The Hastings Center", url: "https://www.thehastingscenter.org", desc: "The Hastings Center", tags: ["权威"] },
  { title: "Nuffield Council on Bioethics", url: "https://www.nuffieldbioethics.org", desc: "Nuffield Council on Bioethics", tags: ["权威"] },
  { title: "World Medical Association", url: "https://www.wma.net", desc: "World Medical Association", tags: ["权威"] },
  { title: "Vatican", url: "https://www.vatican.va", desc: "Vatican", tags: ["权威"] },
  { title: "Vatican Library", url: "https://www.vaticanlibrary.va", desc: "Vatican Library", tags: ["权威"] },
  { title: "World Council of Churches", url: "https://www.oikoumene.org", desc: "World Council of Churches", tags: ["权威"] },
  { title: "Dalai Lama", url: "https://www.dalailama.com", desc: "Dalai Lama", tags: ["权威"] },
  { title: "BuddhistDoor", url: "https://www.buddhistdoor.net", desc: "BuddhistDoor", tags: ["权威"] },
  { title: "Islamic Philosophy Online", url: "https://www.muslimphilosophy.com", desc: "Islamic Philosophy Online", tags: ["权威"] },
  { title: "Al-Furqan Islamic Heritage Foundation", url: "https://www.al-furqan.com", desc: "Al-Furqan Islamic Heritage Foundation", tags: ["权威"] },
  { title: "Sefaria", url: "https://www.sefaria.org", desc: "Sefaria", tags: ["权威"] },
  { title: "My Jewish Learning", url: "https://www.myjewishlearning.com", desc: "My Jewish Learning", tags: ["权威"] },
  { title: "Jewish Virtual Library", url: "https://www.jewishvirtuallibrary.org", desc: "Jewish Virtual Library", tags: ["权威"] },
  { title: "Hartford Institute for Religion Research", url: "https://hirr.hartsem.edu", desc: "Hartford Institute for Religion Research", tags: ["权威"] },
  { title: "Pew Research Center", url: "https://www.pewresearch.org", desc: "Pew Research Center", tags: ["权威"] },
  { title: "American Academy of Religion", url: "https://www.aarweb.org", desc: "American Academy of Religion", tags: ["权威"] },
  { title: "Society of Christian Philosophers", url: "https://www.societyofchristianphilosophers.com", desc: "Society of Christian Philosophers", tags: ["权威"] },
  { title: "Pontifical Gregorian University", url: "https://www.unigre.it", desc: "Pontifical Gregorian University", tags: ["权威"] },
  { title: "University of Cambridge", url: "https://www.cam.ac.uk", desc: "University of Cambridge", tags: ["权威"] },
  { title: "Columbia University", url: "https://www.columbia.edu", desc: "Columbia University", tags: ["权威"] },
  { title: "New York University", url: "https://www.nyu.edu", desc: "New York University", tags: ["权威"] },
  { title: "Rutgers University", url: "https://www.rutgers.edu", desc: "Rutgers University", tags: ["权威"] },
  { title: "University of Pittsburgh", url: "https://www.pitt.edu", desc: "University of Pittsburgh", tags: ["权威"] },
  { title: "University of Connecticut", url: "https://uconn.edu", desc: "University of Connecticut", tags: ["权威"] },
  { title: "University of Toronto", url: "https://www.utoronto.ca", desc: "University of Toronto", tags: ["权威"] },
  { title: "McGill University", url: "https://www.mcgill.ca", desc: "McGill University", tags: ["权威"] },
  { title: "Australian National University", url: "https://www.anu.edu.au", desc: "Australian National University", tags: ["权威"] },
  { title: "University of Melbourne", url: "https://www.unimelb.edu.au", desc: "University of Melbourne", tags: ["权威"] },
  { title: "University of Sydney", url: "https://www.sydney.edu.au", desc: "University of Sydney", tags: ["权威"] },
  { title: "LMU Munich", url: "https://www.lmu.de", desc: "LMU Munich", tags: ["权威"] },
  { title: "University of Freiburg", url: "https://www.uni-freiburg.de", desc: "University of Freiburg", tags: ["权威"] },
  { title: "Humboldt University Berlin", url: "https://www.hu-berlin.de", desc: "Humboldt University Berlin", tags: ["权威"] },
  { title: "Heidelberg University", url: "https://www.uni-heidelberg.de", desc: "Heidelberg University", tags: ["权威"] },
  { title: "Goethe University Frankfurt", url: "https://www.goethe-university-frankfurt.de", desc: "Goethe University Frankfurt", tags: ["权威"] },
  { title: "University of Vienna", url: "https://www.univie.ac.at", desc: "University of Vienna", tags: ["权威"] },
  { title: "University of Amsterdam", url: "https://www.uva.nl", desc: "University of Amsterdam", tags: ["权威"] },
  { title: "KU Leuven", url: "https://www.kuleuven.be", desc: "KU Leuven", tags: ["权威"] },
  { title: "Utrecht University", url: "https://www.uu.nl", desc: "Utrecht University", tags: ["权威"] },
  { title: "Leiden University", url: "https://universiteitleiden.nl", desc: "Leiden University", tags: ["权威"] },
  { title: "University of Copenhagen", url: "https://www.ku.dk", desc: "University of Copenhagen", tags: ["权威"] },
  { title: "Lund University", url: "https://www.lunduniversity.lu.se", desc: "Lund University", tags: ["权威"] },
  { title: "Uppsala University", url: "https://www.uu.se", desc: "Uppsala University", tags: ["权威"] },
  { title: "Sorbonne University", url: "https://www.sorbonne-universite.fr", desc: "Sorbonne University", tags: ["权威"] },
]);
