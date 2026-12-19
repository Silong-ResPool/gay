/*!
 * 巳泷资源库 · 主页影视/小说接口聚合搜索 + 页内播放器 / 竖屏短剧 / 预览刷剧 / 小说阅读器
 * 数据来源：影视乐园(video 10.0.0) 苹果CMS采集接口 + novel.html 内置书源 + Open Library
 * 依赖：window.SL（主页内核）、window.SL_MEDIA_DATA、js/hls.min.js（可选，HLS 播放）
 */
(function () {
  "use strict";
  var SL = window.SL, D = window.SL_MEDIA_DATA;
  if (!SL || !D) return;

  var PROXY_MAIN = "https://haku-proxy.pages.dev/proxy?url=";
  var PROXY_YX = "https://yx-proxy.pages.dev/?url=";
  var PROXY_FALLBACK = "https://proxy.cors.dev/";
  var HLS_PROXY = "https://haku-proxy.pages.dev/hls?url=";
  var VERSION = "8.8.8";

  /* ============================ 基础工具 ============================ */
  function H(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "class") e.className = v;
        else if (k === "text") e.textContent = v;
        else if (k === "html") e.innerHTML = v;
        else if (k === "dataset") Object.assign(e.dataset, v);
        else if (k.indexOf("on") === 0 && typeof v === "function") e.addEventListener(k.slice(2), v);
        else if (v === true) e.setAttribute(k, "");
        else e.setAttribute(k, String(v));
      }
    }
    for (var i = 2; i < arguments.length; i++) addKid(e, arguments[i]);
    return e;
  }
  function addKid(e, k) {
    if (k == null || k === false) return;
    if (Array.isArray(k)) { k.forEach(function (x) { addKid(e, x); }); return; }
    e.appendChild(typeof k === "string" || typeof k === "number" ? document.createTextNode(String(k)) : k);
  }
  function clear(e) { while (e && e.firstChild) e.removeChild(e.firstChild); }
  function ico(name, cls) {
    try { if (SL.icon && (!SL.iconNames || SL.iconNames().indexOf(name) >= 0)) return SL.icon(name, cls || ""); } catch (e) {}
    return H("span", { class: "slmv-fbico", "aria-hidden": "true" }, "◆");
  }
  function toast(msg, ms) {
    try { if (SL.toast) { SL.toast(msg, { type: "info", duration: ms || 2400 }); return; } } catch (e) {}
    var t = H("div", { class: "slv-toast" }, msg);
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, ms || 2200);
  }
  function stripTags(s) {
    return String(s == null ? "" : s).replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n").replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/[ \t\u00a0]+/g, " ").replace(/\n\s*\n\s*\n+/g, "\n\n").trim();
  }
  function normText(s) {
    return String(s || "").toLowerCase().replace(/[\s\u3000\-_:：·.,，。!！?？'"“”‘’《》<>()（）\[\]【】~～|\\\/]/g, "");
  }
  function absUrl(u, base) {
    try { return new URL(String(u || "").trim(), base || location.href).href; } catch (e) { return ""; }
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    function p(n) { return n < 10 ? "0" + n : "" + n; }
    return h ? h + ":" + p(m) + ":" + p(s) : p(m) + ":" + p(s);
  }
  function debounce(fn, ms) {
    var t = 0;
    return function () { var a = arguments, self = this; clearTimeout(t); t = setTimeout(function () { fn.apply(self, a); }, ms); };
  }

  /* ============================ 网络 ============================ */
  function fetchText(url, timeout, outerSignal) {
    timeout = timeout || 8000;
    var ctrl = new AbortController();
    var timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, timeout);
    var onAbort = function () { try { ctrl.abort(); } catch (e) {} };
    if (outerSignal) {
      if (outerSignal.aborted) ctrl.abort();
      else outerSignal.addEventListener("abort", onAbort, { once: true });
    }
    return fetch(url, { signal: ctrl.signal, credentials: "omit", cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("http " + res.status);
      return res.text();
    }).catch(function (e) {
      if (outerSignal && outerSignal.aborted) throw new Error("cancel");
      if (ctrl.signal.aborted) throw new Error("timeout");
      throw e;
    }).finally(function () {
      clearTimeout(timer);
      if (outerSignal) outerSignal.removeEventListener("abort", onAbort);
    });
  }
  // 页面级持久缓存：相同接口/关键词/书源页面再次访问时直接读缓存，不再发请求、不消耗额度
  var PXC_KEY = "sl:pxcache:v2", PXC_TTL = 20 * 60 * 1000, PXC_MAX = 70, pxMem = {};
  function loadPxCache() {
    if (pxMem.__loaded) return;
    pxMem.__loaded = true;
    try { var o = JSON.parse(localStorage.getItem(PXC_KEY) || "{}"); if (o && typeof o === "object") Object.keys(o).forEach(function (k) { pxMem[k] = o[k]; }); } catch (e) {}
  }
  function savePxCache() {
    try {
      var keys = Object.keys(pxMem).filter(function (k) { return k !== "__loaded"; });
      keys.sort(function (a, b) { return (pxMem[b].t || 0) - (pxMem[a].t || 0); });
      var out = {}, total = 0;
      for (var i = 0; i < keys.length && i < PXC_MAX; i++) {
        var k = keys[i], v = pxMem[k];
        if (!v || !v.body || v.body.length > 260000) continue;
        total += v.body.length;
        if (total > 2600000) break;
        out[k] = v;
      }
      localStorage.setItem(PXC_KEY, JSON.stringify(out));
    } catch (e) {}
  }
  function pxCacheGet(url) {
    loadPxCache();
    var hit = pxMem[url];
    if (!hit) return null;
    if (Date.now() - (hit.t || 0) > PXC_TTL) { delete pxMem[url]; return null; }
    return hit.body;
  }
  function pxCacheSet(url, body) {
    if (!body || body.length > 260000) return;
    loadPxCache(); pxMem[url] = { t: Date.now(), body: body }; savePxCache();
  }
  function proxyCandidates(url) {
    return [
      PROXY_MAIN + encodeURIComponent(url),
      PROXY_YX + encodeURIComponent(url),
      PROXY_FALLBACK + url,
      url
    ];
  }
  // 经自建跨域代理（Cloudflare Worker）抓取，失败依次回落 yx-proxy / cors.dev / 直连
  function fetchProxied(url, timeout, signal) {
    if (!/^https?:\/\//i.test(String(url || ""))) return Promise.reject(new Error("bad url"));
    var hit = pxCacheGet(url);
    if (hit != null) return Promise.resolve(hit);
    var cands = proxyCandidates(url);
    var per = Math.max(4500, Math.min(9000, Math.round((timeout || 8500) * 0.8)));
    var i = 0;
    function next() {
      if (i >= cands.length) return Promise.reject(new Error("proxy failed"));
      if (signal && signal.aborted) return Promise.reject(new Error("cancel"));
      var u = cands[i++];
      return fetchText(u, per, signal).then(function (txt) {
        if (txt == null || !String(txt).trim()) throw new Error("empty");
        pxCacheSet(url, txt);
        return txt;
      }).catch(function (e) {
        if (e && e.message === "cancel") throw e;
        return next();
      });
    }
    return next();
  }
  // 先直连再走代理（用于开放 CORS 的 JSON API，如 Open Library）
  function fetchSmart(url, timeout, signal) {
    var hit = pxCacheGet(url);
    if (hit != null) return Promise.resolve(hit);
    return fetchText(url, timeout, signal).then(function (txt) { pxCacheSet(url, txt); return txt; }).catch(function (e) {
      if (e && e.message === "cancel") throw e;
      return fetchProxied(url, timeout, signal);
    });
  }
  function isM3u8Url(url) { return /\.m3u8(\?|#|$)/i.test(String(url || "")); }
  function hlsProxiedUrl(url) { return /^https?:\/\//i.test(url) ? HLS_PROXY + encodeURIComponent(url) : url; }
  function mediaUrl(url) { return isM3u8Url(url) ? hlsProxiedUrl(url) : url; }

  /* ============================ 影视：接口数据 ============================ */
  var VIDEO_LIST = (D.videoSources || []).map(function (r, i) { return { i: i, name: r[0], api: r[1], cat: r[2], type: r[3] || "maccms" }; });
  var VIDEO_CATS = ["all"].concat((D.videoCatOrder || []).filter(function (c) { return c !== "未分类" && D.videoCats && D.videoCats[c]; }));
  var CAT_LABEL = { "all": "全部", "其他源（待验证）": "待验证" };
  function catLabel(c) { return CAT_LABEL[c] || c; }
  function isFamilyOn() { return document.documentElement.getAttribute("data-family") === "on"; }
  function videoCatsNow() {
    return VIDEO_CATS.filter(function (c) { return !(isFamilyOn() && c === "成人（18+）"); });
  }
  function sourcesByCat(cat) {
    // 只有苹果CMS采集接口可以直接按关键词查询；JSON列表/XPath规则源仍计入接口总数与展示
    var pool = VIDEO_LIST.filter(function (s) { return s.type === "maccms" && /^https?:\/\//i.test(s.api); });
    if (isFamilyOn()) pool = pool.filter(function (s) { return s.cat !== "成人（18+）"; });
    if (cat === "all") {
      return pool.slice().sort(function (a, b) {
        var ia = (D.videoCatOrder || []).indexOf(a.cat), ib = (D.videoCatOrder || []).indexOf(b.cat);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.i - b.i;
      });
    }
    if (isFamilyOn() && cat === "成人（18+）") return [];
    return pool.filter(function (s) { return s.cat === cat; });
  }
  function quickVideoSources() {
    return sourcesByCat("综合影视").slice(0, 18).concat(sourcesByCat("动漫").slice(0, 3));
  }

  var VIDEO_CACHE = {}; // q|api -> {at, items}
  function videoSourceUrl(api, q) {
    return api + (api.indexOf("?") >= 0 ? "&" : "?") + "ac=videolist&wd=" + encodeURIComponent(q) + "&pg=1";
  }
  function parseEpisodes(item) {
    var groups = String(item.vod_play_url || "").split("$$$");
    var froms = String(item.vod_play_from || "").split("$$$");
    var best = null, bestScore = -1;
    groups.forEach(function (g, gi) {
      var eps = [];
      String(g || "").split("#").forEach(function (pair) {
        pair = String(pair || "").trim();
        if (!pair) return;
        var idx = pair.indexOf("$");
        var nm = idx >= 0 ? pair.slice(0, idx).trim() : "", u = idx >= 0 ? pair.slice(idx + 1).trim() : pair;
        if (!/^https?:\/\//i.test(u)) return;
        eps.push({ name: nm || ("第" + (eps.length + 1) + "集"), url: u });
      });
      if (!eps.length) return;
      var m3u8 = eps.filter(function (e) { return /\.m3u8(\?|#|$)/i.test(e.url); }).length;
      var score = m3u8 * 10 + eps.length;
      if (score > bestScore) { bestScore = score; best = { eps: eps, from: froms[gi] || "" }; }
    });
    return best ? best.eps : [];
  }
  function normalizeVod(raw) {
    if (!raw || typeof raw !== "object") return null;
    var name = String(raw.vod_name || raw.name || raw.title || "").trim();
    if (!name) return null;
    var pic = String(raw.vod_pic || raw.pic || raw.picture || "").trim();
    if (pic && pic.indexOf("//") === 0) pic = "https:" + pic;
    return {
      id: raw.vod_id || raw.id || "",
      title: name,
      pic: /^https?:\/\//i.test(pic) ? pic : "",
      remarks: String(raw.vod_remarks || raw.note || raw.vod_sub || "").trim(),
      typeName: String(raw.type_name || raw.type || raw.vod_class || "").split(",")[0].trim(),
      year: String(raw.vod_year || "").trim(),
      desc: stripTags(raw.vod_content || raw.vod_blurb || raw.des || "").slice(0, 160),
      episodes: parseEpisodes(raw),
    };
  }
  function parseMaccms(text) {
    var t = String(text || "").trim();
    if (!t) throw new Error("空响应");
    if (t.charAt(0) === "{") {
      var data = JSON.parse(t);
      if (data && data.error) throw new Error("代理错误");
      var list = data && data.list;
      if (!Array.isArray(list)) throw new Error("格式不符");
      return list.map(normalizeVod).filter(Boolean);
    }
    if (t.charAt(0) === "<") {
      // 兼容苹果CMS XML 输出
      var doc = new DOMParser().parseFromString(t, "text/xml");
      if (doc.getElementsByTagName("parsererror").length) throw new Error("XML 解析失败");
      var nodes = doc.getElementsByTagName("video"), out = [];
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        function x(tag) {
          var el = n.getElementsByTagName(tag)[0];
          return el ? el.textContent.trim() : "";
        }
        var dls = n.getElementsByTagName("dd"), parts = [];
        for (var j = 0; j < dls.length; j++) parts.push(dls[j].textContent.trim());
        var raw = { vod_name: x("name"), vod_pic: x("pic"), vod_remarks: x("note"), type_name: x("type"), vod_play_url: parts.join("$$$") };
        var nv = normalizeVod(raw);
        if (nv) out.push(nv);
      }
      if (!out.length) throw new Error("XML 无数据");
      return out;
    }
    throw new Error("返回内容不是采集接口");
  }
  function fetchVideoSource(src, q, signal, timeout) {
    var url = videoSourceUrl(src.api, q);
    var ck = q + "|" + src.api, hit = VIDEO_CACHE[ck];
    if (hit && Date.now() - hit.at < 120000) return Promise.resolve(hit.items);
    return fetchProxied(url, timeout || 8500, signal).then(function (text) {
      var items = parseMaccms(text);
      VIDEO_CACHE[ck] = { at: Date.now(), items: items };
      return items;
    });
  }

  /* ============================ 影视：结果桶 ============================ */
  function createVideoBucket(q) { return { q: q, items: [], byKey: {}, sources: {} }; }
  function addVideoItems(bucket, src, items) {
    var added = false;
    (items || []).forEach(function (it) {
      if (!it || !it.title) return;
      var key = normText(it.title);
      if (!key) return;
      var ex = bucket.byKey[key], eps = it.episodes || [];
      if (!ex) {
        ex = {
          key: key, id: String(it.id || ""), title: it.title, pic: it.pic || "", remarks: it.remarks || "", typeName: it.typeName || "",
          year: it.year || "", desc: it.desc || "", source: src.name, api: src.api, episodes: eps, sources: [src.name], variants: [],
        };
        bucket.byKey[key] = ex; bucket.items.push(ex); added = true;
      } else {
        if (ex.sources.indexOf(src.name) < 0) ex.sources.push(src.name);
        if (eps.length > (ex.episodes || []).length) {
          ex.episodes = eps; ex.api = src.api; ex.source = src.name; if (it.id) ex.id = String(it.id);
          if (it.remarks) ex.remarks = it.remarks;
          if (it.typeName) ex.typeName = it.typeName;
        }
        if (!ex.pic && it.pic) ex.pic = it.pic;
        if (!ex.desc && it.desc) ex.desc = it.desc;
        if (!ex.remarks && it.remarks) ex.remarks = it.remarks;
      }
      // 记录同一部剧在不同采集源的线路，预览/播放失败时可自动换源重试
      if (eps.length) {
        ex.variants = ex.variants || [];
        var u0 = (eps[0] && eps[0].url) || "";
        var dup = ex.variants.some(function (v) { return v && v.episodes && v.episodes[0] && v.episodes[0].url === u0; });
        if (!dup) ex.variants.push({ source: src.name, api: src.api, episodes: eps });
      }
    });
    return added;
  }
  function relevance(title, q) {
    var t = normText(title), k = normText(q);
    if (!k) return 0;
    if (t === k) return 100;
    if (t.indexOf(k) === 0) return 80;
    if (t.indexOf(k) >= 0) return 60;
    return 20;
  }
  function sortVideoItems(items, q) {
    return items.slice().sort(function (a, b) {
      var d = relevance(b.title, q) - relevance(a.title, q);
      if (d) return d;
      var e = (b.episodes ? b.episodes.length : 0) - (a.episodes ? a.episodes.length : 0);
      if (e) return e;
      return b.sources.length - a.sources.length;
    });
  }

  /* ============================ 影视：卡片与分区 ============================ */
  function videoCard(it, list) {
    var ph = H("span", { class: "slmv-card__ph" }, (it.title || "?").charAt(0));
    var img = null;
    if (it.pic) {
      img = H("img", { src: it.pic, alt: "", loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
      img.addEventListener("error", function () { img.remove(); }, { once: true });
    }
    var badge = it.remarks ? it.remarks.slice(0, 14) : ((it.episodes && it.episodes.length) ? it.episodes.length + " 集" : "");
    var poster = H("div", { class: "slmv-card__poster" }, ph, img, badge ? H("span", { class: "slmv-card__badge" }, badge) : null, H("span", { class: "slmv-card__play" }, "▶ 播放"));
    var sub = [it.typeName, it.source].filter(Boolean).join(" · ");
    return H("button", {
      type: "button", class: "slmv-card", title: it.title + (sub ? "（" + sub + "）" : ""),
      onclick: function () {
        if (!it.episodes || !it.episodes.length) { toast("这个结果没有可用播放线路，换一个源试试"); return; }
        var idx = list ? list.indexOf(it) : -1;
        openPlayer(it, { list: list || [it], listIndex: idx < 0 ? 0 : idx, autoplay: true });
      },
    }, poster, H("div", { class: "slmv-card__meta" }, H("b", null, it.title), H("small", null, sub || "点击播放")));
  }
  function renderVideoCards(grid, items, list) {
    clear(grid);
    if (!items.length) return;
    var frag = document.createDocumentFragment();
    items.forEach(function (it) { frag.appendChild(videoCard(it, list)); });
    grid.appendChild(frag);
  }

  function makeVideoChips(ctx, active, onPick) {
    var row = H("div", { class: "slmv-cats", role: "group", "aria-label": "影视接口分类" });
    videoCatsNow().forEach(function (c) {
      var n = c === "all" ? D.videoCount : (D.videoCats[c] || 0);
      row.appendChild(H("button", {
        type: "button", class: "chip" + (c === active ? " is-active" : ""), "aria-pressed": c === active ? "true" : "false",
        onclick: function () { if (c !== active) onPick(c); },
      }, catLabel(c), H("small", null, String(n))));
    });
    return row;
  }

  // 创建一个影视搜索视图（用于结果页 / 首页内联）
  function createVideoView(opts) {
    var view = {
      q: opts.q, mode: opts.mode || "full", compact: opts.mode === "quick",
      cat: (isFamilyOn() && opts.cat === "成人（18+）") ? "综合影视" : (opts.cat || "综合影视"), ctrl: null, bucket: createVideoBucket(opts.q),
      done: 0, total: 0, scanning: false, list: [], els: {},
    };
    var sec = H("section", { class: "slmv-sec" + (view.compact ? " slmv-sec--inline" : ""), "data-slmv": "video" });
    var badge = H("span", { class: "slmv-count" }, (view.compact ? "快速 · " : "") + "共 " + D.videoCount + " 个接口 · 可直搜 " + (D.videoSearchable || D.videoCount) + " 个");
    var status = H("p", { class: "slmv-status" }, view.compact ? "正在匹配影视接口…" : "准备检索影视接口…");
    var grid = H("div", { class: "slmv-grid" });
    var previewBtn = H("button", { type: "button", class: "btn btn--sm", disabled: true, title: "像刷短剧一样，上滑预览每部剧第一集" }, ico("phoneplay", "ico--sm"), "预览刷剧");
    previewBtn.addEventListener("click", function () {
      if (view.list && view.list.length) openPreview(view.list, 0);
      else toast("还没有搜到可预览的视频");
    });
    var stopBtn = H("button", { type: "button", class: "btn btn--sm" }, "停止扫描");
    stopBtn.addEventListener("click", function () {
      if (view.ctrl) view.ctrl.abort();
      view.scanning = false; stopBtn.hidden = true;
      paintVideoStatus(view, true);
    });
    view.els = { sec: sec, badge: badge, status: status, grid: grid, previewBtn: previewBtn, stopBtn: stopBtn };

    var actions = H("div", { class: "slmv-actions" }, previewBtn, stopBtn);
    if (view.compact) {
      stopBtn.hidden = true;
      actions.appendChild(H("button", { type: "button", class: "btn btn--sm btn--primary", onclick: function () { SL.searchView.show({ q: view.q, type: "video" }); } }, "查看全部影视 ", ico("chevron-right", "ico--sm")));
    }
    var head = H("div", { class: "slmv-head" }, H("div", { class: "slmv-title" }, ico("film"), H("span", null, "影视乐园 · 接口直搜"), badge), actions);

    var chips = null;
    if (!view.compact) {
      var onVideoChip = function (c) {
        view.cat = c;
        var nw = makeVideoChips(view, c, onVideoChip);
        view.els.chips.replaceWith(nw); view.els.chips = nw;
        if (viewState.video === view) viewState.videoCat = c;
        runVideoView(view);
      };
      chips = makeVideoChips(view, view.cat, onVideoChip);
      view.els.chips = chips;
      sec.appendChild(head); sec.appendChild(chips); sec.appendChild(status); sec.appendChild(grid);
    } else {
      sec.appendChild(head); sec.appendChild(status); sec.appendChild(grid);
    }
    view.node = sec;
    return view;
  }
  function paintVideoStatus(view, stopped) {
    var ok = 0, fail = 0, keys = Object.keys(view.bucket.sources || {});
    keys.forEach(function (k) { var s = view.bucket.sources[k]; if (s && s.status === "ok") ok++; else if (s && s.status === "error") fail++; });
    var total = view.list ? view.list.length : view.bucket.items.length;
    var text = "已扫描 " + view.done + "/" + view.total + " 个接口 · 可用 " + (ok + fail ? ok : 0) + " 个" + (fail ? "（失败 " + fail + "）" : "") + " · 命中 " + view.bucket.items.length + " 部";
    if (stopped) text += " · 已停止";
    else if (view.scanning && view.done < view.total) text += " · 继续扫描中…";
    else if (view.done >= view.total && view.total > 0) text += " · 扫描完成";
    clear(view.els.status);
    view.els.status.appendChild(document.createTextNode(text));
    if (view.compact) view.els.status.appendChild(document.createTextNode("（快速模式：优先匹配 " + view.total + " 个主接口）"));
    view.els.previewBtn.disabled = !view.list.some(function (x) { return x.episodes && x.episodes.length; });
    view.els.stopBtn.hidden = !(view.scanning && view.done < view.total) || view.compact;
  }
  function paintVideoView(view) {
    var sorted = sortVideoItems(view.bucket.items, view.q);
    view.list = sorted;
    var max = view.compact ? 12 : 48;
    renderVideoCards(view.els.grid, sorted.slice(0, max), sorted);
    if (!sorted.length && !view.scanning) {
      clear(view.els.grid);
      view.els.grid.appendChild(H("div", { class: "slmv-empty" }, "没有搜到匹配的影视结果。换个关键词，或切换到「全部」「待验证」分类继续找。"));
    }
    paintVideoStatus(view, false);
  }
  function runVideoView(view) {
    if (viewState.video === view) viewState.videoCat = view.cat;
    if (view.ctrl) { try { view.ctrl.abort(); } catch (e) {} }
    var ctrl = new AbortController();
    view.ctrl = ctrl;
    view.bucket = createVideoBucket(view.q);
    view.list = []; view.done = 0; view.scanning = true;
    clear(view.els.grid);
    view.els.status.textContent = "正在检索影视接口…";
    var srcs = view.mode === "quick" ? quickVideoSources() : sourcesByCat(view.cat);
    view.total = srcs.length;
    var idx = 0, active = 0, finished = false;
    var CONC = view.compact ? 10 : 8;
    var paintFlag = false;
    function schedulePaint() {
      if (paintFlag) return; paintFlag = true;
      requestAnimationFrame(function () { paintFlag = false; if (!ctrl.signal.aborted) paintVideoView(view); });
    }
    function pump() {
      if (finished || ctrl.signal.aborted) return;
      while (active < CONC && idx < srcs.length) {
        (function (src) {
          active++;
          fetchVideoSource(src, view.q, ctrl.signal, view.compact ? 6500 : 8500).then(function (items) {
            if (ctrl.signal.aborted) return;
            if (view.mode !== "quick" && /动漫/.test(view.cat)) {
              items = items.filter(function (it) { return /动漫|动画|国漫|日漫|番剧|卡通|漫画|特摄| Anime/i.test((it.typeName || "") + " " + (it.title || "")); });
            }
            view.done++;
            view.bucket.sources[src.name] = { status: "ok", count: items.length };
            addVideoItems(view.bucket, src, items);
            active--; schedulePaint(); pump();
          }, function (err) {
            if (ctrl.signal.aborted) return;
            view.done++;
            view.bucket.sources[src.name] = { status: "error", count: 0 };
            active--; schedulePaint(); pump();
          });
        })(srcs[idx++]);
      }
      if (view.done >= view.total && active === 0) {
        finished = true; view.scanning = false; paintVideoView(view);
      } else if (view.done > 0) {
        schedulePaint();
      }
      if (view.done < view.total) paintVideoStatus(view, false);
    }
    paintVideoStatus(view, false);
    view.els.stopBtn.hidden = view.compact;
    pump();
  }

  /* ============================ 小说：书源与数据 ============================ */
  var NOVEL_CATS = ["all"].concat(D.novelCats || []);
  var CAT_KEYS = {
    "耽美": ["耽美", "纯爱", "bl", "双男主", "男男", "彩虹", "夜色入怀", "林深", "陆离"],
    "纯爱": ["纯爱", "恋爱", "青春", "甜宠", "暗恋", "情书", "青春"],
    "玄幻": ["玄幻", "仙侠", "修仙", "斗破", "武动", "异界", "山海", "灵气", "神", "魔", "炼"],
    "都市": ["都市", "总裁", "重生", "赘婿", "豪门", "职场", "夜归", "校门口"],
    "悬疑": ["悬疑", "推理", "侦探", "档案", "诡", "凶", "谜", "灵异", "犯罪", "案"],
    "校园": ["校园", "学生", "球场", "同桌", "初恋", "青春", "学校", "足球"],
    "古风": ["古风", "江湖", "宫廷", "穿越", "王爷", "琴", "剑", "山月"],
    "科幻": ["科幻", "星际", "末世", "未来", "ai", "星轨", "机甲", "仿生", "救援舰", "实验室"],
  };
  var LOCAL_BOOKS = (D.localBooks || []).map(function (b, i) {
    return { id: "lb:" + i, name: b.name, sub: b.sub || "", desc: b.desc || "", img: b.img || "", lines: b.lines || "", cat: b.sub || "", local: true, source: "本地精选", sourceType: "local" };
  });
  function readCustomNovelSources() {
    try {
      var arr = JSON.parse(localStorage.getItem("sl_novel_sources_v2") || "[]");
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (s) { return s && (s.type === "custom" || s.json || s.searchApi || (s.api && /^https?:\/\//.test(s.api))); }).map(function (s) {
        return { id: "custom:" + (s.name || s.api || s.json), name: s.name || "自定义书源", type: "custom", json: s.json || "", api: s.api || "", searchApi: s.searchApi || "", base: s.base || "", desc: "用户导入书源" };
      });
    } catch (e) { return []; }
  }
  function allNovelSources() {
    var out = (D.novelSources || []).slice();
    readCustomNovelSources().forEach(function (c) {
      if (!out.some(function (x) { return x.name === c.name; })) out.push(c);
    });
    return out;
  }
  function novelMatchesCat(item, cat) {
    if (cat === "all") return true;
    var txt = String([item.name, item.sub, item.desc, item.cat, (item.cats || []).join(" ")].join(" ")).toLowerCase();
    if (txt.indexOf(cat.toLowerCase()) >= 0) return true;
    var keys = CAT_KEYS[cat] || [];
    return keys.some(function (k) { return txt.indexOf(String(k).toLowerCase()) >= 0; });
  }
  function filterLocalBooks(q, cat) {
    var kq = normText(q);
    return LOCAL_BOOKS.filter(function (b) {
      if (!novelMatchesCat(b, cat)) return false;
      if (!kq) return true;
      return normText(b.name + " " + b.sub + " " + b.desc).indexOf(kq) >= 0;
    });
  }
  function novelSearchUrl(src, q) {
    var base = String(src.base || "").replace(/\/+$/, "");
    if (src.type === "bqg") return base + "/search.php?keyword=" + encodeURIComponent(q);
    if (src.type === "aiyue") return base + "/modules/article/search.php?searchkey=" + encodeURIComponent(q);
    if (src.type === "kujiang") return base + "/s?q=" + encodeURIComponent(q);
    if (src.type === "bl") return base + "/s?q=" + encodeURIComponent(q);
    if (src.type === "legado") return String(src.searchTpl || (base + "/search.php?searchkey=__KEY__")).replace(/__KEY__/g, encodeURIComponent(q)).replace(/__PAGE__/g, "1");
    return base + "/s?q=" + encodeURIComponent(q);
  }
  var NAV_WORDS = /^(首页|登录|注册|书架|我的书架|分类|排行|排行榜|全本|完本|最近更新|最新更新|上一页|下一页|尾页|末页|更多|查看更多|作者专区|手机版|电脑版|返回|搜索|加入书架|投推荐票|开始阅读|章节列表|目录|直达底部|加入书签|推荐本书|作品目录|正文|设置|关灯|开灯)$/;
  function parseNovelHtml(html, baseUrl, srcName) {
    var out = [], seen = {};
    var doc;
    try { doc = new DOMParser().parseFromString(String(html || ""), "text/html"); } catch (e) { doc = null; }
    if (!doc || !doc.body) return out;
    // 移除脚本样式导航干扰
    Array.prototype.forEach.call(doc.querySelectorAll("script,style,nav,header,footer"), function (n) { n.remove(); });
    Array.prototype.forEach.call(doc.querySelectorAll("a"), function (a) {
      var href = a.getAttribute("href") || "";
      var title = String(a.getAttribute("title") || a.textContent || "").replace(/\s+/g, " ").trim();
      if (!href || /^(javascript:|#|mailto:)/i.test(href)) return;
      if (title.length < 2 || title.length > 42) return;
      if (NAV_WORDS.test(title)) return;
      var li = a.closest("li,dd,p,div.bookbox,div.result-item,div.item,div.novel-item,div.book-item,tr");
      var ctx = li ? String(li.textContent || "").replace(/\s+/g, " ").trim() : "";
      var score = 0;
      if (/book|read|novel|txt|info|chapter|article/i.test(href)) score++;
      if (/\/(?:book|read|novel|info|txt)\/?\d+/i.test(href)) score += 2;
      if (/\/\d+(?:[_\-\/]\d+)*\.html?$/i.test(href)) score++;
      if (li && (a.querySelector("img") || /作者[：:]/.test(ctx))) score += 2;
      if (li && li.tagName === "DD") score++;
      if (score < 2) return;
      if (/\/(user|login|register|top|sort|quanben|finish|search|modules|pay|vip)\b/i.test(href)) return;
      var abs = absUrl(href, baseUrl);
      if (!abs || seen[abs]) return;
      seen[abs] = 1;
      var img = a.querySelector("img");
      var cover = img ? (img.getAttribute("data-original") || img.getAttribute("data-src") || img.getAttribute("src") || "") : "";
      var am = ctx.match(/作者[：:]\s*([^\s|/]{1,16})/);
      var desc = ctx.replace(title, "").replace(/作者[：:][^\s|/]{1,16}/, "").trim().slice(0, 100);
      out.push({
        id: abs, name: title, sub: am ? am[1] : srcName, img: cover ? absUrl(cover, baseUrl) : "", desc: desc,
        url: abs, source: srcName, sourceType: "html",
      });
    });
    return out.slice(0, 30);
  }
  function normalizeJsonNovel(it, src) {
    if (!it || typeof it !== "object") return null;
    var name = String(it.name || it.title || it.book_name || it.bookName || "").trim();
    if (!name) return null;
    var img = it.cover || it.img || it.pic || it.thumb || it.cover_url || it.coverUrl || "";
    if (img && img.indexOf("//") === 0) img = "https:" + img;
    return {
      id: String(it.id || it.book_id || it.url || it.link || (src.name + ":" + name)),
      name: name,
      sub: String(it.author || it.author_name || it.writer || it.authorName || src.name),
      img: /^https?:\/\//.test(img) ? img : "",
      desc: String(it.desc || it.intro || it.description || it.summary || "").slice(0, 140),
      cats: Array.isArray(it.tags) ? it.tags : (it.category ? [it.category] : []),
      url: absUrl(it.url || it.link || it.readUrl || it.bookUrl || "", src.base || location.href),
      source: src.name, sourceType: "custom",
    };
  }
  function ljCss(token) {
    var t = String(token || "").trim();
    if (!t) return "";
    var m = /^(class|tag|id)\.(.+)$/.exec(t);
    if (m) return m[1] === "class" ? "." + m[2] : m[1] === "id" ? "#" + m[2] : m[2];
    return t;
  }
  function ljStep(nodes, token) {
    var t = String(token || "").trim();
    if (!t) return nodes;
    var idx = null, mm = /\.(-?\d+)$/.exec(t);
    if (mm && !/^\.\d+$/.test(t)) { idx = parseInt(mm[1], 10); t = t.slice(0, mm.index); }
    else if (/^\.-?\d+$/.test(t)) { idx = parseInt(t.slice(1), 10); t = ""; }
    var css = ljCss(t);
    var out = [];
    if (css) {
      nodes.forEach(function (n) {
        try { if (n && n.querySelectorAll) out.push.apply(out, n.querySelectorAll(css)); } catch (e) {}
      });
    } else out = nodes.slice();
    if (idx != null) { var pick = idx < 0 ? out[out.length + idx] : out[idx]; return pick ? [pick] : []; }
    return out;
  }
  function ljGet(root, rule) {
    var parts = String(rule || "").trim().split("@");
    if (!parts.length) return "";
    var nodes = [root];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim();
      if (!p) continue;
      if (p === "text" || p === "text()" || p === "ownText") {
        return nodes.length ? String((p === "ownText" ? nodes[0].textContent : nodes[0].textContent) || "").replace(/\s+/g, " ").trim() : "";
      }
      if (p === "href" || p === "src" || p === "abs:href" || p === "abs:src" || p === "_src") {
        if (!nodes.length) return "";
        var el = nodes[0], a = p === "_src" ? "data-src" : (p.indexOf("abs:") === 0 ? p.slice(4) : p);
        var v = el.getAttribute ? (el.getAttribute(a) || el.getAttribute("data-" + a) || "") : "";
        return String(v || "").trim();
      }
      nodes = ljStep(nodes, p);
      if (!nodes.length) return "";
    }
    if (!nodes.length) return "";
    var first = nodes[0];
    if (!first) return "";
    if (first.nodeType === 1 && (first.tagName === "A" || first.tagName === "IMG")) return String(first.getAttribute(first.tagName === "IMG" ? "src" : "href") || first.textContent || "").trim();
    return String(first.textContent || "").replace(/\s+/g, " ").trim();
  }
  function parseNovelRuleHtml(html, baseUrl, srcName, src) {
    var doc;
    try { doc = new DOMParser().parseFromString(String(html || ""), "text/html"); } catch (e) { doc = null; }
    if (!doc || !doc.body) return [];
    var boxes = [];
    if (src.bookList) { try { boxes = ljStep([doc], src.bookList); } catch (e) { boxes = []; } }
    if (!boxes.length) return [];
    var out = [], seen = {};
    boxes.slice(0, 24).forEach(function (box) {
      if (!box || box.nodeType !== 1) return;
      var name = ljGet(box, src.nameRule || "tag.a@text");
      if (!name) { var na = box.querySelector("h3, h2, .bookname a, a"); name = na ? String(na.textContent || "").replace(/\s+/g, " ").trim() : ""; }
      if (!name || name.length < 2 || name.length > 60) return;
      var href = ljGet(box, src.urlRule || "tag.a@href");
      if (!href) { var aa = box.querySelector("a[href]"); href = aa ? aa.getAttribute("href") : ""; }
      if (!href || /^(javascript:|#)/i.test(href)) return;
      var abs = absUrl(href, baseUrl || location.href);
      if (!abs || seen[abs]) return; seen[abs] = 1;
      var cover = ljGet(box, src.coverRule || "");
      var ctx = String(box.textContent || "").replace(/\s+/g, " ").trim();
      var am = ctx.match(/作者[：:]\s*([^\s|/]{1,16})/);
      var desc = ctx.replace(name, "").replace(/作者[：:][^\s|/]{1,16}/, "").slice(0, 100).trim();
      out.push({ id: abs, name: name, sub: am ? am[1] : srcName, img: cover ? absUrl(cover, baseUrl) : "", desc: desc, url: abs, source: srcName, sourceType: "html" });
    });
    return out;
  }
  function fetchNovelSource(src, q, signal, timeout) {
    timeout = timeout || 10000;
    if (src.type === "openlibrary") {
      var ou = "https://openlibrary.org/search.json?q=" + encodeURIComponent(q) + "&limit=20&fields=key,title,author_name,cover_i,first_publish_year,subject";
      return fetchSmart(ou, timeout, signal).then(function (txt) {
        var data = JSON.parse(txt);
        return (data.docs || []).map(function (d) {
          return {
            id: d.key || d.title, name: d.title, sub: (d.author_name || []).join(" / ") || "Open Library", img: d.cover_i ? "https://covers.openlibrary.org/b/id/" + d.cover_i + "-M.jpg" : "",
            desc: (d.subject || []).slice(0, 6).join(" · "), cats: d.subject || [], url: "https://openlibrary.org" + d.key, source: src.name, sourceType: "openlibrary",
          };
        });
      });
    }
    if (src.type === "custom") {
      var raw = src.searchApi || src.api || src.json;
      if (!raw) return Promise.resolve([]);
      var u = /\{q\}|\{keyword\}|%s/.test(raw) ? raw.replace(/\{q\}|\{keyword\}|%s/g, encodeURIComponent(q)) : raw + (raw.indexOf("?") >= 0 ? "&" : "?") + "keyword=" + encodeURIComponent(q);
      return fetchSmart(u, timeout, signal).then(function (txt) {
        var data = JSON.parse(txt);
        var items = Array.isArray(data) ? data : (data.list || data.data || data.books || (data.data && data.data.list) || []);
        if (!Array.isArray(items)) items = [];
        return items.map(function (it) { return normalizeJsonNovel(it, src); }).filter(Boolean);
      });
    }
    var url = novelSearchUrl(src, q);
    if (!/^https?:\/\//.test(url)) return Promise.reject(new Error("无效书源地址"));
    return fetchProxied(url, timeout, signal).then(function (html) {
      var items = src.type === "legado" ? parseNovelRuleHtml(html, src.base || url, src.name, src) : [];
      if (!items.length) items = parseNovelHtml(html, src.base || url, src.name);
      if (!items.length) throw new Error("页面没有解析到书籍");
      return items;
    });
  }
  function createNovelBucket() { return { items: [], byKey: {}, sources: {} }; }
  function addNovelItems(bucket, items) {
    (items || []).forEach(function (it) {
      if (!it || !it.name) return;
      var key = normText(it.name);
      if (!key) return;
      var ex = bucket.byKey[key];
      if (!ex) { bucket.byKey[key] = it; bucket.items.push(it); return; }
      if (!ex.img && it.img) ex.img = it.img;
      if ((!ex.desc || ex.desc.length < 12) && it.desc) ex.desc = it.desc;
      if (ex.sourceType !== "local" && it.local) { it.alt = ex; bucket.items[bucket.items.indexOf(ex)] = it; bucket.byKey[key] = it; }
    });
  }
  function novelCard(it) {
    var cover = H("div", { class: "slnv-card__cover" }, H("span", null, (it.name || "书").charAt(0)));
    if (it.img) {
      var img = H("img", { src: it.img, alt: "", loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
      img.addEventListener("error", function () { img.remove(); }, { once: true });
      cover.appendChild(img);
    }
    var sub = it.sub || it.desc || "";
    return H("button", { type: "button", class: "slnv-card", title: it.name + (it.desc ? " · " + it.desc : ""), onclick: function () { openReader(it); } },
      cover,
      H("div", { class: "slnv-card__info" }, H("b", null, it.name), H("small", null, sub.slice(0, 26)), H("span", { class: "slnv-card__tag" }, it.local ? "本地精选" : (it.source || "书源"))));
  }
  function renderNovelCards(grid, items) {
    clear(grid);
    if (!items.length) return;
    var frag = document.createDocumentFragment();
    items.forEach(function (it) { frag.appendChild(novelCard(it)); });
    grid.appendChild(frag);
  }
  function makeNovelChips(active, onPick) {
    var row = H("div", { class: "slmv-cats", role: "group", "aria-label": "小说类型" });
    NOVEL_CATS.forEach(function (c) {
      row.appendChild(H("button", {
        type: "button", class: "chip" + (c === active ? " is-active" : ""), "aria-pressed": c === active ? "true" : "false",
        onclick: function () { if (c !== active) onPick(c); },
      }, c === "all" ? "全部" : c));
    });
    return row;
  }
  function createNovelView(opts) {
    var view = {
      q: opts.q, mode: opts.mode || "full", compact: opts.mode === "quick" || opts.mode === "compact",
      quick: opts.quick === true, cat: opts.cat || "all", ctrl: null, bucket: createNovelBucket(), list: [], total: 0, done: 0, els: {},
    };
    var sec = H("section", { class: "slmv-sec slmv-sec--novel" + (view.compact ? " slmv-sec--inline" : ""), "data-slmv": "novel" });
    var srcCount = allNovelSources().length;
    var badge = H("span", { class: "slmv-count" }, (view.quick ? "快速 · " : "") + srcCount + " 个书源");
    var status = H("p", { class: "slmv-status" }, view.compact ? "正在检索小说书源…" : "准备检索小说书源…");
    var grid = H("div", { class: "slnv-grid" });
    var actions = H("div", { class: "slmv-actions" });
    if (view.compact) {
      actions.appendChild(H("button", { type: "button", class: "btn btn--sm", onclick: function () { SL.searchView.show({ q: view.q, type: "novel" }); } }, "更多小说 ", ico("chevron-right", "ico--sm")));
    }
    var head = H("div", { class: "slmv-head" }, H("div", { class: "slmv-title" }, ico("book"), H("span", null, "小说书源 · 聚合搜索"), badge), actions);
    sec.appendChild(head);
    var onNovelChip = function (c) {
      view.cat = c;
      var nw = makeNovelChips(c, onNovelChip);
      view.els.chips.replaceWith(nw); view.els.chips = nw;
      if (viewState.novel === view) viewState.novelCat = c;
      runNovelView(view);
    };
    var chips = makeNovelChips(view.cat, onNovelChip);
    view.els.chips = chips;
    sec.appendChild(chips);
    sec.appendChild(status); sec.appendChild(grid);
    view.els.sec = sec; view.els.status = status; view.els.grid = grid; view.els.badge = badge;
    view.node = sec;
    return view;
  }
  function paintNovelStatus(view) {
    var parts = [], bucket = view.bucket;
    clear(view.els.status);
    view.els.status.appendChild(document.createTextNode("命中 " + view.list.length + " 本 · "));
    Object.keys(bucket.sources).forEach(function (name, i) {
      var s = bucket.sources[name];
      var sp = H("span", { style: "margin-right:6px;white-space:nowrap" }, (i ? "· " : "") + name + (s.status === "loading" ? "…" : s.status === "ok" ? " " + s.count + " 本" : (s.status === "empty" ? " 0 本" : " 失败")));
      if (s.status === "error" || s.status === "empty") sp.className = "is-err";
      view.els.status.appendChild(sp);
    });
  }
  function paintNovelView(view) {
    var items = view.bucket.items.filter(function (it) { return novelMatchesCat(it, view.cat); });
    view.list = items;
    renderNovelCards(view.els.grid, items.slice(0, view.compact ? 8 : 40));
    if (!items.length && !view.running) {
      clear(view.els.grid);
      view.els.grid.appendChild(H("div", { class: "slmv-empty", style: "grid-column:1/-1;width:100%" },
        "没有找到匹配的小说。", H("br"), "当前书源：" + allNovelSources().map(function (s) { return s.name; }).join(" / "),
        H("br"), "部分在线书源可能暂时无法直连，可在 ", H("a", { href: "novel.html", style: "color:var(--accent-text);text-decoration:underline" }, "小说页"), " 中查看或导入自定义书源。"));
    }
    paintNovelStatus(view);
  }
  function runNovelView(view) {
    if (viewState.novel === view) viewState.novelCat = view.cat;
    if (view.ctrl) { try { view.ctrl.abort(); } catch (e) {} }
    var ctrl = new AbortController();
    view.ctrl = ctrl;
    view.bucket = createNovelBucket();
    view.list = []; view.done = 0; view.running = true;
    clear(view.els.grid);
    var q = view.q;
    var cat = view.cat;
    var query = q || (cat !== "all" ? cat : "");
    var local = filterLocalBooks(q, cat);
    addNovelItems(view.bucket, local);
    view.bucket.sources["本地精选"] = { status: "ok", count: local.length };
    if (!query) {
      view.running = false;
      view.total = 1; view.done = 1;
      paintNovelView(view);
      return;
    }
    var allSrcs = allNovelSources().filter(function (s) { return s && s.type !== "local"; });
    // 快速模式先扫一半书源；完整模式按并发 6 扫描全部 73 个书源，避免一次性 70+ 请求把代理打堵
    var srcs = view.quick && allSrcs.length > 24 ? allSrcs.slice(0, 24) : allSrcs;
    view.total = srcs.length; view.done = 0;
    srcs.forEach(function (s) { view.bucket.sources[s.name] = { status: "loading", count: 0 }; });
    paintNovelView(view);
    if (!srcs.length) { view.running = false; paintNovelView(view); return; }
    var nIdx = 0, nActive = 0, nDone = 0, N_CONC = view.quick ? 8 : 6;
    function nPump() {
      if (ctrl.signal.aborted) return;
      while (nActive < N_CONC && nIdx < srcs.length) {
        (function (src) {
          nActive++;
          fetchNovelSource(src, query, ctrl.signal, view.quick ? 6000 : 9500).then(function (items) {
            if (ctrl.signal.aborted) return;
            var filtered = cat === "all" ? items : items.filter(function (it) { return novelMatchesCat(it, cat); });
            addNovelItems(view.bucket, filtered);
            view.bucket.sources[src.name] = { status: filtered.length ? "ok" : "empty", count: filtered.length };
            nActive--; nDone++; view.done = nDone;
            if (nDone >= srcs.length) view.running = false;
            paintNovelView(view); nPump();
          }, function (err) {
            if (ctrl.signal.aborted) return;
            view.bucket.sources[src.name] = { status: "error", count: 0 };
            nActive--; nDone++; view.done = nDone;
            if (nDone >= srcs.length) view.running = false;
            paintNovelView(view); nPump();
          });
        })(srcs[nIdx++]);
      }
    }
    nPump();
  }

  /* ============================ 播放器（HLS） ============================ */
  function useHls(video, url) {
    var isM3u8 = /\.m3u8(\?|#|$)/i.test(url);
    if (!isM3u8) return null;
    // 优先 HLS.js（桌面 Chrome / 安卓 WebView 的 MSE 更可靠），仅在 Hls 不可用时回退原生 HLS（iOS Safari）
    if (window.Hls && window.Hls.isSupported && window.Hls.isSupported()) {
      return new window.Hls({ maxBufferLength: 26, manifestLoadingTimeOut: 10000, levelLoadingTimeOut: 10000, fragLoadingTimeOut: 15000 });
    }
    return null;
  }

  /* ============================ 播放器（正常/竖屏短剧） ============================ */
  function openPlayer(item, opts) {
    opts = opts || {};
    if (!item || !item.episodes || !item.episodes.length) { toast("这个结果没有可用播放线路"); return; }
    if (window.__slPlayer && window.__slPlayer.close) { try { window.__slPlayer.close(true); } catch (e) {} }
    var list = (opts.list && opts.list.length ? opts.list : [item]);
    var listIndex = typeof opts.listIndex === "number" && opts.listIndex >= 0 ? opts.listIndex : Math.max(0, list.indexOf(item));
    var P = {
      item: item, list: list, listIndex: listIndex, eps: item.episodes.slice(), idx: 0,
      hls: null, vertical: !!opts.vertical, speedIdx: 0, speeds: [1, 1.25, 1.5, 2], closed: false,
      variants: (item.variants || []).slice(), preferredVariant: -1, activeVariant: -1,
      overlay: null, video: null, endedEl: null, hintEl: null, spinner: null, big: null,
    };
    var autoPlay = opts.autoplay !== false;
    try { pvHistory(item); } catch (e) {}

    var titleEl = H("b", null, item.title);
    var subEl = H("small", null, [item.typeName, item.year, item.source].filter(Boolean).join(" · "));
    var backBtn = H("button", { type: "button", class: "slp__back", "aria-label": "返回", onclick: function () { P.close(); } }, ico("arrow-left"));
    var vBtn = H("button", { type: "button", class: "slp__mbtn", title: "强制竖屏 · 短剧上下滑", onclick: function () { toggleVertical(); } }, ico("phoneplay", "ico--sm"), H("span", null, "竖屏"));
    var pvBtn = H("button", { type: "button", class: "slp__mbtn", title: "预览刷剧", onclick: function () { openPreview(P.list, P.listIndex); } }, ico("clapper", "ico--sm"), H("span", null, "预览"));
    var fsBtn = H("button", { type: "button", class: "slp__mbtn", title: "全屏", onclick: function () { toggleFull(); } }, ico("maximize", "ico--sm"), H("span", null, "全屏"));
    var top = H("div", { class: "slp__top" }, backBtn, H("div", { class: "slp__title" }, titleEl, subEl), H("div", { class: "slp__modes" }, vBtn, pvBtn, fsBtn));

    var video = H("video", { class: "slp__video", playsinline: "", "webkit-playsinline": "", preload: "metadata" });
    var spinner = H("div", { class: "slp__spinner", "aria-hidden": "true" });
    var big = H("button", { type: "button", class: "slp__big", "aria-label": "播放/暂停" }, "▶");
    var hint = H("div", { class: "slp__hint", "aria-live": "polite" });
    var epnum = H("span", { class: "slp__epnum" });
    var endedBox = H("div", { class: "slp__ended" });
    var stage = H("div", { class: "slp__stage" }, video, spinner, H("div", { class: "slp__mask" }, big), epnum, hint, endedBox);

    var epsBar = H("div", { class: "slp__eps", role: "tablist", "aria-label": "选集" });
    var seek = H("input", { class: "slp__seek", type: "range", min: "0", max: "1000", step: "1", value: "0", "aria-label": "进度条" });
    var timeEl = H("span", { class: "slp__time" }, "00:00 / 00:00");
    var playBtn = H("button", { type: "button", class: "slp__btn slp__btn--main", "aria-label": "播放/暂停" }, "❚❚");
    var prevEpBtn = H("button", { type: "button", class: "slp__btn", title: "上一集" }, "⏮ 上一集");
    var nextEpBtn = H("button", { type: "button", class: "slp__btn", title: "下一集" }, "下一集 ⏭");
    var back10 = H("button", { type: "button", class: "slp__btn", title: "快退 10 秒" }, "« 10s");
    var fwd10 = H("button", { type: "button", class: "slp__btn", title: "快进 10 秒" }, "10s »");
    var speedBtn = H("button", { type: "button", class: "slp__btn", title: "倍速" }, "1.0x");
    var muteBtn = H("button", { type: "button", class: "slp__btn", title: "静音 / 恢复声音", "aria-label": "静音或恢复声音" }, "🔊");
    var ctrlbar = H("div", { class: "slp__ctrl" },
      H("div", { class: "slp__seekrow" }, seek, timeEl),
      H("div", { class: "slp__btns" }, prevEpBtn, back10, playBtn, fwd10, nextEpBtn, speedBtn, muteBtn));

    var overlay = H("div", { class: "slp", role: "dialog", "aria-modal": "true", "aria-label": "播放器：" + item.title }, top, stage, epsBar, ctrlbar);
    P.overlay = overlay; P.video = video; P.endedEl = endedBox; P.hintEl = hint; P.spinner = spinner; P.big = big;
    document.body.appendChild(overlay);
    document.body.classList.add("sl-no-scroll");
    requestAnimationFrame(function () { overlay.classList.add("is-on"); });

    var hintTimer = 0;
    function setHint(text, sticky) {
      clearTimeout(hintTimer);
      hint.textContent = text || "";
      hint.classList.toggle("is-on", !!text);
      if (text && !sticky) hintTimer = setTimeout(function () { hint.classList.remove("is-on"); }, 2200);
    }
    function spin(on) { spinner.classList.toggle("is-on", !!on); }
    function paintPlay() {
      var playing = !video.paused && !video.ended;
      playBtn.textContent = playing ? "❚❚" : "▶";
      big.textContent = playing ? "❚❚" : "▶";
      big.classList.toggle("is-hidden", playing);
    }
    function paintTime() {
      var d = isFinite(video.duration) ? video.duration : 0;
      var c = video.currentTime || 0;
      timeEl.textContent = fmtTime(c) + " / " + fmtTime(d);
      seek.value = d ? String(Math.min(1000, Math.round(c / d * 1000))) : "0";
    }
    function paintEps() {
      clear(epsBar);
      P.eps.forEach(function (ep, i) {
        var b = H("button", { type: "button", class: "slp__ep" + (i === P.idx ? " is-on" : ""), role: "tab", "aria-selected": i === P.idx ? "true" : "false", onclick: function () { playEpisode(i, true); } }, ep.name || ("第" + (i + 1) + "集"));
        if (i === P.idx) requestAnimationFrame(function () { try { b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); } catch (e) {} });
        epsBar.appendChild(b);
      });
      epnum.textContent = "第 " + (P.idx + 1) + " / " + P.eps.length + " 集";
      epSubUpdate();
    }
    function epSubUpdate() {
      var ep = P.eps[P.idx];
      subEl.textContent = [P.item.title, ep ? ep.name : "", P.item.source].filter(Boolean).join(" · ");
      prevEpBtn.disabled = P.idx <= 0 && P.listIndex <= 0;
      nextEpBtn.disabled = P.idx >= P.eps.length - 1 && P.listIndex >= P.list.length - 1;
    }
    function destroyHls() {
      if (P.hls) { try { P.hls.destroy(); } catch (e) {} P.hls = null; }
    }
    function startPlay() {
      var pr = video.play();
      if (pr && pr.catch) pr.catch(function () {
        if (P.closed) return;
        video.muted = true;
        video.play().catch(function () {});
        setHint("已静音自动播放，可在右侧/控制栏恢复声音", false);
      });
    }
    function episodeRouteCandidates(epIdx) {
      var out = [], seen = {}, primary = P.eps[epIdx] || {}, epName = primary.name || "";
      function add(url, vi, source) {
        url = String(url || "").trim();
        if (!/^https?:\/\//i.test(url) || seen[url]) return;
        seen[url] = 1; out.push({ url: url, vi: vi, source: source || "" });
      }
      add(primary.url, -1, P.item.source || "");
      var order = [];
      P.variants.forEach(function (v, vi) {
        if (!v || !v.episodes || !v.episodes.length) return;
        order.push(vi);
      });
      if (P.preferredVariant >= 0) order.sort(function (a, b) { return (b === P.preferredVariant) - (a === P.preferredVariant); });
      order.forEach(function (vi) {
        var v = P.variants[vi], eps = v.episodes || [], hit = null;
        if (eps[epIdx]) hit = eps[epIdx];
        if (!hit && epName) hit = eps.filter(function (e) { return e && e.name === epName; })[0] || null;
        if (!hit) hit = eps[0] || null;
        if (hit && hit.url) add(hit.url, vi, v.source || "");
      });
      return out;
    }
    function attachEpisodeAt(epIdx, autoplay) {
      var tok = P.attTok = (P.attTok || 0) + 1;
      destroyHls();
      endedBox.classList.remove("is-on");
      try { video.pause(); } catch (e) {}
      video.removeAttribute("src");
      try { video.load(); } catch (e) {}
      spin(true); setHint("正在加载线路…", true);
      var cands = episodeRouteCandidates(epIdx), ci = 0, pending = null;
      function tryCand() {
        if (P.closed || P.attTok !== tok) return;
        var cand = null, attemptUrl = "", usedProxy = false;
        while (true) {
          if (!pending) {
            if (ci >= cands.length) break;
            pending = { cand: cands[ci++], stage: 0 };
          }
          if (pending.stage === 0) {
            pending.stage = 1; cand = pending.cand; attemptUrl = cand.url; usedProxy = false; break;
          } else if (pending.stage === 1) {
            pending.stage = 2;
            if (isM3u8Url(pending.cand.url)) { cand = pending.cand; attemptUrl = hlsProxiedUrl(pending.cand.url); usedProxy = true; break; }
            pending = null;
          } else { pending = null; }
        }
        if (!cand) {
          spin(false);
          setHint("该线路播放失败（源可能失效或限制跨域），可换一部或换源", true);
          paintPlay();
          return;
        }
        if (P.hls) { try { P.hls.destroy(); } catch (e) {} P.hls = null; }
        try { video.removeAttribute("src"); video.load(); } catch (e) {}
        var ready = function () {
          if (P.closed || P.attTok !== tok) return;
          P.activeVariant = cand.vi;
          if (cand.vi >= 0) P.preferredVariant = cand.vi;
          spin(false); setHint("");
          if (autoplay) startPlay();
        };
        var hls = useHls(video, cand.url);
        if (hls) {
          P.hls = hls;
          hls.on(window.Hls.Events.MANIFEST_PARSED, ready);
          hls.on(window.Hls.Events.ERROR, function (ev, data) {
            if (P.attTok !== tok || !data || !data.fatal) return;
            try { hls.destroy(); } catch (e) {}
            if (P.hls === hls) P.hls = null;
            tryCand();
          });
          hls.attachMedia(video);
          hls.loadSource(attemptUrl);
        } else {
          var onMeta = function () { ready(); };
          var onErr = function () { if (P.attTok === tok) tryCand(); };
          video.addEventListener("loadedmetadata", onMeta, { once: true });
          video.addEventListener("error", onErr, { once: true });
          video.src = attemptUrl;
          video.load();
        }
      }
      tryCand();
      paintPlay(); paintTime();
    }
    function playEpisode(i, autoplay) {
      if (i < 0 || i >= P.eps.length) return;
      P.idx = i;
      paintEps();
      attachEpisodeAt(i, autoplay !== false);
      setHint("已切换到 " + (P.eps[i].name || ("第" + (i + 1) + "集")), false);
    }
    function togglePlay() {
      if (video.paused || video.ended) { if (video.ended) { video.currentTime = 0; } video.play().catch(function () {}); }
      else video.pause();
    }
    function seekBy(sec) {
      if (!isFinite(video.duration)) return;
      video.currentTime = Math.max(0, Math.min(video.duration - 0.2, (video.currentTime || 0) + sec));
      paintTime();
    }
    function paintMute() { muteBtn.textContent = video.muted ? "🔇" : "🔊"; muteBtn.classList.toggle("is-on", video.muted); }
    function toggleMute() { video.muted = !video.muted; if (!video.muted && video.volume === 0) video.volume = 1; paintMute(); setHint(video.muted ? "已静音" : "已恢复声音", false); }
    function toggleSpeed() {
      P.speedIdx = (P.speedIdx + 1) % P.speeds.length;
      video.playbackRate = P.speeds[P.speedIdx];
      speedBtn.textContent = (P.speeds[P.speedIdx] === 1 ? "1.0" : String(P.speeds[P.speedIdx])) + "x";
      setHint("倍速 " + P.speeds[P.speedIdx] + "x", false);
    }
    function toggleFull() {
      var d = document;
      if (d.fullscreenElement || d.webkitFullscreenElement) {
        try { (d.exitFullscreen || d.webkitExitFullscreen).call(d); } catch (e) {}
      } else {
        try { (overlay.requestFullscreen || overlay.webkitRequestFullscreen || function () {}).call(overlay); } catch (e) {}
      }
    }
    function toggleVertical(force) {
      P.vertical = typeof force === "boolean" ? force : !P.vertical;
      overlay.classList.toggle("slp--vertical", P.vertical);
      vBtn.classList.toggle("is-on", P.vertical);
      if (P.vertical) {
        setHint("上滑下一集 · 下滑上一集 · 本剧最后一集播完自动下一部", false);
        try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("portrait").catch(function () {}); } catch (e) {}
      }
    }
    function nextDrama() {
      var ni = P.listIndex + 1;
      while (ni < P.list.length) {
        var nx = P.list[ni];
        if (nx && nx.episodes && nx.episodes.length) return { item: nx, index: ni };
        ni++;
      }
      return null;
    }
    function prevDrama() {
      var ni = P.listIndex - 1;
      while (ni >= 0) {
        var pv = P.list[ni];
        if (pv && pv.episodes && pv.episodes.length) return { item: pv, index: ni };
        ni--;
      }
      return null;
    }
    function showEnded(msg) {
      clear(endedBox);
      var nd = nextDrama();
      endedBox.appendChild(H("b", null, "本剧已播完 · 共 " + P.eps.length + " 集"));
      endedBox.appendChild(H("small", null, msg || (nd ? "下一部：" + nd.item.title : "已经是搜索结果里的最后一部了")));
      var actions = H("div", { class: "slp__ended-actions" });
      actions.appendChild(H("button", { type: "button", class: "slp__ebtn", onclick: function () { endedBox.classList.remove("is-on"); playEpisode(0, true); } }, "重播本剧"));
      if (nd) actions.appendChild(H("button", { type: "button", class: "slp__ebtn is-primary", onclick: function () { openPlayer(nd.item, { list: P.list, listIndex: nd.index, vertical: P.vertical, autoplay: true }); } }, "下一部：" + nd.item.title.slice(0, 12)));
      actions.appendChild(H("button", { type: "button", class: "slp__ebtn", onclick: function () { openPreview(P.list, P.listIndex); } }, "预览刷剧"));
      actions.appendChild(H("button", { type: "button", class: "slp__ebtn", onclick: function () { P.close(); } }, "返回"));
      endedBox.appendChild(actions);
      endedBox.classList.add("is-on");
    }
    function onEnded() {
      spin(false);
      if (P.vertical) {
        if (P.idx < P.eps.length - 1) { playEpisode(P.idx + 1, true); return; }
        var nd = nextDrama();
        if (nd) { toast("本剧刷完，自动下一部：" + nd.item.title); openPlayer(nd.item, { list: P.list, listIndex: nd.index, vertical: true, autoplay: true }); }
        else showEnded("已经是最后一部了");
        return;
      }
      if (P.idx < P.eps.length - 1) { playEpisode(P.idx + 1, true); return; }
      showEnded();
    }
    function nextEpisode(user) {
      if (P.idx < P.eps.length - 1) { playEpisode(P.idx + 1, true); return; }
      var nd = nextDrama();
      if (nd) { toast("下一部：" + nd.item.title); openPlayer(nd.item, { list: P.list, listIndex: nd.index, vertical: P.vertical, autoplay: true }); }
      else { toast("已经是最后一部了"); if (!P.vertical) showEnded(); }
    }
    function prevEpisode() {
      if (P.idx > 0) { playEpisode(P.idx - 1, true); return; }
      var pv = prevDrama();
      if (pv) { toast("上一部：" + pv.item.title); openPlayer(pv.item, { list: P.list, listIndex: pv.index, vertical: P.vertical, autoplay: true }); }
      else toast("已经是第一部了");
    }
    var lastWheel = 0;
    function bind() {
      big.addEventListener("click", togglePlay);
      playBtn.addEventListener("click", togglePlay);
      video.addEventListener("click", function () { if (!P.vertical) togglePlay(); });
      video.addEventListener("dblclick", function () { toggleFull(); });
      video.addEventListener("play", paintPlay);
      video.addEventListener("pause", paintPlay);
      video.addEventListener("playing", function () { spin(false); setHint(""); paintPlay(); });
      video.addEventListener("waiting", function () { spin(true); });
      video.addEventListener("canplay", function () { spin(false); });
      video.addEventListener("timeupdate", paintTime);
      video.addEventListener("durationchange", paintTime);
      video.addEventListener("ended", onEnded);
      seek.addEventListener("input", function () {
        var d = video.duration;
        if (isFinite(d) && d > 0) { video.currentTime = d * (Number(seek.value) / 1000); paintTime(); }
      });
      prevEpBtn.addEventListener("click", prevEpisode);
      nextEpBtn.addEventListener("click", nextEpisode);
      back10.addEventListener("click", function () { seekBy(-10); });
      fwd10.addEventListener("click", function () { seekBy(10); });
      speedBtn.addEventListener("click", toggleSpeed);
      muteBtn.addEventListener("click", toggleMute);
      video.addEventListener("volumechange", paintMute);
      // 竖屏滑动切换
      var sy = 0, sx = 0, st = 0;
      stage.addEventListener("touchstart", function (e) {
        if (!P.vertical || e.touches.length !== 1) return;
        sy = e.touches[0].clientY; sx = e.touches[0].clientX; st = Date.now();
      }, { passive: true });
      stage.addEventListener("touchend", function (e) {
        if (!P.vertical || !sy) return;
        var t = e.changedTouches[0], dy = t.clientY - sy, dx = t.clientX - sx, dt = Date.now() - st;
        sy = 0;
        if (dt > 900 || Math.abs(dy) < 56 || Math.abs(dy) < Math.abs(dx)) return;
        if (dy < 0) nextEpisode(true); else prevEpisode();
      }, { passive: true });
      stage.addEventListener("wheel", function (e) {
        if (!P.vertical) return;
        var now = Date.now();
        if (now < lastWheel || Math.abs(e.deltaY) < 20) return;
        lastWheel = now + 700;
        e.preventDefault();
        if (e.deltaY > 0) nextEpisode(true); else prevEpisode();
      }, { passive: false });
      document.addEventListener("fullscreenchange", onFs);
      document.addEventListener("webkitfullscreenchange", onFs);
      document.addEventListener("keydown", onKey);
    }
    function onFs() {
      var on = document.fullscreenElement === overlay || document.webkitFullscreenElement === overlay;
      var span = fsBtn.querySelector("span"); if (span) span.textContent = on ? "退出" : "全屏";
    }
    function onKey(e) {
      if (P.closed) return;
      if (e.key === "Escape") { e.preventDefault(); if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (x) {} } else P.close(); return; }
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target !== seek) return;
      if (e.key === " " || e.code === "Space") { e.preventDefault(); togglePlay(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); seekBy(5); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); seekBy(-5); }
      else if (e.key === "ArrowUp" && P.vertical) { e.preventDefault(); prevEpisode(); }
      else if (e.key === "ArrowDown" && P.vertical) { e.preventDefault(); nextEpisode(true); }
      else if (e.key === "m" || e.key === "M") toggleMute();
      else if (e.key === "f" || e.key === "F") toggleFull();
      else if (e.key === "v" || e.key === "V") toggleVertical();
    }
    function close(silent) {
      if (P.closed) return;
      P.closed = true;
      destroyHls();
      try { video.pause(); video.removeAttribute("src"); video.load(); } catch (e) {}
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("webkitfullscreenchange", onFs);
      try { if (document.fullscreenElement === overlay) document.exitFullscreen(); } catch (e) {}
      overlay.remove();
      if (!document.querySelector(".slp,.slpv,.slnv")) document.body.classList.remove("sl-no-scroll");
      try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
      window.__slPlayer = null;
    }
    P.close = close;
    window.__slPlayer = P;
    paintEps();
    bind();
    if (P.vertical) toggleVertical(true);
    playEpisode(0, autoPlay);
  }

  /* ============================ 预览模式（红果式短剧 feed） ============================ */
  var PV_STORE = { likes: "sl:pv:likes:v1", favs: "sl:pv:favs:v1", hist: "sl:pv:history:v1" };
  function pvKey(it) { return String(it && (it.api || it.source || "")) + "|" + String(it && (it.id || it.title || "")); }
  function pvSlim(it) {
    return { id: it.id, title: it.title, source: it.source, api: it.api, typeName: it.typeName, year: it.year, remarks: it.remarks,
      pic: it.pic, desc: it.desc, episodes: (it.episodes || []).slice(0, 2), sources: it.sources };
  }
  function pvRead(kind) { try { var a = JSON.parse(localStorage.getItem(PV_STORE[kind]) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function pvWrite(kind, arr) { try { localStorage.setItem(PV_STORE[kind], JSON.stringify(arr.slice(0, kind === "hist" ? 80 : 120))); } catch (e) {} }
  function pvHas(kind, it) { var k = pvKey(it); return pvRead(kind).some(function (x) { return pvKey(x) === k; }); }
  function pvToggle(kind, it) {
    var k = pvKey(it), arr = pvRead(kind), idx = -1;
    arr.forEach(function (x, i) { if (pvKey(x) === k) idx = i; });
    if (idx >= 0) { arr.splice(idx, 1); pvWrite(kind, arr); return false; }
    arr.unshift(pvSlim(it)); pvWrite(kind, arr); return true;
  }
  function pvHistory(it) {
    if (!it || !it.title) return;
    var k = pvKey(it), arr = pvRead("hist").filter(function (x) { return pvKey(x) !== k; });
    arr.unshift(pvSlim(it)); pvWrite("hist", arr);
  }
  function pvShareUrl(it) {
    var q = "slvideo=1&api=" + encodeURIComponent(it.api || "") + "&id=" + encodeURIComponent(it.id || "") + "&title=" + encodeURIComponent(it.title || "");
    return "https://haku-gen.github.io/gei/index.html?" + q;
  }
  function pvCopy(text) {
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
        document.body.appendChild(ta); ta.focus(); ta.select();
        var ok = document.execCommand("copy"); ta.remove(); return ok;
      } catch (e) { return false; }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(); });
      }
    } catch (e) {}
    return Promise.resolve(fallback());
  }
  function pvComment(it) {
    var path = "/video/" + encodeURIComponent(it.source || "v") + "/" + encodeURIComponent(String(it.id || it.title || "v"));
    try {
      if (window.SL_COMMENTS && typeof window.SL_COMMENTS.openPath === "function") {
        window.SL_COMMENTS.openPath(path, it.title || "视频评论");
        return;
      }
    } catch (e) {}
    toast("评论功能暂时不可用");
  }
  function firstEpisodeUrls(it) {
    var out = [], seen = {};
    function add(u) { u = String(u || "").trim(); if (/^https?:\/\//i.test(u) && !seen[u]) { seen[u] = 1; out.push(u); } }
    if (it && it.episodes && it.episodes[0]) add(it.episodes[0].url);
    if (it && it.variants && it.variants.length) {
      it.variants.slice().sort(function (a, b) { return (b.source === it.source) - (a.source === it.source); })
        .forEach(function (v) { if (v && v.episodes && v.episodes[0]) add(v.episodes[0].url); });
    }
    return out;
  }
  function openPreview(list, startIndex) {
    var items = (list || []).filter(function (x) { return x && x.episodes && x.episodes.length; });
    if (!items.length) { toast("暂无可预览的视频结果"); return; }
    if (window.__slPreview && window.__slPreview.close) { try { window.__slPreview.close(true); } catch (e) {} }
    if (window.__slPlayer && window.__slPlayer.close) { try { window.__slPlayer.close(true); } catch (e) {} }
    var overlay = H("div", { class: "slpv", role: "dialog", "aria-modal": "true", "aria-label": "短剧预览" });
    var feed = H("div", { class: "slpv__feed" });
    var titleSmall = H("small", null, "共 " + items.length + " 部 · 上滑切换下一部 · 第一集看完自动进入正片");
    var mineBtn = H("button", { type: "button", class: "slpv__topbtn", "aria-label": "我的收藏与历史", onclick: function (e) { e.stopPropagation(); openMine(); } }, "我的");
    var top = H("div", { class: "slpv__top" },
      H("button", { type: "button", class: "slp__back", "aria-label": "返回", onclick: function () { close(); } }, ico("arrow-left")),
      mineBtn,
      H("div", { class: "slpv__title" }, H("b", null, "预览刷剧"), titleSmall));
    overlay.appendChild(feed); overlay.appendChild(top);

    var entries = [];
    var current = -1, closed = false;
    function actionBtn(cls, glyph, label, onClick) {
      var lab = H("span", { class: "slpv__actlabel" }, label);
      var b = H("button", { type: "button", class: "slpv__act " + cls, onclick: function (e) { e.stopPropagation(); e.preventDefault(); onClick(b, lab); } },
        H("i", { class: "slpv__actico", "aria-hidden": "true" }, glyph), lab);
      return b;
    }
    items.forEach(function (it, i) {
      var video = H("video", { class: "slpv__video", playsinline: "", "webkit-playsinline": "", preload: "none" });
      video.muted = true; video.playsInline = true;
      var bar = H("i");
      var goBtn = H("button", { type: "button", class: "slpv__go", onclick: function (e) { e.stopPropagation(); enter(i); } }, "▶ 进入观看正片");
      var info = H("div", { class: "slpv__info" },
        H("b", null, it.title),
        H("small", null, [it.typeName, it.remarks, (it.episodes.length + " 集"), it.source].filter(Boolean).join(" · ")),
        H("div", { class: "slpv__tags" }, (it.sources || [it.source]).slice(0, 3).map(function (s) { return H("span", null, s); }), H("span", null, "第 1 集预览")),
        goBtn);
      var likeBtn = actionBtn("is-like", "♥", "点赞", function (b, lab) {
        var on = pvToggle("likes", it); b.classList.toggle("is-on", on); lab.textContent = on ? "已赞" : "点赞"; toast(on ? "已点赞，可在「我的 → 点赞」查看" : "已取消点赞");
      });
      var favBtn = actionBtn("is-fav", "★", "收藏", function (b, lab) {
        var on = pvToggle("favs", it); b.classList.toggle("is-on", on); lab.textContent = on ? "已藏" : "收藏"; toast(on ? "已收藏，可在「我的 → 收藏」查看" : "已取消收藏");
      });
      if (pvHas("likes", it)) { likeBtn.classList.add("is-on"); likeBtn.querySelector(".slpv__actlabel").textContent = "已赞"; }
      if (pvHas("favs", it)) { favBtn.classList.add("is-on"); favBtn.querySelector(".slpv__actlabel").textContent = "已藏"; }
      var commentBtn = actionBtn("is-cmt", "💬", "评论", function () { pvComment(it); });
      var shareBtn = actionBtn("is-share", "↗", "转发", function () {
        var url = pvShareUrl(it);
        pvCopy(url).then(function (ok) { toast(ok ? "观看链接已复制，发给好友即可打开" : "复制失败：" + url, 2600); });
      });
      var actions = H("div", { class: "slpv__actions", "aria-label": "视频操作" }, likeBtn, favBtn, commentBtn, shareBtn);
      var hint = H("div", { class: "slpv__endhint" }, "第一集看完了，正在进入正片…");
      var item = H("section", { class: "slpv__item", dataset: { i: String(i) } },
        H("div", { class: "slpv__box" }, video, H("div", { class: "slpv__badge" }, "第 " + (i + 1) + " / " + items.length + " 部 · 预览"), H("div", { class: "slpv__shade" }), actions, info, bar, hint),
        H("div", { class: "slpv__bar" }, H("i", null)));
      item.addEventListener("click", function (e) { if (e.target.closest("button")) return; enter(i); });
      entries.push({ item: item, video: video, hls: null, progress: bar, hint: hint, data: items[i], started: false, ended: false });
      feed.appendChild(item);
    });
    function destroyEntry(e) {
      if (e.hls) { try { e.hls.destroy(); } catch (x) {} e.hls = null; }
      try { e.video.pause(); e.video.removeAttribute("src"); e.video.load(); } catch (x) {}
      e.started = false; e.ended = false;
      e.video.onended = null;
      e.video.onerror = null;
      e.tryNext = null;
      e.pending = null;
      e.progress.style.width = "0%";
      e.hint.classList.remove("is-on");
    }
    function startEntry(e) {
      if (e.started || closed) return;
      e.started = true; e.ended = false;
      e.urls = firstEpisodeUrls(e.data);
      e.uIdx = 0;
      e.video.muted = true;
      if (!e.urls.length) {
        e.hint.textContent = "该剧暂无可预览线路，上滑看下一部";
        e.hint.classList.add("is-on");
        return;
      }
      e.pending = null;
      function tryNext() {
        if (closed || current !== entries.indexOf(e) || e.ended) return;
        if (e.hls) { try { e.hls.destroy(); } catch (x) {} e.hls = null; }
        var upstream = "", attemptUrl = "", usedProxy = false;
        while (true) {
          if (!e.pending) {
            if (e.uIdx >= e.urls.length) break;
            e.pending = { url: e.urls[e.uIdx++], stage: 0 };
          }
          if (e.pending.stage === 0) {
            e.pending.stage = 1; upstream = e.pending.url; attemptUrl = upstream; usedProxy = false; break;
          } else if (e.pending.stage === 1) {
            e.pending.stage = 2;
            if (isM3u8Url(e.pending.url)) { upstream = e.pending.url; attemptUrl = hlsProxiedUrl(upstream); usedProxy = true; break; }
            e.pending = null;
          } else { e.pending = null; }
        }
        if (!upstream) {
          try { e.video.pause(); } catch (x) {}
          e.hint.textContent = "该剧线路暂时无法预览，上滑看下一部";
          e.hint.classList.add("is-on");
          return;
        }
        e.hint.classList.remove("is-on");
        var onReady = function () {
          if (closed || current !== entries.indexOf(e)) return;
          e.hint.classList.remove("is-on");
          var pr = e.video.play(); if (pr && pr.catch) pr.catch(function () {});
        };
        var hls = useHls(e.video, upstream);
        if (hls) {
          e.hls = hls;
          hls.on(window.Hls.Events.MANIFEST_PARSED, onReady);
          hls.on(window.Hls.Events.ERROR, function (ev, d) {
            if (!d || !d.fatal || closed || current !== entries.indexOf(e)) return;
            if (e.hls === hls) e.hls = null;
            try { hls.destroy(); } catch (x) {}
            tryNext();
          });
          hls.attachMedia(e.video);
          hls.loadSource(attemptUrl);
        } else {
          e.video.onerror = function () { if (current === entries.indexOf(e)) tryNext(); };
          e.video.addEventListener("loadedmetadata", onReady, { once: true });
          e.video.src = attemptUrl;
          e.video.load();
        }
      }
      e.tryNext = tryNext;
      tryNext();
      e.video.addEventListener("timeupdate", function () {
        if (current !== entries.indexOf(e) || !isFinite(e.video.duration) || !e.video.duration) return;
        e.progress.style.width = Math.min(100, (e.video.currentTime / e.video.duration) * 100) + "%";
      });
      e.video.addEventListener("ended", function () {
        if (closed || current !== entries.indexOf(e) || e.ended) return;
        e.ended = true;
        e.hint.textContent = "第一集看完了，正在进入正片…";
        e.hint.classList.add("is-on");
        setTimeout(function () { if (!closed && current === entries.indexOf(e)) enter(entries.indexOf(e)); }, 500);
      });
    }
    function activate(i) {
      if (closed || i === current) return;
      current = i;
      try { pvHistory(items[i]); } catch (e) {}
      entries.forEach(function (e, j) {
        if (j === i) startEntry(e);
        else {
          try { e.video.pause(); } catch (x) {}
          if (Math.abs(j - i) > 1) destroyEntry(e);
          else if (e.video.currentTime > 0.2) { try { e.video.currentTime = 0; } catch (x) {} }
        }
      });
      titleSmall.textContent = "第 " + (i + 1) + " / " + items.length + " 部 · " + items[i].title + " · 第一集看完自动进入正片";
    }
    function go(i) {
      if (i < 0 || i >= entries.length) { toast(i < 0 ? "已经是第一部了" : "已经是最后一部了"); return; }
      entries[i].item.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function enter(i) {
      var it = items[i] || items[0];
      close(true);
      openPlayer(it, { list: items, listIndex: i, autoplay: true });
    }
    function openMine() {
      var prev = overlay.querySelector(".slpv__mine"); if (prev) { prev.remove(); return; }
      var box = H("div", { class: "slpv__mine" });
      var tabs = H("div", { class: "slpv__minetabs" });
      var listBox = H("div", { class: "slpv__minelist" });
      var kinds = [["favs", "收藏"], ["likes", "点赞"], ["hist", "历史观看"]];
      var activeKind = "favs";
      function paint() {
        clear(tabs); clear(listBox);
        kinds.forEach(function (k) {
          var n = pvRead(k[0]).length;
          tabs.appendChild(H("button", { type: "button", class: "slpv__minetab" + (activeKind === k[0] ? " is-on" : ""), onclick: function () { activeKind = k[0]; paint(); } }, k[1] + " " + n));
        });
        tabs.appendChild(H("button", { type: "button", class: "slpv__mineclose", onclick: function () { box.remove(); } }, "关闭"));
        var arr = pvRead(activeKind);
        if (!arr.length) { listBox.appendChild(H("div", { class: "slpv__mineempty" }, activeKind === "hist" ? "还没有观看记录" : "还没有" + (activeKind === "favs" ? "收藏" : "点赞") + "的视频")); return; }
        arr.forEach(function (it) {
          listBox.appendChild(H("button", { type: "button", class: "slpv__mineitem", onclick: function () {
            var found = -1; items.forEach(function (x, i) { if (pvKey(x) === pvKey(it)) found = i; });
            box.remove(); close(true);
            openPlayer(it, { list: found >= 0 ? items : [it], listIndex: found >= 0 ? found : 0, autoplay: true });
          } }, H("b", null, it.title || "未命名"), H("small", null, [it.source, (it.episodes && it.episodes.length ? "可播放" : "需重新搜索")].filter(Boolean).join(" · "))));
        });
      }
      box.appendChild(H("div", { class: "slpv__minehead" }, H("b", null, "我的剧集")));
      box.appendChild(tabs); box.appendChild(listBox);
      paint(); overlay.appendChild(box);
    }
    function close(silent) {
      if (closed) return;
      closed = true;
      entries.forEach(destroyEntry);
      if (io) { try { io.disconnect(); } catch (e) {} }
      document.removeEventListener("keydown", onKey);
      overlay.remove();
      if (!document.querySelector(".slp,.slpv,.slnv")) document.body.classList.remove("sl-no-scroll");
      window.__slPreview = null;
    }
    function onKey(e) {
      if (closed) return;
      if (e.key === "Escape") { close(); }
      else if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); go(current + 1); }
      else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); go(current - 1); }
      else if (e.key === "Enter") { enter(current); }
    }
    var io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (es) {
        var best = null;
        es.forEach(function (en) { if (en.isIntersecting && (!best || en.intersectionRatio > best.intersectionRatio)) best = en; });
        if (best) { var i = Number(best.target.dataset.i); if (i !== current && best.intersectionRatio > 0.5) activate(i); }
      }, { root: feed, threshold: [0, 0.55, 0.9] });
      entries.forEach(function (e) { io.observe(e.item); });
    }
    document.body.appendChild(overlay);
    document.body.classList.add("sl-no-scroll");
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(function () { overlay.classList.add("is-on"); });
    var start = Math.max(0, Math.min(items.length - 1, typeof startIndex === "number" ? startIndex : 0));
    setTimeout(function () {
      if (closed) return;
      activate(start);
      if (start > 0) entries[start].item.scrollIntoView({ block: "start" });
    }, 30);
    window.__slPreview = { close: close };
  }

  /* ============================ 小说阅读器 ============================ */
  function extractNovelText(html) {
    var doc;
    try { doc = new DOMParser().parseFromString(String(html || ""), "text/html"); } catch (e) { doc = null; }
    if (!doc) return stripTags(html);
    Array.prototype.forEach.call(doc.querySelectorAll("script,style,noscript,iframe"), function (n) { n.remove(); });
    var sels = ["#content", "#chaptercontent", "#booktxt", "#txtContent", ".content", ".showtxt", ".txtnav", ".read-content", "article", ".chaptercontent"];
    var best = "";
    sels.forEach(function (s) {
      Array.prototype.forEach.call(doc.querySelectorAll(s), function (n) {
        var t = String(n.textContent || "").replace(/\s+/g, " ").trim();
        if (t.length > best.length) best = t;
      });
    });
    if (best.length < 120) best = String((doc.body && doc.body.textContent) || "").replace(/\s+/g, " ").trim();
    return best;
  }
  function openReader(item) {
    if (window.__slReader && window.__slReader.close) { try { window.__slReader.close(true); } catch (e) {} }
    var R = { closed: false, ctrl: null, chapters: [], chapIdx: 0, item: item, overlay: null };
    var titleEl = H("b", null, item.name), subEl = H("small", null, (item.source || "书源") + (item.desc ? " · " + item.desc.slice(0, 40) : ""));
    var back = H("button", { type: "button", class: "slnv__back", "aria-label": "返回", onclick: function () { close(); } }, ico("arrow-left"));
    var body = H("div", { class: "slnv__body" }, H("div", { class: "slnv__inner" }, H("div", { class: "slnv__msg" }, "正在加载…")));
    var overlay = H("div", { class: "slnv", role: "dialog", "aria-modal": "true", "aria-label": "阅读：" + item.name },
      H("div", { class: "slnv__top" }, back, H("div", { class: "slnv__title" }, titleEl, subEl)), body);
    R.overlay = overlay;
    document.body.appendChild(overlay);
    document.body.classList.add("sl-no-scroll");
    requestAnimationFrame(function () { overlay.classList.add("is-on"); });

    function showMsg(html) {
      var inner = body.querySelector(".slnv__inner");
      clear(inner); inner.innerHTML = html; body.scrollTop = 0;
    }
    function paragraphs(text, title) {
      var inner = H("div", { class: "slnv__inner" });
      if (title) inner.appendChild(H("h3", { class: "slnv__h" }, title));
      var box = H("div", { class: "slnv__text" });
      String(text || "").split(/\n+/).forEach(function (line) {
        line = line.replace(/\u3000/g, " ").trim();
        if (line) box.appendChild(H("p", null, line));
      });
      inner.appendChild(box);
      return inner;
    }
    function showText(text, title, extraFoot) {
      clear(body);
      var inner = paragraphs(text, title);
      if (extraFoot) inner.appendChild(H("div", { class: "slnv__foot" }, extraFoot));
      body.appendChild(inner);
      body.scrollTop = 0;
    }
    function loadChapter(i) {
      var ch = R.chapters[i];
      if (!ch) return;
      R.chapIdx = i;
      showMsg('<div class="slnv__msg">正在加载「' + escapeHtml(ch.title) + '」…</div>');
      var ctrl = new AbortController(); R.ctrl = ctrl;
      fetchProxied(ch.url, 14000, ctrl.signal).then(function (html) {
        if (R.closed) return;
        var text = extractNovelText(html);
        if (!text || text.length < 60) { showMsg('<div class="slnv__msg">这一章没能解析出正文。<br><a href="' + escapeHtml(ch.url) + '" target="_blank" rel="noopener">在浏览器打开本章</a></div>'); return; }
        var foot = H("div", { class: "slp__ended-actions" });
        var prev = H("button", { type: "button", class: "slnv__chap", disabled: i <= 0, onclick: function () { loadChapter(i - 1); } }, "上一章");
        var next = H("button", { type: "button", class: "slnv__chap", disabled: i >= R.chapters.length - 1, onclick: function () { loadChapter(i + 1); } }, "下一章");
        var list = H("button", { type: "button", class: "slnv__chap", onclick: function () { showChapters(); } }, "目录");
        foot.appendChild(prev); foot.appendChild(list); foot.appendChild(next);
        showText(text, ch.title, foot);
        subEl.textContent = (item.source || "书源") + " · " + (i + 1) + "/" + R.chapters.length + " 章";
      }, function (err) {
        if (R.closed) return;
        showMsg('<div class="slnv__msg">加载失败：' + escapeHtml(err && err.message === "timeout" ? "超时" : "网络或跨域受限") + '<br><a href="' + escapeHtml(ch.url) + '" target="_blank" rel="noopener">在浏览器打开本章</a></div>');
      });
    }
    function showChapters() {
      clear(body);
      var inner = H("div", { class: "slnv__inner" });
      inner.appendChild(H("h3", { class: "slnv__h" }, "目录 · 共 " + R.chapters.length + " 章"));
      var list = H("div", { class: "slnv__chapters" });
      R.chapters.forEach(function (ch, i) {
        list.appendChild(H("button", { type: "button", class: "slnv__chap" + (i === R.chapIdx ? " is-on" : ""), title: ch.title, onclick: function () { loadChapter(i); } }, (i + 1) + ". " + ch.title));
      });
      inner.appendChild(list);
      body.appendChild(inner); body.scrollTop = 0;
    }
    function loadHtmlBook() {
      var ctrl = new AbortController(); R.ctrl = ctrl;
      fetchProxied(item.url, 14000, ctrl.signal).then(function (html) {
        if (R.closed) return;
        var doc;
        try { doc = new DOMParser().parseFromString(String(html || ""), "text/html"); } catch (e) { doc = null; }
        var links = [], seen = {};
        if (doc) {
          Array.prototype.forEach.call(doc.querySelectorAll("a"), function (a) {
            var t = String(a.textContent || "").replace(/\s+/g, " ").trim();
            var href = a.getAttribute("href") || "";
            if (!href || /^(javascript:|#)/i.test(href)) return;
            if (!/第[0-9０-９一二三四五六七八九十百千零两]{1,8}[章节回]/.test(t) && !/^\d+[.、]/.test(t)) return;
            var abs = absUrl(href, item.url);
            if (!abs || seen[abs]) return;
            seen[abs] = 1; links.push({ title: t.slice(0, 40), url: abs });
          });
        }
        if (links.length >= 3) {
          R.chapters = links.slice(0, 600);
          // 若书页自带正文（部分站点首页即第一章）且正文很长，也允许直接看
          showChapters();
          return;
        }
        var text = extractNovelText(html);
        if (text && text.length > 100) { showText(text, item.name); return; }
        showMsg('<div class="slnv__msg">这个书源页面没能解析出目录或正文。<br><a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener">在浏览器打开原书页</a></div>');
      }, function (err) {
        if (R.closed) return;
        showMsg('<div class="slnv__msg">书源页面加载失败（' + (err && err.message === "timeout" ? "超时" : "网络/跨域受限") + '）。<br><a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener">在浏览器打开原书页</a></div>');
      });
    }
    function loadOpenLibrary() {
      var ctrl = new AbortController(); R.ctrl = ctrl;
      var key = String(item.url || "").replace(/^https?:\/\/openlibrary\.org/, "");
      fetchSmart("https://openlibrary.org" + key + ".json", 12000, ctrl.signal).then(function (txt) {
        if (R.closed) return;
        var d = JSON.parse(txt);
        var desc = d.description;
        if (desc && typeof desc === "object") desc = desc.value;
        var lines = [];
        lines.push((d.title || item.name) + (item.sub ? "  ·  作者：" + item.sub : ""));
        if (item.desc) lines.push("主题：" + item.desc);
        lines.push("");
        lines.push(desc ? stripTags(desc) : "Open Library 没有收录这本书的简介。点击下方按钮可在 Open Library 原站查看馆藏信息与在线阅读入口。");
        var foot = H("div", { class: "slp__ended-actions" },
          H("a", { class: "slnv__chap", style: "display:inline-flex;align-items:center;text-decoration:none", href: item.url, target: "_blank", rel: "noopener noreferrer" }, "在 Open Library 打开"),
          H("a", { class: "slnv__chap", style: "display:inline-flex;align-items:center;text-decoration:none", href: "https://openlibrary.org/search?q=" + encodeURIComponent(item.name), target: "_blank", rel: "noopener noreferrer" }, "搜索相关版本"));
        showText(lines.join("\n"), null, foot);
      }, function () {
        if (R.closed) return;
        showMsg('<div class="slnv__msg">Open Library 暂时访问不了。<br><a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener">在浏览器打开该书页</a></div>');
      });
    }
    function close(silent) {
      if (R.closed) return;
      R.closed = true;
      if (R.ctrl) { try { R.ctrl.abort(); } catch (e) {} }
      overlay.remove();
      if (!document.querySelector(".slp,.slpv,.slnv")) document.body.classList.remove("sl-no-scroll");
      window.__slReader = null;
    }
    R.close = close;
    window.__slReader = R;
    if (item.local && item.lines) {
      showText(item.lines, null);
    } else if (item.sourceType === "openlibrary") {
      loadOpenLibrary();
    } else if (item.sourceType === "custom" && item.url && !/^https?:/.test(item.url)) {
      showMsg('<div class="slnv__msg">该自定义书源没有可直接阅读的正文。</div>');
    } else if (item.url) {
      loadHtmlBook();
    } else {
      showMsg('<div class="slnv__msg">这个结果没有可用的阅读地址。</div>');
    }
  }
  function escapeHtml(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ============================ 搜索结果页：注入影视/小说分区 ============================ */
  var viewState = { q: "", type: "", token: 0, video: null, novel: null, wrapper: null, observer: null, timer: 0 };

  function stopViewMedia() {
    if (viewState.video && viewState.video.ctrl) { try { viewState.video.ctrl.abort(); } catch (e) {} }
    if (viewState.novel && viewState.novel.ctrl) { try { viewState.novel.ctrl.abort(); } catch (e) {} }
    if (viewState.observer) { try { viewState.observer.disconnect(); } catch (e) {} viewState.observer = null; }
    clearTimeout(viewState.timer);
    Array.prototype.forEach.call(document.querySelectorAll('#svBody [data-slmv], #svBody .slmv-wrap'), function (n) { n.remove(); });
    viewState.video = null; viewState.novel = null; viewState.wrapper = null;
  }
  function hasViewResults() {
    return (viewState.video && viewState.video.list && viewState.video.list.length) || (viewState.novel && viewState.novel.list && viewState.novel.list.length);
  }
  function startViewMedia(q, type) {
    stopViewMedia();
    viewState.q = q; viewState.type = type;
    var token = ++viewState.token;
    var body = document.getElementById("svBody");
    if (!body) return;
    var wrap = H("div", { class: "slmv-wrap" });
    viewState.wrapper = wrap;
    if (type === "video" || type === "all") {
      var compact = type === "all";
      var vv = createVideoView({ q: q, mode: compact ? "quick" : "full", cat: compact ? "综合影视" : (viewState.videoCat || "综合影视") });
      viewState.video = vv;
      wrap.appendChild(vv.node);
      if (type === "video") { viewState.videoCat = vv.cat; }
      runVideoView(vv);
    }
    if (type === "novel" || type === "all") {
      var nv = createNovelView({ q: q, mode: type === "all" ? "compact" : "full", quick: false, cat: type === "novel" ? (viewState.novelCat || "all") : "all" });
      viewState.novel = nv;
      wrap.appendChild(nv.node);
      if (type === "novel") viewState.novelCat = nv.cat;
      runNovelView(nv);
    }
    body.insertBefore(wrap, body.firstChild);
    // 保持分区不被内部空状态替换掉；有结果时移除内部「没有找到结果」提示
    var target = document.getElementById("viewSearch") || body;
    var obs = new MutationObserver(function () {
      if (token !== viewState.token || viewState.q !== q || viewState.type !== type) return;
      if (!SL.searchView || !SL.searchView.isOpen || !SL.searchView.isOpen()) return;
      var b = document.getElementById("svBody");
      if (!b) return;
      if (!b.contains(wrap)) b.insertBefore(wrap, b.firstChild);
      if (hasViewResults()) {
        var states = b.querySelectorAll(':scope > .state');
        Array.prototype.forEach.call(states, function (s) { s.remove(); });
      }
    });
    obs.observe(target, { childList: true, subtree: true });
    viewState.observer = obs;
  }
  function scheduleViewMedia(q, type) {
    if (!SL.searchView || !SL.searchView.isOpen || !SL.searchView.isOpen()) return;
    clearTimeout(viewState.timer);
    viewState.timer = setTimeout(function () {
      if (!SL.searchView.isOpen || !SL.searchView.isOpen()) return;
      var st = SL.search.state || {};
      var curQ = typeof st.q === "string" ? st.q : q;
      var curT = st.type || type;
      if (st.type && st.type !== type && (st.type === "site" || st.type === "album" || st.type === "image" || st.type === "magnet")) {
        // 非媒体类型：清掉媒体分区，避免残留在其它类型的结果页里
        stopViewMedia(); viewState.q = ""; viewState.type = ""; return;
      }
      startViewMedia(q || curQ, type || curT);
    }, 30);
  }
  if (SL.on) {
    SL.on("search:state", function () {
      var st = SL.search.state || {};
      var type = st.type || "";
      var q = String(st.q || "").trim();
      if (!q) return;
      if (type !== "video" && type !== "all" && type !== "novel") { stopViewMedia(); viewState.q = ""; viewState.type = ""; return; }
      scheduleViewMedia(q, type);
    });
  }

  /* ============================ 首页内联搜索结果：影视/小说速览 ============================ */
  var inlineState = { q: "", wrapper: null, video: null, novel: null, timer: 0, observer: null };

  function stopInlineMedia() {
    clearTimeout(inlineState.timer);
    if (inlineState.video && inlineState.video.ctrl) { try { inlineState.video.ctrl.abort(); } catch (e) {} }
    if (inlineState.novel && inlineState.novel.ctrl) { try { inlineState.novel.ctrl.abort(); } catch (e) {} }
    inlineState.video = null; inlineState.novel = null; inlineState.wrapper = null;
  }
  function checkInline() {
    if (!SL.router || SL.router.view !== "home") return;
    if (SL.searchView && SL.searchView.isOpen && SL.searchView.isOpen()) return;
    var box = document.querySelector("#viewHome .inline");
    if (!box || box.hidden) { if (inlineState.wrapper) { try { inlineState.wrapper.remove(); } catch (e) {} stopInlineMedia(); inlineState.q = ""; } return; }
    var body = box.querySelector(".inline__body");
    if (!body) return;
    // 图片搜索不注入影视/小说；站内搜索与全站搜索都要有影视/小说速览
    var scopeBtn = document.querySelector('.hsearch__scope button[aria-checked="true"]');
    if (scopeBtn && scopeBtn.dataset.value === "album") {
      var oldAlbum = box.querySelector(".slmv-inline-wrap"); if (oldAlbum) oldAlbum.remove();
      stopInlineMedia(); inlineState.q = ""; return;
    }
    var inp = document.querySelector("input.hsearch__input");
    var q = String((inp && inp.value) || "").trim();
    if (!q) {
      var bEl = box.querySelector(".inline__title b");
      q = bEl ? String(bEl.textContent || "").trim() : "";
    }
    if (!q) return;
    if (inlineState.q === q && inlineState.wrapper && document.contains(inlineState.wrapper)) return;
    var old = box.querySelector(".slmv-inline-wrap");
    if (old) old.remove();
    stopInlineMedia();
    body.classList.add("slmv-host");
    inlineState.q = q;
    var wrap = H("div", { class: "slmv-inline-wrap" });
    inlineState.wrapper = wrap;
    var vv = createVideoView({ q: q, mode: "quick" });
    inlineState.video = vv; wrap.appendChild(vv.node); runVideoView(vv);
    var nv = createNovelView({ q: q, mode: "quick", quick: true });
    inlineState.novel = nv; wrap.appendChild(nv.node); runNovelView(nv);
    var groups = body.querySelector(".inline__groups");
    if (groups) {
      var foot = body.querySelector(".inline__foot") || null;
      body.insertBefore(wrap, foot);
    } else {
      body.appendChild(wrap);
    }
  }
  var checkInlineDebounced = debounce(checkInline, 140);
  function bootInlineObserver() {
    var home = document.getElementById("viewHome") || document.body;
    try {
      inlineState.observer = new MutationObserver(checkInlineDebounced);
      inlineState.observer.observe(home, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    } catch (e) {}
  }

  /* ============================ 统计 / 导出 ============================ */
  var counts = {
    video: VIDEO_LIST.length, novel: allNovelSources().length, localBooks: LOCAL_BOOKS.length,
    adultSkipped: D.videoAdultSkipped || 0, listFilesSkipped: D.videoListFilesSkipped || 0,
    videoCats: D.videoCats || {}, novelCatCount: NOVEL_CATS.length - 1,
  };
  function openSharedFromUrl() {
    try {
      var p = new URLSearchParams(location.search || "");
      if (p.get("slvideo") !== "1") return;
      var api = p.get("api") || "", id = p.get("id") || "", title = p.get("title") || "";
      if (!/^https?:\/\//i.test(api)) return;
      toast("正在打开分享的视频…", 1800);
      fetchVideoSource({ api: api, name: "分享链接" }, title, null, 10000).then(function (items) {
        if (!items || !items.length) throw new Error("empty");
        var hit = null;
        items.forEach(function (x) { if (String(x.id) === String(id) || normText(x.title) === normText(title)) hit = hit || x; });
        hit = hit || items[0];
        openPlayer(hit, { list: items, listIndex: Math.max(0, items.indexOf(hit)), autoplay: true });
      }, function () { toast("分享的视频暂时无法打开，可能源站已失效", 3200); });
    } catch (e) {}
  }
  window.SL_MEDIA = {
    version: VERSION,
    openSharedFromUrl: openSharedFromUrl,
    counts: counts,
    videoSources: VIDEO_LIST,
    novelSources: allNovelSources(),
    openPlayer: openPlayer,
    openPreview: openPreview,
    openReader: openReader,
    startVideo: function (q, cat) { SL.searchView.show({ q: q, type: "video" }); },
    startNovel: function (q) { SL.searchView.show({ q: q, type: "novel" }); },
  };

  function bootAll() { bootInlineObserver(); setTimeout(openSharedFromUrl, 350); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootAll);
  else bootAll();
  if (SL.on) SL.on("view:change", function (v) { if (v === "home") checkInlineDebounced(); });
})();
/* 巳泷资源库网页热更新通道 2026.12.18.1：站内搜索速览与预览刷剧稳定性优化 */
