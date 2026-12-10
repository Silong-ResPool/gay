/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：功能板块（分类 id：feature）
 * ══════════════════════════════════════════════════════════════
 *  【顺序】页面上的卡片顺序 = 下面数组从上到下的顺序。
 *  【新增】复制任意一段 { ... }, 粘贴后改文字。每段之间用英文逗号隔开。
 *  【符号】引号、逗号、冒号一律用英文输入法的 " , :
 *
 *  【字段说明】
 *    title  条目标题（必填）
 *    url    跳转链接（必填；站内功能直接写相对路径，如 "music/音律.html"）
 *    desc   简介（必填，卡片最多显示两行）
 *    icon   图标名（见 README 里的图标列表）；留空时用标题首字做字母徽标
 *    tags   标签数组（选填），参与站内搜索
 *    type   卡片形态："feature" 功能卡 / "site" 站点卡
 *
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/feature.js
 */

SL_DATA.category("feature", [
{ title: "最近访问", url: "", desc: "本机记录最近打开过的站点，点开就能继续逛", icon: "history", tags: ["最近", "记录", "快捷"], action: "panel:recent" },
{ title: "图像处理", url: "imagepro/图像工坊.html", desc: "PS 级开源编辑器 miniPaint：图层、蒙版、滤镜、调色、文字、动画，全部本地完成", icon: "brush", tags: ["修图", "本地", "图层"] },
{ title: "L2D", url: "live2d/虚拟形象.html", desc: "Live2DViewerEX 官方 Web：页面内直接打开，模型切换与设置齐全，不再安装独立包", icon: "cube", tags: ["Live2D", "模型", "桌面"] },
{ title: "游戏机", url: "games/游戏机.html", desc: "全类型游戏合并为一个 SWF / 模拟器舞台：游戏菜单内切换，不再分标签", icon: "gamepad", tags: ["模拟器", "SWF", "怀旧"] },
{ title: "音律", url: "music/音律.html", desc: "Mineradio 粒子舞台 × Folia 歌词动画 + 多源在线音乐", icon: "music", tags: ["音乐", "歌词", "多源"] },
{ title: "影视乐园", url: "video/影视乐园.html", desc: "TVBox 全接口融合：综合 / 成人 / 动漫 / 自定义，单页最多 100 条懒加载", icon: "film", tags: ["影视", "TVBox", "懒加载"] },
{ title: "我的收藏", url: "favorites/我的收藏.html", desc: "独立收藏界面：收藏的网址统一管理，可直接跳转或删除", icon: "star", tags: ["收藏", "管理", "本机"] },
{ title: "AI 文游", url: "story/互动叙事工坊.html", desc: "上传小说 TXT 或粘贴设定，AI 构建世界，选择推进剧情，存档全在本机", icon: "book", tags: ["AI", "文字冒险", "存档"] },
]);
