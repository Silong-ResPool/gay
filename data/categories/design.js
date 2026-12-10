/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：设计资源（分类 id：design）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/design.js
 */

SL_DATA.category("design", [
  { title: "文图", url: "https://www.wentu.io/", desc: "数据可视化文档制作工具，轻松创建专业级报告和演示", tags: ["数据可视化", "模板丰富", "协作功能", "输出多种格式"] },
  { title: "ProcessOn", url: "https://www.processon.com/", desc: "专业在线思维导图和流程图制作工具，支持多人协作", tags: ["多种图表类型", "实时协作", "模板社区", "云端存储"] },
  { title: "Canva", url: "https://www.canva.cn/", desc: "在线平面设计工具，提供丰富的模板和设计元素", tags: ["海量模板", "拖拽设计", "团队协作", "多平台支持"] },
  { title: "Figma", url: "https://www.figma.com/", desc: "协作式界面设计平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "Behance", url: "https://www.behance.net/", desc: "Adobe旗下的创意展示平台，设计师展示和发现创意工作的首选", tags: ["高质量作品", "行业标杆", "创意灵感", "人才招聘"] },
  { title: "Dribbble", url: "https://dribbble.com/", desc: "全球设计师社区，分享设计作品、获取灵感和招聘设计人才", tags: ["设计师社区", "创意灵感", "作品展示", "招聘平台"] },
  { title: "Pinterest", url: "https://www.pinterest.com/", desc: "视觉灵感发现工具，收集和分享创意灵感", tags: ["灵感收集", "视觉搜索", "分类整理", "社交分享"] },
  { title: "Freepik", url: "https://www.freepik.com/", desc: "高质量免费矢量图、照片和PSD素材资源库", tags: ["免费素材", "高质量", "多种类型", "每日更新"] },
  { title: "iconfont", url: "https://www.iconfont.cn/", desc: "阿里巴巴矢量图标库", tags: ["矢量图标", "免费使用", "在线编辑", "多格式下载"] },
  { title: "Unsplash", url: "https://unsplash.com/", desc: "高质量免费图片库，提供可商用的高清照片", tags: ["高质量图片", "免费商用", "无需署名", "分类详细"] },
  { title: "Storyblocks", url: "https://www.storyblocks.com/", desc: "高质量视频、音频和图片素材订阅平台", tags: ["视频素材", "音频资源", "高质量", "订阅制"] },
  { title: "Flaticon", url: "https://www.flaticon.com/", desc: "世界最大的免费矢量图标数据库，拥有数百万图标资源", tags: ["海量图标", "免费使用", "多种格式", "在线编辑"] },
  { title: "Mixkit", url: "https://mixkit.co/", desc: "提供免费视频素材、音乐和音效的创意平台", tags: ["视频素材", "音乐音效", "免费商用", "高质量"] },
  { title: "千图网", url: "https://www.58pic.com/", desc: "中国领先的设计素材服务平台，提供海量设计模板和素材", tags: ["本土化素材", "设计模板", "会员制", "行业资源"] },
  { title: "Iconfinder", url: "https://www.iconfinder.com/", desc: "全球图标搜索平台", tags: ["图标搜索", "免费/付费", "矢量", "PNG"] },
  { title: "站酷", url: "https://www.zcool.com.cn/", desc: "中国领先的设计师互动平台，提供设计作品展示和交流", tags: ["设计师社区", "作品展示", "设计招聘", "行业资讯"] },
  { title: "Awwwards", url: "https://www.awwwards.com/", desc: "评选优秀网页设计的国际奖项站，可按风格与技术标签浏览案例。", tags: ["网页评奖", "案例精选", "国际"] },
  { title: "CSS Design Awards", url: "https://www.cssdesignawards.com/", desc: "网页设计评奖平台，展示获奖站点并给出设计、可用性评分。", tags: ["网页评奖", "多维评分", "国际"] },
  { title: "SiteInspire", url: "https://www.siteinspire.com/", desc: "网页设计灵感索引站，按行业与风格筛选优质站点截图。", tags: ["网页灵感", "风格筛选", "英文"] },
  { title: "Land-book", url: "https://land-book.com/", desc: "落地页设计案例库，按行业与版式分类，适合做官网参考。", tags: ["落地页案例", "行业分类", "英文"] },
  { title: "Mobbin", url: "https://mobbin.com/", desc: "移动端与网页界面截图库，可按产品与流程查看真实设计稿。", tags: ["界面截图", "真实产品", "英文"] },
  { title: "Refero", url: "https://refero.design/", desc: "产品界面参考库，收录主流应用的页面截图，可按组件类型检索。", tags: ["界面参考", "组件检索", "英文"] },
  { title: "Godly", url: "https://godly.website/", desc: "精选优质网页设计导航站，只收录视觉与交互俱佳的站点。", tags: ["精选导航", "视觉优秀", "英文"] },
  { title: "Sketch", url: "https://www.sketch.com/", desc: "macOS平台矢量UI设计工具，插件生态成熟，适合界面与图标绘制。", tags: ["macOS专用", "插件生态", "矢量设计"] },
  { title: "Adobe", url: "https://www.adobe.com/", desc: "Adobe创意软件官网，含Photoshop、Illustrator与XD等设计工具订阅。", tags: ["创意软件", "全家桶", "订阅"] },
  { title: "Framer", url: "https://www.framer.com/", desc: "面向网站与产品的高保真设计发布工具，可直接生成可交互站点。", tags: ["高保真", "可交互", "快速发布"] },
  { title: "Webflow", url: "https://webflow.com/", desc: "可视化网页设计与建站平台，用设计稿方式搭建响应式网站。", tags: ["可视化建站", "响应式", "免代码"] },
  { title: "Penpot", url: "https://penpot.app/", desc: "开源在线UI设计协作工具，支持组件与原型，可自行部署。", tags: ["开源", "UI协作", "可自部署"] },
  { title: "Axure RP", url: "https://www.axure.com/", desc: "老牌交互原型工具，支持复杂逻辑、动态面板与需求文档导出。", tags: ["交互原型", "动态面板", "付费"] },
  { title: "墨刀", url: "https://modao.cc/", desc: "国产在线原型与协作工具，拖拽上手快，适合移动端与网页原型。", tags: ["在线原型", "上手快", "中文"] },
  { title: "MasterGo", url: "https://mastergo.com/", desc: "国产在线UI设计协作平台，支持团队组件库与实时多人编辑。", tags: ["在线UI", "团队协作", "中文"] },
  { title: "即时设计", url: "https://js.design/", desc: "国产在线设计工具，支持Figma文件导入、团队协作与资源社区。", tags: ["在线设计", "Figma导入", "中文"] },
  { title: "Pixso", url: "https://pixso.cn/", desc: "蓝湖旗下在线设计协作工具，覆盖UI设计、原型与设计规范管理。", tags: ["UI协作", "设计规范", "中文"] },
  { title: "蓝湖", url: "https://lanhuapp.com/", desc: "设计协作与交付平台，可查看标注、切图与设计稿版本对比。", tags: ["设计交付", "标注切图", "中文"] },
  { title: "Mockplus", url: "https://www.mockplus.cn/", desc: "国产快速原型工具，内置组件与模板，适合低保真原型验证。", tags: ["快速原型", "内置组件", "中文"] },
  { title: "Miro", url: "https://miro.com/", desc: "在线白板协作平台，适合头脑风暴、用户旅程与远程工作坊。", tags: ["在线白板", "远程协作", "英文"] },
  { title: "Excalidraw", url: "https://excalidraw.com/", desc: "手绘风格在线白板，画草图与流程图很快，支持协作与导出。", tags: ["手绘风格", "快速草图", "开源"] },
  { title: "draw.io", url: "https://www.diagrams.net/", desc: "免费开源在线绘图工具，支持流程图、架构图与UML，无需登录。", tags: ["免费开源", "图表齐全", "免登录"] },
  { title: "Balsamiq", url: "https://balsamiq.com/", desc: "低保真线框图工具，手绘风格界面原型，适合快速讨论方案。", tags: ["低保真", "线框图", "付费"] },
  { title: "创客贴", url: "https://www.chuangkit.com/", desc: "在线设计平台，提供中文模板与素材，适合快速做海报与电商图。", tags: ["中文模板", "海报设计", "在线"] },
  { title: "稿定设计", url: "https://www.gaoding.com/", desc: "国内在线设计工具，模板覆盖电商、公众号与视频封面场景。", tags: ["电商设计", "模板丰富", "中文"] },
  { title: "秀米", url: "https://xiumi.us/", desc: "微信公众号图文排版工具，提供样式模板与一键同步到公众号。", tags: ["图文排版", "样式模板", "中文"] },
  { title: "135编辑器", url: "https://www.135editor.com/", desc: "公众号图文排版编辑器，素材库丰富，支持团队协作与定时群发。", tags: ["排版编辑", "素材丰富", "中文"] },
  { title: "Fotor", url: "https://www.fotor.com/", desc: "在线图片编辑与设计工具，含抠图、拼图与海报模板功能。", tags: ["在线修图", "海报模板", "免费增值"] },
  { title: "Photopea", url: "https://photopea.com/", desc: "浏览器里的类PS修图工具，支持PSD文件，无需安装即可使用。", tags: ["免安装", "PSD支持", "免费"] },
  { title: "Squoosh", url: "https://squoosh.app/", desc: "Google开源的在线图片压缩工具，可实时对比压缩前后效果。", tags: ["开源", "实时对比", "免安装"] },
  { title: "Bigjpg", url: "https://bigjpg.com/", desc: "AI图片无损放大工具，适合放大插画与照片，中文界面。", tags: ["AI放大", "插画适用", "中文"] },
  { title: "Icons8", url: "https://icons8.com/", desc: "图标与插画素材站，提供多风格图标库以及配套设计软件。", tags: ["图标库", "多风格", "免费增值"] },
  { title: "Noun Project", url: "https://thenounproject.com/", desc: "极简符号图标库，覆盖通用概念图标，支持SVG下载。", tags: ["符号图标", "SVG下载", "免费增值"] },
  { title: "Font Awesome", url: "https://fontawesome.com/", desc: "经典网页图标字体库，提供免费与专业版图标及前端组件。", tags: ["图标字体", "前端组件", "免费增值"] },
  { title: "Iconmonstr", url: "https://iconmonstr.com/", desc: "免费简洁图标集，风格统一，可批量下载并用于商业项目。", tags: ["风格统一", "批量下载", "免费"] },
  { title: "Heroicons", url: "https://heroicons.com/", desc: "Tailwind团队出品的SVG图标库，提供线条与实心两套风格。", tags: ["SVG图标", "两套风格", "开源"] },
  { title: "Tabler Icons", url: "https://tabler.io/", desc: "开源SVG图标库，数量多、风格统一，可自建图标字体。", tags: ["开源", "数量多", "风格统一"] },
  { title: "Lucide", url: "https://lucide.dev/", desc: "开源图标库，提供多种前端框架组件与统一线性风格。", tags: ["开源", "框架组件", "线性风格"] },
  { title: "Remix Icon", url: "https://remixicon.com/", desc: "开源中性风图标库，覆盖常见功能图标，附带字体文件。", tags: ["开源", "中性风格", "字体文件"] },
  { title: "SVGRepo", url: "https://www.svgrepo.com/", desc: "开源SVG素材库，可在线调色并直接下载矢量文件。", tags: ["SVG素材", "在线调色", "免费"] },
  { title: "Vecteezy", url: "https://www.vecteezy.com/", desc: "矢量素材与插画资源站，提供大量免费SVG与背景素材。", tags: ["矢量素材", "插画资源", "免费增值"] },
  { title: "Pexels", url: "https://www.pexels.com/", desc: "免费图片与视频素材站，可商用且无需署名，更新量大。", tags: ["免费商用", "图片视频", "免署名"] },
  { title: "Pixabay", url: "https://pixabay.com/", desc: "免费图片、插画与视频素材库，中文界面，授权宽松。", tags: ["免费素材", "中文界面", "授权宽松"] },
  { title: "Kaboompics", url: "https://kaboompics.com/", desc: "免费生活方式类图片站，提供配色方案与成套场景图。", tags: ["生活方式", "配色参考", "免费"] },
  { title: "Picjumbo", url: "https://picjumbo.com/", desc: "免费商用图片素材站，以商业与生活场景照片为主。", tags: ["免费商用", "生活场景", "更新"] },
  { title: "Shopify Burst", url: "https://burst.shopify.com/", desc: "电商平台提供的免费商用图片库，偏商品与店铺场景。", tags: ["免费商用", "商品场景", "电商"] },
  { title: "Life of Pix", url: "https://www.lifeofpix.com/", desc: "免费高清摄影素材站，风景与城市题材较多，可商用。", tags: ["高清摄影", "风景城市", "免费"] },
  { title: "Google Fonts", url: "https://fonts.google.com/", desc: "谷歌开源字体库，可按语言与字重筛选并直接引用到网页。", tags: ["开源字体", "按语言筛选", "免费"] },
  { title: "Font Squirrel", url: "https://www.fontsquirrel.com/", desc: "免费商用字体下载站，提供字体识别与Web字体生成工具。", tags: ["免费商用", "Web字体", "工具"] },
  { title: "DaFont", url: "https://www.dafont.com/", desc: "大型免费字体下载站，按风格分类，含大量装饰与手写字体。", tags: ["字体量大", "风格分类", "免费"] },
  { title: "1001 Fonts", url: "https://www.1001fonts.com/", desc: "免费字体库，可按风格与语言筛选，提供预览与打包下载。", tags: ["免费字体", "语言筛选", "在线预览"] },
  { title: "Fontspace", url: "https://www.fontspace.com/", desc: "免费字体下载社区，设计师上传作品多，分类与预览清晰。", tags: ["免费字体", "设计师上传", "分类清晰"] },
  { title: "Typewolf", url: "https://www.typewolf.com/", desc: "字体搭配参考站，展示优秀网页字体组合与替代方案推荐。", tags: ["字体搭配", "案例展示", "英文"] },
  { title: "Coolors", url: "https://coolors.co/", desc: "在线配色生成工具，可锁定颜色快速生成方案并导出色值。", tags: ["配色生成", "快速导出", "免费"] },
  { title: "Color Hunt", url: "https://colorhunt.co/", desc: "配色方案分享站，按风格与热门度浏览四色搭配。", tags: ["四色搭配", "热门排行", "免费"] },
  { title: "UI Gradients", url: "https://uigradients.com/", desc: "渐变配色参考站，收录大量CSS渐变方案并可直接复制代码。", tags: ["渐变配色", "一键复制", "免费"] },
  { title: "CSS Gradient", url: "https://cssgradient.io/", desc: "在线CSS渐变生成器，可视化调色并输出兼容代码。", tags: ["渐变生成", "可视化", "免费"] },
  { title: "中国色", url: "https://zhongguose.com/", desc: "中国传统颜色色谱站，提供色名、色值与古典配色参考。", tags: ["传统色", "色名色值", "中文"] },
  { title: "LOL Colors", url: "https://www.lolcolors.com/", desc: "轻量配色灵感站，以圆形色卡展示精选配色方案。", tags: ["轻量", "配色灵感", "免费"] },
  { title: "Color Hex", url: "https://www.color-hex.com/", desc: "颜色信息查询站，可查色值、配色方案与颜色名称。", tags: ["色值查询", "配色方案", "免费"] },
  { title: "Material Design 3", url: "https://m3.material.io/", desc: "谷歌Material Design官方设计规范站，含组件、色彩与动效指南。", tags: ["官方规范", "组件指南", "免费"] },
  { title: "LottieFiles", url: "https://lottiefiles.com/", desc: "Lottie动画资源与预览平台，可下载并嵌入网页与应用。", tags: ["动画资源", "在线预览", "免费增值"] },
  { title: "Animista", url: "https://animista.net/", desc: "在线CSS动画生成器，可视化调参并复制动画代码。", tags: ["CSS动画", "可视化调参", "免费"] },
  { title: "UI中国", url: "https://www.ui.cn/", desc: "国内UI设计专业社区，作品展示、教程与行业活动集中，中文界面。", tags: ["UI专业", "教程活动", "中文"] },
  { title: "花瓣网", url: "https://huaban.com/", desc: "国内图片采集与灵感管理站，可建画板收集素材并关注他人采集。", tags: ["图片采集", "画板管理", "中文"] },
  { title: "优设网", url: "https://www.uisdc.com/", desc: "中文设计学习社区，提供UI教程、设计文章与素材下载，更新较勤。", tags: ["设计教程", "中文社区", "更新勤"] },
  { title: "remove.bg", url: "https://www.remove.bg/", desc: "一键去除图片背景的在线工具，支持人物、商品与批量处理。", tags: ["一键抠图", "批量处理", "免费增值"] },
  { title: "TinyPNG", url: "https://tinypng.com/", desc: "在线图片压缩工具，可批量压缩PNG与JPG并保持画质。", tags: ["图片压缩", "批量处理", "免费"] },
  { title: "IconArchive", url: "https://www.iconarchive.com/", desc: "海量图标库，按分类与风格筛选", tags: ["图标", "海量", "免费"] },
  { title: "Bootstrap Icons", url: "https://icons.getbootstrap.com/", desc: "Bootstrap 官方图标集，SVG 可直接用", tags: ["官方", "SVG", "免费"] },
  { title: "Phosphor Icons", url: "https://phosphoricons.com/", desc: "多字重线性图标库，风格统一", tags: ["图标", "多字重", "免费"] },
  { title: "Feather Icons", url: "https://feathericons.com/", desc: "极简线性图标集，适合现代 UI", tags: ["极简", "线性", "开源"] },
  { title: "SVG Icons", url: "https://www.svgicons.com/", desc: "免费 SVG 图标聚合下载", tags: ["SVG", "聚合", "免费"] },
  { title: "Paletton", url: "https://paletton.com/", desc: "配色方案生成器，实时预览搭配效果", tags: ["配色", "预览", "免费"] },
  { title: "Adobe Color", url: "https://color.adobe.com/", desc: "专业配色轮与主题提取工具", tags: ["配色", "主题", "免费"] },
  { title: "Colors & Fonts", url: "https://www.colorsandfonts.com/", desc: "精选配色与字体组合灵感库", tags: ["灵感", "配色", "字体"] },
  { title: "UI Colors", url: "https://uicolors.app/", desc: "Tailwind 色彩梯度生成器", tags: ["Tailwind", "梯度", "免费"] },
  { title: "Mockup World", url: "https://www.mockupworld.co/", desc: "免费样机模板合集，分类清晰", tags: ["样机", "免费", "高质"] },
  { title: "Mockups Design", url: "https://mockups-design.com/", desc: "免费 PSD 样机下载站", tags: ["样机", "PSD", "免费"] },
  { title: "PSD Covers", url: "https://www.psdcovers.com/", desc: "封面与包装样机模板库", tags: ["样机", "封面", "免费"] }
]);
