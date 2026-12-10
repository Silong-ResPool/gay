/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：星幕速览（分类 id：star）
 * ══════════════════════════════════════════════════════════════
 *  旧版首页轮播（lbt/*.jpg）里的六个入口，在这里以卡片形式保留，
 *  每张卡片带封面图（cover），点开详情页能看到大图。
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/star.js
 */

SL_DATA.category("star", [
  { title: "小蓝 AI 视频", url: "https://xiaolan1.com/videos/category/aigc/", desc: "小蓝视频的 AI 生成内容分区，旧版首页轮播第一张", cover: "assets/img/cover-1.webp", icon: "video", tags: ["AI 视频", "轮播", "旧版入口"] },
  { title: "相册一", url: "https://poipiku.com/12082901/", desc: "poipiku 图册入口，旧版首页轮播第二张", cover: "assets/img/cover-2.webp", icon: "album", tags: ["图册", "相册", "轮播"] },
  { title: "AI 绘图站", url: "pages/游戏大厅.html", desc: "站内 AI 绘图页面，旧版首页轮播第四张", cover: "assets/img/cover-3.webp", icon: "palette", tags: ["AI 绘图", "站内", "轮播"] },
  { title: "应用探索", url: "https://acquainte.xyz/zh/explore/apps?ranking=daily_rank&display=simple", desc: "按日榜浏览的应用发现站，旧版首页轮播第五张", cover: "assets/img/cover-4.webp", icon: "spark", tags: ["应用", "日榜", "轮播"] }
]);
