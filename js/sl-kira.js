/* 巳泷资源库 · Kira 追番书城（漫画 / 轻小说 / 影视融合模块） */
(function () {
  "use strict";
  var SL = window.SL;
  if (!SL || !SL.h) return;
  var VERSION = "8.9.2";
  var COPY = "https://api.copy202601.com";
  var HOT_HOSTS = [
    "mapi.elfgjfghkk.club",
    "mapi.fgjfghkkcenter.club",
    "mapi.fgjfghkk.club",
    "mapi.hotmangasg.com",
    "mapi.hotmangasd.com",
    "mapi.hotmangasf.com"
  ];
  var PROXY = "https://haku-proxy.pages.dev/proxy?url=";
  var COPY_HEADERS = {
    "Accept": "application/json",
    "source": "copyApp",
    "platform": "3",
    "version": "3.1.1",
    "webp": "1",
    "region": "1"
  };
  var HOT_HEADERS = {
    "Accept": "application/json",
    "platform": "3",
    "version": "2024.04.28",
    "webp": "1",
    "X-Requested-With": "com.manga2020.app"
  };
  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5z"/><path d="M4 5.5v16"/>',
    bookopen: '<path d="M3 5.5c3-1 6-1 9 .8 3-1.8 6-1.8 9-.8V19c-3-1-6-1-9 .8-3-1.8-6-1.8-9-.8z"/><path d="M12 6.3v13.5"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 10h4M17 10h4M3 14h4M17 14h4"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    star: '<path d="M12 3.5l2.7 5.5 6 .9-4.35 4.25 1.03 6L12 17.3l-5.38 2.85 1.03-6L3.3 9.9l6-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    home: '<path d="M4 11l8-7 8 7v8a1.5 1.5 0 01-1.5 1.5H15V14H9v6.5H5.5A1.5 1.5 0 014 19z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    folder: '<path d="M3 7a2 2 0 012-2h5l2 2.5h7a2 2 0 012 2V18a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
    download: '<path d="M12 4v11M7.5 11.5L12 16l4.5-4.5M5 20h14"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    refresh: '<path d="M20 11a8 8 0 10-2.3 5.7M20 5v6h-6"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 3.6-6 7.5-6s6.7 2 7.5 6"/>'
  };

  function H(tag, props) {
    var node = document.createElement(tag), k, v;
    if (props) {
      for (k in props) {
        if (!Object.prototype.hasOwnProperty.call(props, k)) continue;
        v = props[k];
        if (v == null || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = String(v);
        else if (k === "html") node.innerHTML = v;
        else if (k === "dataset") { for (var d in v) if (v[d] != null) node.dataset[d] = String(v[d]); }
        else if (k.slice(0, 2) === "on" && typeof v === "function") node.addEventListener(k.slice(2), v);
        else if (v === true) node.setAttribute(k, "");
        else node.setAttribute(k, String(v));
      }
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) {
        for (var j = 0; j < c.length; j++) if (c[j] != null && c[j] !== false) node.appendChild(typeof c[j] === "string" ? document.createTextNode(c[j]) : c[j]);
      } else node.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    }
    return node;
  }
  function ico(name, cls) {
    var s = H("span", { class: "slk-ico" + (cls ? " " + cls : ""), "aria-hidden": "true" });
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.book) + "</svg>";
    return s;
  }
  function btn(label, cls, onclick, iconName, title) {
    var b = H("button", { type: "button", class: "slk-btn" + (cls ? " " + cls : ""), onclick: onclick, title: title || null });
    if (iconName) b.appendChild(ico(iconName));
    if (label) b.appendChild(H("span", { text: label }));
    return b;
  }
  function iconBtn(iconName, title, cls, onclick) {
    var b = H("button", { type: "button", class: "slk-btn slk-btn--icon" + (cls ? " " + cls : ""), "aria-label": title, title: title, onclick: onclick });
    b.appendChild(ico(iconName));
    return b;
  }
  function trText(s) { return String(s == null ? "" : s).replace(/\u0000/g, ""); }
  function firstChar(s) { var a = Array.from(String(s || "?").trim()); return a[0] || "?"; }
  function cleanName(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function clamp(n, a, b) { n = Number(n); if (!isFinite(n)) n = a; return Math.max(a, Math.min(b, n)); }
  function qs(obj) {
    var p = new URLSearchParams();
    Object.keys(obj || {}).forEach(function (k) { var v = obj[k]; if (v !== undefined && v !== null && v !== "") p.set(k, String(v)); });
    return p.toString();
  }
  function lsGet(key, def) {
    try { var v = localStorage.getItem("slk:" + key); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem("slk:" + key, JSON.stringify(val)); } catch (e) {}
  }
  function toast(msg, ms) {
    var old = document.querySelector(".slk-toast"); if (old) old.remove();
    var t = H("div", { class: "slk-toast", role: "status", text: msg });
    document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.remove(); }, ms || 2200);
  }
  function syncLock() {
    var on = !!document.querySelector(".slk-app,.slk-detail,.slk-reader");
    document.documentElement.classList.toggle("slk-lock", on);
    document.body.classList.toggle("slk-lock", on);
  }
  function proxy(u) { if (!u) return ""; u = String(u); if (u.indexOf(PROXY) === 0) return u; return PROXY + encodeURIComponent(u); }

  /* ---------------- 数据 API（直连 CORS + 代理回退） ---------------- */
  var mem = Object.create(null);
  function cacheGet(key, ttl) {
    var c = mem[key];
    if (c && Date.now() - c.t < (ttl || 300000)) return c.data;
    return null;
  }
  function cacheSet(key, data) { mem[key] = { t: Date.now(), data: data }; return data; }
  function fetchText(url, headers, timeoutMs) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, timeoutMs || 12000);
    return fetch(url, { method: "GET", headers: headers || {}, mode: "cors", credentials: "omit", cache: "no-store", signal: ctrl.signal })
      .then(function (r) {
        clearTimeout(timer);
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      }, function (e) { clearTimeout(timer); throw e; });
  }
  function fetchJSON(url, headers, timeoutMs) {
    return fetchText(url, headers, timeoutMs).then(function (t) {
      var j;
      try { j = JSON.parse(t); } catch (e) { throw new Error("返回格式异常"); }
      if (j && typeof j === "object" && j.code != null && Number(j.code) !== 200) {
        throw new Error(j.message || "接口返回错误");
      }
      return j;
    });
  }
  function copyGet(path, params) {
    var target = COPY + path + (params ? "?" + qs(params) : "");
    var key = "copy::" + target;
    var hit = cacheGet(key, 180000); if (hit) return Promise.resolve(hit);
    // COPY 主 API 会按浏览器的 Accept-Language: zh-CN 返回空列表/拒绝，统一经 haku-proxy 转发
    return fetchJSON(PROXY + encodeURIComponent(target), {}, 18000).then(function (j) {
      var res = j && j.results != null ? j.results : {};
      return cacheSet(key, res);
    });
  }
  function hotHost() {
    var h = lsGet("hotHost", "");
    return h && HOT_HOSTS.indexOf(h) >= 0 ? h : HOT_HOSTS[0];
  }
  function hotHostSet(h) { try { if (h && hotHost() !== h) lsSet("hotHost", h); } catch (e) {} }
  function hotGet(path, params) {
    var urlPart = path + (params ? "?" + qs(params) : "");
    var key = "hot::" + urlPart;
    var hit = cacheGet(key, 180000); if (hit) return Promise.resolve(hit);
    var start = hotHost();
    var hosts = [start].concat(HOT_HOSTS.filter(function (h) { return h !== start; }));
    var i = 0;
    function attempt() {
      if (i >= hosts.length) return Promise.reject(new Error("热辣线路暂不可用"));
      var host = hosts[i++];
      var u = "https://" + host + urlPart;
      // 热辣线路对浏览器 zh-CN 语言头也会返回 error，统一走代理（Worker 会补英文语言头）
      return fetchJSON(PROXY + encodeURIComponent(u), {}, 16000).then(function (j) {
        hotHostSet(host);
        return j && j.results != null ? j.results : {};
      }, function () { return attempt(); });
    }
    return attempt().then(function (res) { return cacheSet(key, res); });
  }
  function normAuthors(a) {
    return (Array.isArray(a) ? a : []).map(function (x) { return x && x.name ? String(x.name) : ""; }).filter(Boolean);
  }
  function normTags(a) {
    return (Array.isArray(a) ? a : []).map(function (x) { return x && x.name ? String(x.name) : ""; }).filter(Boolean);
  }
  function normComic(c, extra) {
    if (!c || !c.path_word) return null;
    extra = extra || {};
    var st = c.status && typeof c.status === "object" ? c.status.display : (c.status || "");
    var rg = c.region && typeof c.region === "object" ? c.region.display : (c.region || "");
    return {
      kind: "comic",
      path: String(c.path_word),
      name: trText(c.name || extra.name || "未命名漫画"),
      alias: trText(c.alias || ""),
      cover: String(c.cover || ""),
      authors: normAuthors(c.author),
      author: normAuthors(c.author).join(" / "),
      themes: normTags(c.theme),
      brief: trText(c.brief || ""),
      status: trText(st),
      region: trText(rg),
      popular: Number(c.popular || 0) || 0,
      updated: String(c.datetime_updated || c.datetime_created || extra.datetime_created || ""),
      lastChapter: cleanName((c.last_chapter && c.last_chapter.name) || extra.name || ""),
      free: c.free_type && c.free_type.display ? String(c.free_type.display) : ""
    };
  }
  function normNovel(b, extra) {
    if (!b || !b.path_word) return null;
    extra = extra || {};
    var st = b.status && typeof b.status === "object" ? b.status.display : (b.status === 1 ? "连载中" : (b.status === 2 ? "已完结" : (b.status || "")));
    var rg = b.region && typeof b.region === "object" ? b.region.display : (b.region || "");
    return {
      kind: "novel",
      path: String(b.path_word),
      name: trText(b.name || extra.name || "未命名轻小说"),
      cover: String(b.cover || ""),
      authors: normAuthors(b.author),
      author: normAuthors(b.author).join(" / "),
      themes: normTags(b.theme),
      brief: trText(b.brief || ""),
      status: trText(st),
      region: trText(rg),
      popular: Number(b.popular || 0) || 0,
      updated: String(b.datetime_updated || extra.datetime_updated || ""),
      lastChapter: cleanName((b.last_chapter && b.last_chapter.name) || extra.name || "")
    };
  }
  function dedupeItems(list) {
    var seen = Object.create(null), out = [];
    (list || []).forEach(function (it) { if (it && it.path && !seen[it.kind + ":" + it.path]) { seen[it.kind + ":" + it.path] = 1; out.push(it); } });
    return out;
  }
  function parseHome(raw) {
    raw = raw || {};
    function arr(key) {
      var v = raw[key];
      if (!v) return [];
      if (Array.isArray(v)) return v;
      if (Array.isArray(v.list)) return v.list;
      if (Array.isArray(v.comics)) return v.comics;
      return [];
    }
    function wrap(x) { if (!x) return null; return normComic(x.comic || x, x); }
    var rec = arr("recComics").map(wrap).filter(Boolean);
    var hot = arr("hotComics").map(wrap).filter(Boolean);
    var neu = arr("newComics").map(wrap).filter(Boolean);
    var rank = arr("rankDayComics").map(wrap).filter(Boolean);
    var fin = arr("finishComics").map(wrap).filter(Boolean);
    var banners = (Array.isArray(raw.banners) ? raw.banners : []).map(function (b) {
      if (!b) return null;
      var c = normComic(b.comic || b);
      return c ? { comic: c, cover: b.cover || c.cover, brief: b.brief || "" } : null;
    }).filter(Boolean);
    return { rec: rec, hot: hot, fresh: neu, rank: rank, finish: fin, banners: banners, all: dedupeItems([].concat(rec, hot, neu, rank, fin)) };
  }

  var homeState = { data: null, promise: null };
  function loadKiraHome(force) {
    if (homeState.data && !force) return Promise.resolve(homeState.data);
    if (homeState.promise && !force) return homeState.promise;
    var p = copyGet("/api/v3/h5/homeIndex2", { platform: 3 }).then(function (raw) {
      var parsed = parseHome(raw);
      if (!parsed.all.length) throw new Error("首页数据为空");
      return parsed;
    }).catch(function () {
      // 回退：热辣线路发现页 + 热门/更新列表
      return Promise.all([
        hotGet("/api/v3/h5/discoverIndex/freeComic", { platform: 3, _update: "true" }).catch(function () { return {}; }),
        hotGet("/api/v3/comics", { free_type: 1, limit: 12, offset: 0, ordering: "-popular", platform: 3 }).catch(function () { return {}; }),
        hotGet("/api/v3/comics", { free_type: 1, limit: 12, offset: 0, ordering: "-datetime_updated", platform: 3 }).catch(function () { return {}; })
      ]).then(function (a) {
        var raw = {
          recComics: { list: (a[0].recs && a[0].recs.list) || [] },
          banners: a[0].banners || [],
          hotComics: (a[1].list || []).map(function (c) { return { comic: c }; }),
          newComics: (a[2].list || []).map(function (c) { return { comic: c }; })
        };
        var parsed = parseHome(raw);
        if (!parsed.all.length) throw new Error("首页暂不可用");
        return parsed;
      });
    }).then(function (d) {
      homeState.data = d; homeState.promise = null;
      return d;
    }, function (e) {
      homeState.promise = null; throw e;
    });
    homeState.promise = p;
    return p;
  }
  var booksState = { data: null, promise: null };
  function loadKiraBooks(force) {
    if (booksState.data && !force) return Promise.resolve(booksState.data);
    if (booksState.promise && !force) return booksState.promise;
    var p = Promise.all([
      copyGet("/api/v3/books", { ordering: "-popular", limit: 18, offset: 0, platform: 3 }).catch(function () { return { list: [], total: 0 }; }),
      copyGet("/api/v3/books", { ordering: "-datetime_updated", limit: 18, offset: 0, platform: 3 }).catch(function () { return { list: [], total: 0 }; })
    ]).then(function (a) {
      var pop = (a[0].list || []).map(function (b) { return normNovel(b); }).filter(Boolean);
      var latest = (a[1].list || []).map(function (b) { return normNovel(b); }).filter(Boolean);
      if (!pop.length && !latest.length) throw new Error("轻小说线路暂不可用");
      return { popular: dedupeItems(pop), latest: dedupeItems(latest), all: dedupeItems(pop.concat(latest)) };
    });
    booksState.promise = p.then(function (d) { booksState.data = d; booksState.promise = null; return d; }, function (e) { booksState.promise = null; throw e; });
    return booksState.promise;
  }
  var searchMem = Object.create(null);
  function searchComics(q) {
    var key = "sc::" + q, hit = cacheGet(key, 300000); if (hit) return Promise.resolve(hit);
    return copyGet("/api/v3/search/comic", { platform: 3, q: q, limit: 18, offset: 0, free_type: 1 }).then(function (res) {
      var out = { list: dedupeItems((res.list || []).map(function (c) { return normComic(c); }).filter(Boolean)), total: Number(res.total || (res.list || []).length) || 0 };
      return cacheSet(key, out);
    });
  }
  function searchNovels(q) {
    var key = "sn::" + q, hit = cacheGet(key, 300000); if (hit) return Promise.resolve(hit);
    return copyGet("/api/v3/search/books", { q: q, q_type: "", limit: 18, offset: 0, platform: 3 }).then(function (res) {
      var out = { list: dedupeItems((res.list || []).map(function (b) { return normNovel(b); }).filter(Boolean)), total: Number(res.total || (res.list || []).length) || 0 };
      return cacheSet(key, out);
    });
  }
  function searchKira(q) {
    q = String(q || "").trim();
    if (!q) return Promise.resolve({ comics: [], novels: [], totalComics: 0, totalNovels: 0 });
    if (searchMem[q] && Date.now() - searchMem[q].t < 300000) return Promise.resolve(searchMem[q].p);
    var p = Promise.all([
      searchComics(q).then(function (x) { return { ok: true, data: x }; }, function (e) { return { ok: false, error: e }; }),
      searchNovels(q).then(function (x) { return { ok: true, data: x }; }, function (e) { return { ok: false, error: e }; })
    ]).then(function (a) {
      return {
        q: q,
        comics: a[0].ok ? a[0].data.list : [],
        novels: a[1].ok ? a[1].data.list : [],
        totalComics: a[0].ok ? a[0].data.total : 0,
        totalNovels: a[1].ok ? a[1].data.total : 0,
        comicError: a[0].ok ? "" : String((a[0].error && a[0].error.message) || a[0].error || "加载失败"),
        novelError: a[1].ok ? "" : String((a[1].error && a[1].error.message) || a[1].error || "加载失败")
      };
    });
    searchMem[q] = { t: Date.now(), p: p };
    return p;
  }

  /* ---------------- 书架 / 历史 / 书签 / 阅读设置 ---------------- */
  var shelf = lsGet("shelf", { comic: {}, novel: {} });
  if (!shelf || typeof shelf !== "object") shelf = { comic: {}, novel: {} };
  if (!shelf.comic || typeof shelf.comic !== "object") shelf.comic = {};
  if (!shelf.novel || typeof shelf.novel !== "object") shelf.novel = {};
  var historyList = lsGet("history", []);
  if (!Array.isArray(historyList)) historyList = [];
  var bookmarks = lsGet("bookmarks", []);
  if (!Array.isArray(bookmarks)) bookmarks = [];
  var readerPrefs = Object.assign({
    mangaMode: "scroll",
    mangaDir: "ltr",
    mangaBg: "theme",
    mangaWidth: "fit",
    novelFont: 18,
    novelLine: 1.85,
    novelPad: 20,
    novelTheme: "paper"
  }, lsGet("reader", {}) || {});

  function shelfSave() { lsSet("shelf", shelf); }
  function shelfKey(item) { return (item && item.kind === "novel" ? "novel" : "comic") + ":" + (item && item.path); }
  function inShelf(item) { return !!(item && shelf[item.kind === "novel" ? "novel" : "comic"] && shelf[item.kind === "novel" ? "novel" : "comic"][item.path]); }
  function toggleShelf(item) {
    if (!item || !item.path) return false;
    var bag = shelf[item.kind === "novel" ? "novel" : "comic"];
    var now;
    if (bag[item.path]) { delete bag[item.path]; now = false; toast("已移出书架"); }
    else {
      bag[item.path] = { kind: item.kind, path: item.path, name: item.name, cover: item.cover, author: item.author || "", ts: Date.now() };
      now = true; toast("已加入书架");
    }
    shelfSave();
    try { document.dispatchEvent(new CustomEvent("slk:shelf", { detail: { item: item, added: now } })); } catch (e) {}
    refreshShelfButtons();
    return now;
  }
  function refreshShelfButtons() {
    var nodes = document.querySelectorAll("[data-slk-shelf]");
    Array.prototype.forEach.call(nodes, function (b) {
      var kind = b.getAttribute("data-slk-shelf-kind"), path = b.getAttribute("data-slk-shelf-path");
      var on = !!(shelf[kind === "novel" ? "novel" : "comic"][path]);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      var label = b.querySelector("span");
      if (label) label.textContent = on ? "已在书架" : "加入书架";
      b.classList.toggle("slk-btn--primary", !on && b.getAttribute("data-slk-primary") === "1");
    });
  }
  function historyAdd(entry) {
    entry.ts = Date.now();
    var idx = historyList.findIndex(function (h) { return h && h.kind === entry.kind && h.path === entry.path; });
    if (idx >= 0) historyList.splice(idx, 1);
    historyList.unshift(entry);
    if (historyList.length > 80) historyList.length = 80;
    lsSet("history", historyList);
  }
  function historyFind(kind, path) {
    for (var i = 0; i < historyList.length; i++) if (historyList[i] && historyList[i].kind === kind && historyList[i].path === path) return historyList[i];
    return null;
  }
  function bookmarkKey(e) { return e.kind === "novel" ? ("novel:" + e.path + ":" + e.volumeId + ":" + e.entryIndex) : ("manga:" + e.path + ":" + e.chapterUuid); }
  function bookmarkFind(e) {
    var key = bookmarkKey(e);
    return bookmarks.find(function (b) { return b && b.key === key; }) || null;
  }
  function toggleBookmark(entry) {
    entry.key = bookmarkKey(entry);
    var idx = bookmarks.findIndex(function (b) { return b && b.key === entry.key; });
    var now;
    if (idx >= 0) { bookmarks.splice(idx, 1); now = false; toast("已取消书签"); }
    else { entry.ts = Date.now(); bookmarks.unshift(entry); if (bookmarks.length > 120) bookmarks.length = 120; now = true; toast("已添加书签"); }
    lsSet("bookmarks", bookmarks);
    return now;
  }
  function prefsSave() { lsSet("reader", readerPrefs); }
  function fmtTime(ts) {
    if (!ts) return "";
    try {
      var d = new Date(ts), now = new Date(), diff = Date.now() - ts;
      if (diff < 60000) return "刚刚";
      if (diff < 3600000) return Math.floor(diff / 60000) + " 分钟前";
      if (diff < 86400000) return Math.floor(diff / 3600000) + " 小时前";
      return (d.getMonth() + 1) + "/" + d.getDate();
    } catch (e) { return ""; }
  }

  /* ---------------- 通用卡片 / 状态 ---------------- */
  function coverNode(item, badgeText, infoText) {
    var box = H("div", { class: "slk-cover" });
    var fallback = function () {
      if (box.querySelector(".slk-coverfallback")) return;
      var img = box.querySelector("img"); if (img) img.remove();
      box.classList.add("is-fallback");
      box.appendChild(H("span", { class: "slk-coverfallback", text: firstChar(item.name) }));
    };
    if (item.cover) {
      var img = H("img", { alt: item.name || "", loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
      img.src = proxy(item.cover);
      img.addEventListener("error", function () { this.remove(); fallback(); });
      box.appendChild(img);
    } else fallback();
    if (badgeText) box.appendChild(H("span", { class: "slk-badge" + (item.kind === "novel" ? " slk-badge--novel" : ""), text: badgeText }));
    if (infoText) box.appendChild(H("span", { class: "slk-coverinfo", text: infoText }));
    return box;
  }
  function itemCard(item, opts) {
    opts = opts || {};
    var sub = item.author || (item.themes && item.themes[0]) || item.lastChapter || (item.kind === "novel" ? "轻小说" : "漫画");
    var card = H("button", { type: "button", class: "slk-card", "aria-label": (item.kind === "novel" ? "轻小说 " : "漫画 ") + item.name },
      coverNode(item, opts.badge || (item.kind === "novel" ? "轻小说" : "漫画"), opts.info || ""),
      H("span", { class: "slk-cardtitle", text: item.name }),
      H("span", { class: "slk-cardsub", text: sub })
    );
    card.addEventListener("click", function () {
      if (item.kind === "novel") openNovelDetail(item); else openComicDetail(item);
    });
    return card;
  }
  function grid(items, opts) {
    var g = H("div", { class: "slk-grid" });
    (items || []).forEach(function (it) { g.appendChild(itemCard(it, opts)); });
    return g;
  }
  function skeletonGrid(n) {
    var g = H("div", { class: "slk-skel" });
    for (var i = 0; i < (n || 6); i++) g.appendChild(H("i"));
    return g;
  }
  function stateBox(text, sub, actions) {
    var box = H("div", { class: "slk-state" }, text ? H("b", { text: text }) : null, sub ? H("small", { text: sub }) : null);
    if (actions && actions.length) {
      var row = H("div", { class: "slk-actions" });
      actions.forEach(function (a) { row.appendChild(a); });
      box.appendChild(row);
    }
    return box;
  }
  function loadingBox(text) { return H("div", { class: "slk-state" }, H("span", { class: "slk-spin" }), H("small", { text: text || "正在加载…" })); }

  /* ---------------- 首页追番面板 ---------------- */
  var homePanel = { mount: null, activeTab: "comic", refs: null };
  function findHub() { return document.getElementById("kiraHub"); }
  function buildHomePanel() {
    var mount = findHub(); if (!mount) return;
    homePanel.mount = mount;
    var tabs = H("div", { class: "slk-hometabs", role: "tablist", "aria-label": "追番分类" });
    var refs = { tabs: tabs, body: null };
    [["comic", "漫画", "book"], ["novel", "轻小说", "bookopen"], ["video", "影视", "film"]].forEach(function (t) {
      var b = H("button", { type: "button", class: "slk-hometab", role: "tab", dataset: { tab: t[0] }, "aria-selected": homePanel.activeTab === t[0] ? "true" : "false" }, ico(t[2]), H("span", { text: t[1] }));
      b.addEventListener("click", function () { homePanel.activeTab = t[0]; paintHomeTabs(); renderHomePanel(); });
      tabs.appendChild(b);
    });
    var input = H("input", { type: "search", placeholder: "搜漫画、轻小说或番名…", "aria-label": "搜索追番书城", autocomplete: "off" });
    var form = H("form", { class: "slk-homesearch", role: "search" }, ico("search"), input,
      H("button", { type: "submit", class: "slk-btn slk-btn--primary slk-btn--sm" }, "搜索"));
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) { input.focus(); return; }
      openKiraApp("home", q);
    });
    var body = H("div", { class: "slk-homebody" });
    refs.body = body;
    var head = H("div", { class: "slk-homehead" },
      H("div", null,
        H("span", { class: "slk-kicker", text: "KIRA · 追番书城" }),
        H("h2", { class: "slk-hometitle" }, "追番、漫画、轻小说，", H("em", { text: "一页读到底" })),
        H("p", { class: "slk-homesub", text: "Kira 漫画与轻小说书库已接入主页面：搜索、书城、书架、历史、章节阅读器与影视入口一起融合进巳泷资源库。" })
      ),
      H("div", { class: "slk-homeacts" },
        btn("进入书城", "slk-btn--primary", function () { openKiraApp("home"); }, "grid"),
        btn("搜索追番", "", function () { openKiraApp("home", input.value.trim()); }, "search")
      )
    );
    var bar = H("div", { class: "slk-homebar" }, tabs, form);
    var panel = H("div", { class: "slk-homepanel" }, head, bar, body);
    mount.replaceChildren(panel);
    homePanel.refs = refs;
    paintHomeTabs();
    renderHomePanel();
  }
  function paintHomeTabs() {
    if (!homePanel.refs) return;
    Array.prototype.forEach.call(homePanel.refs.tabs.children, function (b) {
      b.setAttribute("aria-selected", b.dataset.tab === homePanel.activeTab ? "true" : "false");
    });
  }
  function renderHomePanel() {
    if (!homePanel.refs || !document.contains(homePanel.refs.body)) {
      if (!findHub()) return;
      buildHomePanel(); return;
    }
    var body = homePanel.refs.body;
    body.replaceChildren();
    if (homePanel.activeTab === "video") { body.appendChild(videoPanel(false)); return; }
    var tab = homePanel.activeTab;
    function retry() {
      if (tab === "comic") { homePanel.errComic = ""; homeState.data = null; homeState.promise = null; }
      else { homePanel.errNovel = ""; booksState.data = null; booksState.promise = null; }
      renderHomePanel();
    }
    function paint() {
      if (!document.contains(body) || homePanel.activeTab !== tab) return;
      body.replaceChildren();
      if (tab === "comic") {
        if (homeState.data) {
          var d = homeState.data;
          var hot = (d.hot && d.hot.length ? d.hot : d.all).slice(0, 12);
          var fresh = (d.fresh && d.fresh.length ? d.fresh : d.all).slice(0, 12);
          body.appendChild(H("div", { class: "slk-block" },
            H("div", { class: "slk-blockhead" }, H("h3", { class: "slk-blocktitle" }, ico("spark"), "热门漫画"), H("span", { class: "slk-blocksub", text: "COPY 热榜 · 热辣线路" }),
              H("button", { type: "button", class: "slk-morelink", onclick: function () { openKiraApp("comic"); } }, "进入漫画区", ico("right"))),
            grid(hot)));
          if (fresh.length) body.appendChild(H("div", { class: "slk-block" },
            H("div", { class: "slk-blockhead" }, H("h3", { class: "slk-blocktitle" }, ico("bookopen"), "新番更新"), H("span", { class: "slk-blocksub", text: "最近更新话" })),
            grid(fresh)));
        } else {
          body.appendChild(H("div", { class: "slk-block" }, stateBox("漫画线路还在连接", homePanel.errComic || "首次打开会从 Kira 的 COPY 与热辣线路取回首页封面。", [btn("重试", "slk-btn--sm", retry, "refresh")])));
        }
      } else {
        if (booksState.data) {
          var b = booksState.data;
          body.appendChild(H("div", { class: "slk-block" },
            H("div", { class: "slk-blockhead" }, H("h3", { class: "slk-blocktitle" }, ico("spark"), "热门轻小说"), H("span", { class: "slk-blocksub", text: "按人气排序" }),
              H("button", { type: "button", class: "slk-morelink", onclick: function () { openKiraApp("novel"); } }, "进入轻小说区", ico("right"))),
            grid(b.popular.slice(0, 12))));
          body.appendChild(H("div", { class: "slk-block" },
            H("div", { class: "slk-blockhead" }, H("h3", { class: "slk-blocktitle" }, ico("bookopen"), "最近更新"), H("span", { class: "slk-blocksub", text: "新卷与新章" })),
            grid(b.latest.slice(0, 12))));
        } else {
          body.appendChild(H("div", { class: "slk-block" }, stateBox("轻小说线路还在连接", homePanel.errNovel || "从 COPY 轻小说书库拉取人气与更新书目。", [btn("重试", "slk-btn--sm", retry, "refresh")])));
        }
      }
    }
    var have = tab === "comic" ? homeState.data : booksState.data;
    if (have) { paint(); return; }
    body.appendChild(H("div", { class: "slk-block" }, skeletonGrid(6)));
    var p = tab === "comic" ? loadKiraHome() : loadKiraBooks();
    p.then(function () { paint(); }, function (e) {
      if (tab === "comic") homePanel.errComic = String((e && e.message) || e || "线路暂时不可用");
      else homePanel.errNovel = String((e && e.message) || e || "线路暂时不可用");
      paint();
    });
  }
  function videoPanel(inApp) {
    var input = H("input", { type: "search", placeholder: "输入剧名 / 番名，直达 357 个影视接口", "aria-label": "搜索影视" });
    var form = H("form", { class: "slk-videoform" }, H("div", { class: "slk-field" }, ico("search"), input),
      H("button", { type: "submit", class: "slk-btn slk-btn--primary" }, ico("play"), "搜索影视"));
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (inApp) closeKiraApp();
      openVideoSearch(q);
    });
    var novelInput = H("input", { type: "search", placeholder: "搜小说书源（73 个书源）", "aria-label": "搜索小说书源" });
    var novelForm = H("form", { class: "slk-videoform" }, H("div", { class: "slk-field" }, ico("book"), novelInput),
      H("button", { type: "submit", class: "slk-btn" }, "搜小说书源"));
    novelForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = novelInput.value.trim();
      if (!q) { novelInput.focus(); return; }
      if (inApp) closeKiraApp();
      if (SL.searchView && SL.searchView.show) SL.searchView.show({ q: q, type: "novel" });
    });
    var vCount = (window.SL_MEDIA && SL_MEDIA.counts && SL_MEDIA.counts.video) || 357;
    var nCount = (window.SL_MEDIA && SL_MEDIA.counts && SL_MEDIA.counts.novel) || 73;
    return H("div", { class: "slk-videopanel" },
      H("h3", null, ico("film"), " 影视 · 小说书源融合入口"),
      H("p", { text: "沿用巳泷资源库原有影视乐园与小说书源模块：357 个影视接口直搜、预览刷剧、73 个小说书源，都可以从这里进入，和追番书城共用同一个搜索入口。" }),
      H("div", { class: "slk-videostats" },
        H("span", { class: "slk-pill" }, ico("film"), "影视接口 " + vCount),
        H("span", { class: "slk-pill" }, ico("book"), "小说书源 " + nCount),
        H("span", { class: "slk-pill" }, ico("play"), "预览刷剧")
      ),
      form, novelForm,
      H("div", { class: "slk-actions" },
        btn("打开影视搜索", "slk-btn--sm", function () { if (inApp) closeKiraApp(); openVideoSearch(""); }, "film"),
        btn("打开小说搜索", "slk-btn--sm", function () { if (inApp) closeKiraApp(); if (SL.searchView && SL.searchView.show) SL.searchView.show({ q: "", type: "novel" }); }, "book"),
        btn("追番书城", "slk-btn--sm", function () { if (inApp) { appSetTab("home"); } else openKiraApp("home"); }, "spark"))
    );
  }
  function openVideoSearch(q) {
    if (window.SL_MEDIA && SL_MEDIA.startVideo) {
      if (q) { SL_MEDIA.startVideo(q); return; }
      if (SL.searchView && SL.searchView.show) { SL.searchView.show({ q: "", type: "video" }); return; }
    }
    if (SL.searchView && SL.searchView.show) SL.searchView.show({ q: q || "", type: q ? "video" : "web" });
    else if (SL.actions && SL.actions.run) SL.actions.run("search:web");
  }

  /* ---------------- 全屏追番书城 App ---------------- */
  var appState = { root: null, tab: "home", body: null, searchInput: null, searchQ: "", token: 0, liveTimer: 0, browse: {} };
  function closeKiraApp() {
    if (appState.root) { appState.root.remove(); appState.root = null; appState.body = null; appState.searchInput = null; }
    clearTimeout(appState.liveTimer);
    appState.token++;
    syncLock();
  }
  function openKiraApp(tab, searchQ) {
    closeKiraApp();
    var input = H("input", { type: "search", placeholder: "搜索漫画、轻小说…", "aria-label": "在书城内搜索", autocomplete: "off" });
    var form = H("form", { class: "slk-appsearch", role: "search" }, ico("search"), input,
      H("button", { type: "submit", class: "slk-btn slk-btn--primary slk-btn--sm" }, "搜索"));
    input.addEventListener("input", function () {
      clearTimeout(appState.liveTimer);
      var q = input.value.trim();
      if (!q) return;
      if (q.length < 2) return;
      appState.liveTimer = setTimeout(function () { if (appState.root && input.value.trim() === q) runAppSearch(q); }, 420);
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearTimeout(appState.liveTimer);
      var q = input.value.trim();
      if (!q) { input.focus(); return; }
      runAppSearch(q);
    });
    var tabs = H("nav", { class: "slk-apptabs", role: "tablist", "aria-label": "追番书城导航" });
    [["home", "首页", "home"], ["comic", "漫画", "book"], ["novel", "轻小说", "bookopen"], ["shelf", "书架", "folder"]].forEach(function (t) {
      var b = H("button", { type: "button", class: "slk-apptab", role: "tab", dataset: { tab: t[0] }, "aria-selected": "false" }, ico(t[2]), H("span", { text: t[1] }));
      b.addEventListener("click", function () { clearTimeout(appState.liveTimer); appSetTab(t[0]); });
      tabs.appendChild(b);
    });
    var body = H("main", { class: "slk-appbody" });
    var inner = H("div", { class: "slk-appinner", id: "slkAppInner" });
    body.appendChild(inner);
    var top = H("header", { class: "slk-app__top" },
      H("div", { class: "slk-appbrand" }, H("span", { class: "slk-appmark", text: "K" }), H("div", null, H("b", { text: "追番书城" }), H("small", { text: "漫画 · 轻小说 · 影视" }))),
      form,
      iconBtn("close", "关闭书城", "", function () { closeKiraApp(); })
    );
    var root = H("div", { class: "slk-app", role: "dialog", "aria-modal": "true", "aria-label": "追番书城" }, top, tabs, body);
    appState.root = root; appState.body = inner; appState.searchInput = input; appState.tabs = tabs;
    document.body.appendChild(root);
    syncLock();
    if (searchQ) { input.value = searchQ; runAppSearch(searchQ); }
    else appSetTab(tab || "home");
    setTimeout(function () { if (!searchQ) try { input.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function paintAppTabs() {
    if (!appState.tabs) return;
    Array.prototype.forEach.call(appState.tabs.children, function (b) {
      b.setAttribute("aria-selected", b.dataset.tab === appState.tab ? "true" : "false");
    });
  }
  function appSetTab(tab) {
    appState.tab = tab; appState.searchQ = "";
    paintAppTabs();
    var inner = appState.body; if (!inner) return;
    var token = ++appState.token;
    inner.replaceChildren();
    var body = inner.parentNode; if (body) body.scrollTop = 0;
    if (tab === "home") renderAppHome(inner, token);
    else if (tab === "comic") renderAppBrowse(inner, "comic", token);
    else if (tab === "novel") renderAppBrowse(inner, "novel", token);
    else if (tab === "shelf") renderAppShelf(inner, token);
  }
  function runAppSearch(q) {
    q = String(q || "").trim(); if (!q || !appState.root) return;
    appState.searchQ = q; appState.tab = "";
    paintAppTabs();
    if (appState.searchInput) appState.searchInput.value = q;
    var inner = appState.body; if (!inner) return;
    var token = ++appState.token;
    inner.replaceChildren();
    var body = inner.parentNode; if (body) body.scrollTop = 0;
    var head = H("div", { class: "slk-secthead" },
      H("h3", null, ico("search"), "搜索「" + q + "」"),
      H("small", { text: "同时查找漫画与轻小说" }),
      H("div", { class: "slk-actions" }, btn("回到首页", "slk-btn--sm", function () { appSetTab("home"); }, "home"))
    );
    inner.appendChild(head);
    var status = H("p", { class: "slk-searchbar-tip", text: "正在搜索追番书库…" });
    var box = H("div");
    inner.appendChild(status); inner.appendChild(box);
    box.appendChild(sectionSkeleton("漫画"));
    box.appendChild(sectionSkeleton("轻小说"));
    searchKira(q).then(function (res) {
      if (!appState.root || token !== appState.token) return;
      status.textContent = "漫画 " + res.totalComics + " 部 · 轻小说 " + res.totalNovels + " 部" + (res.comicError || res.novelError ? "（部分线路异常）" : "");
      box.replaceChildren();
      var cHead = H("div", { class: "slk-secthead" }, H("h3", null, ico("book"), "漫画"), H("small", { text: res.totalComics ? ("找到 " + res.totalComics + " 部") : "" }),
        H("div", { class: "slk-actions" }, btn("只看漫画", "slk-btn--sm", function () { appSetTab("comic"); }, "right")));
      var cSec = H("section", { class: "slk-sect" }, cHead);
      if (res.comicError && !res.comics.length) cSec.appendChild(stateBox("漫画搜索暂时失败", res.comicError, [btn("重试", "slk-btn--sm", function () { runAppSearch(q); }, "refresh")]));
      else if (!res.comics.length) cSec.appendChild(stateBox("没有找到相关漫画", "换个关键词，或去漫画区按人气/更新浏览。", [btn("去漫画区", "slk-btn--sm", function () { appSetTab("comic"); }, "book")]));
      else cSec.appendChild(grid(res.comics.slice(0, 18)));
      box.appendChild(cSec);
      var nHead = H("div", { class: "slk-secthead" }, H("h3", null, ico("bookopen"), "轻小说"), H("small", { text: res.totalNovels ? ("找到 " + res.totalNovels + " 部") : "" }));
      var nSec = H("section", { class: "slk-sect" }, nHead);
      if (res.novelError && !res.novels.length) nSec.appendChild(stateBox("轻小说搜索暂时失败", res.novelError, [btn("重试", "slk-btn--sm", function () { runAppSearch(q); }, "refresh")]));
      else if (!res.novels.length) nSec.appendChild(stateBox("没有找到相关轻小说", "换个关键词试试。"));
      else nSec.appendChild(grid(res.novels.slice(0, 18)));
      box.appendChild(nSec);
      var vSec = H("section", { class: "slk-sect" },
        H("div", { class: "slk-secthead" }, H("h3", null, ico("film"), "影视"), H("small", { text: "357 个影视接口" })),
        H("div", { class: "slk-actions" },
          btn("在影视乐园搜索「" + q + "」", "slk-btn--primary slk-btn--sm", function () { closeKiraApp(); openVideoSearch(q); }, "play"),
          btn("搜 73 个小说书源", "slk-btn--sm", function () { closeKiraApp(); if (SL.searchView && SL.searchView.show) SL.searchView.show({ q: q, type: "novel" }); }, "book"))
      );
      box.appendChild(vSec);
    });
  }
  function sectionSkeleton(title) {
    return H("section", { class: "slk-sect" }, H("div", { class: "slk-secthead" }, H("h3", null, title)), skeletonGrid(6));
  }
  function renderAppHome(inner, token) {
    var hero = H("section", { class: "slk-hero" },
      H("div", null,
        H("span", { class: "slk-kicker", text: "KIRA LIBRARY" }),
        H("h2", { text: "把追番、漫画与轻小说，装进同一个书城。" }),
        H("p", { text: "沿用 Kira 的漫画、轻小说公开线路，保留首页推荐、分类浏览、搜索、书架、阅读进度与阅读设置；不用离开巳泷资源库，就能接着看下一话。" }),
        H("div", { class: "slk-actions" },
          btn("浏览漫画", "slk-btn--primary slk-btn--sm", function () { appSetTab("comic"); }, "book"),
          btn("浏览轻小说", "slk-btn--sm", function () { appSetTab("novel"); }, "bookopen"),
          btn("我的书架", "slk-btn--sm", function () { appSetTab("shelf"); }, "folder")
        )
      ),
      H("div", { class: "slk-heroside" },
        H("div", { class: "slk-herostatgrid" },
          H("div", { class: "slk-herostat" }, H("b", { id: "slkStatComic", text: "…" }), H("span", { text: "热门漫画" })),
          H("div", { class: "slk-herostat" }, H("b", { id: "slkStatBook", text: "…" }), H("span", { text: "轻小说" })),
          H("div", { class: "slk-herostat" }, H("b", { text: String((window.SL_MEDIA && SL_MEDIA.counts && SL_MEDIA.counts.video) || 357) }), H("span", { text: "影视接口" })),
          H("div", { class: "slk-herostat" }, H("b", { text: String((window.SL_MEDIA && SL_MEDIA.counts && SL_MEDIA.counts.novel) || 73) }), H("span", { text: "小说书源" }))
        )
      )
    );
    inner.appendChild(hero);
    var loading = H("div", { class: "slk-sect" }, loadingBox("正在从 Kira 线路取回首页…"));
    inner.appendChild(loading);
    Promise.all([loadKiraHome().then(function (d) { return { ok: true, d: d }; }, function (e) { return { ok: false, e: e }; }), loadKiraBooks().then(function (d) { return { ok: true, d: d }; }, function (e) { return { ok: false, e: e }; })]).then(function (arr) {
      if (!appState.root || token !== appState.token || appState.tab !== "home") return;
      var hd = arr[0].ok ? arr[0].d : null, bd = arr[1].ok ? arr[1].d : null;
      var sc = document.getElementById("slkStatComic"), sb = document.getElementById("slkStatBook");
      if (sc) sc.textContent = hd ? String(hd.all.length) : "—";
      if (sb) sb.textContent = bd ? String(bd.all.length) : "—";
      loading.remove();
      if (hd) {
        var rec = (hd.hot && hd.hot.length ? hd.hot : hd.all).slice(0, 12);
        inner.appendChild(H("section", { class: "slk-sect" },
          H("div", { class: "slk-secthead" }, H("h3", null, ico("spark"), "热门漫画"), H("small", { text: "COPY 热门 · 最近更新" }),
            H("div", { class: "slk-actions" }, btn("更多漫画", "slk-btn--sm", function () { appSetTab("comic"); }, "right"))),
          grid(rec)));
        var fresh = (hd.fresh && hd.fresh.length ? hd.fresh : []).slice(0, 12);
        if (fresh.length) inner.appendChild(H("section", { class: "slk-sect" },
          H("div", { class: "slk-secthead" }, H("h3", null, ico("bookopen"), "新番更新"), H("small", { text: "新话更新中" })),
          grid(fresh)));
      } else {
        inner.appendChild(H("section", { class: "slk-sect" }, stateBox("漫画线路暂时不可用", "可以稍后重试，或直接使用搜索框。", [btn("重试", "slk-btn--sm", function () { homeState.data = null; homeState.promise = null; renderAppHome(inner, token); }, "refresh")])));
      }
      if (bd) {
        inner.appendChild(H("section", { class: "slk-sect" },
          H("div", { class: "slk-secthead" }, H("h3", null, ico("bookopen"), "轻小说"), H("small", { text: "人气与更新" }),
            H("div", { class: "slk-actions" }, btn("更多轻小说", "slk-btn--sm", function () { appSetTab("novel"); }, "right"))),
          grid(bd.popular.slice(0, 12))));
      } else {
        inner.appendChild(H("section", { class: "slk-sect" }, stateBox("轻小说线路暂时不可用", "再试一次，或搜索漫画与影视。", [btn("重试", "slk-btn--sm", function () { booksState.data = null; booksState.promise = null; renderAppHome(inner, token); }, "refresh")])));
      }
      inner.appendChild(H("section", { class: "slk-sect" },
        H("div", { class: "slk-secthead" }, H("h3", null, ico("film"), "影视 · 小说书源")),
        videoPanel(true)));
    });
  }
  function browseState(kind) {
    if (!appState.browse[kind]) appState.browse[kind] = { order: "-popular", items: [], total: 0, loading: false, done: false, error: "" };
    return appState.browse[kind];
  }
  var BROWSE_ORDERS = {
    comic: [
      { id: "-popular", name: "人气热门" },
      { id: "-datetime_updated", name: "最近更新" },
      { id: "finish", name: "已完结", top: "finish", ordering: "-datetime_updated" }
    ],
    novel: [
      { id: "-popular", name: "人气热门" },
      { id: "-datetime_updated", name: "最近更新" }
    ]
  };
  function renderAppBrowse(inner, kind, token) {
    var st = browseState(kind);
    var isNovel = kind === "novel";
    var title = isNovel ? "轻小说书库" : "漫画书库";
    var root = H("section");
    var head = H("div", { class: "slk-secthead" },
      H("h3", null, ico(isNovel ? "bookopen" : "book"), title),
      H("small", { id: "slkBbCount", text: st.total ? ("共 " + st.total + " 部") : "按线路排序浏览" })
    );
    var chips = H("div", { class: "slk-chips", role: "group", "aria-label": "排序方式" });
    var gridBox = H("div");
    var moreBox = H("div", { class: "slk-loadmore" });
    root.appendChild(head); root.appendChild(chips); root.appendChild(gridBox); root.appendChild(moreBox);
    inner.appendChild(root);
    function paintChips() {
      chips.replaceChildren();
      BROWSE_ORDERS[kind].forEach(function (o) {
        var b = H("button", { type: "button", class: "slk-chip", "aria-pressed": st.order === o.id ? "true" : "false" }, o.name);
        b.addEventListener("click", function () {
          if (st.order === o.id) return;
          st.order = o.id; st.items = []; st.total = 0; st.done = false; st.error = ""; st.offset = 0;
          paintChips(); gridBox.replaceChildren(skeletonGrid(8)); moreBox.replaceChildren();
          loadPage(true);
        });
        chips.appendChild(b);
      });
    }
    function currentOrder() { return BROWSE_ORDERS[kind].find(function (o) { return o.id === st.order; }) || BROWSE_ORDERS[kind][0]; }
    function loadPage(reset) {
      if (st.loading) return;
      st.loading = true;
      if (reset) st.offset = 0;
      var order = currentOrder();
      var offset = st.offset || 0;
      var params = isNovel
        ? { ordering: order.id, limit: 24, offset: offset, platform: 3 }
        : { free_type: 1, limit: 24, offset: offset, ordering: order.ordering || order.id, platform: 3 };
      if (order.top) params.top = order.top;
      var path = isNovel ? "/api/v3/books" : "/api/v3/comics";
      var req = copyGet(path, params);
      req.then(function (res) {
        st.loading = false;
        if (!appState.root || token !== appState.token || appState.tab !== kind) return;
        var list = (res.list || []).map(function (x) { return isNovel ? normNovel(x) : normComic(x); }).filter(Boolean);
        list = dedupeItems(list);
        if (reset) { st.items = []; gridBox.replaceChildren(); }
        st.items = st.items.concat(list);
        st.total = Number(res.total || st.items.length) || st.items.length;
        st.offset = offset + list.length;
        st.done = !list.length || st.items.length >= st.total;
        st.error = "";
        var countEl = head.querySelector("#slkBbCount"); if (countEl) countEl.textContent = "共 " + st.total + " 部 · 已加载 " + st.items.length;
        gridBox.replaceChildren();
        if (!st.items.length) gridBox.appendChild(stateBox("没有找到作品", "换一个排序方式再试。"));
        else gridBox.appendChild(grid(st.items));
        moreBox.replaceChildren();
        if (st.done) { if (st.items.length) moreBox.appendChild(H("span", { class: "slk-blocksub", text: "已经到底了" })); }
        else {
          var more = btn("加载更多", "slk-btn--primary", function () { more.remove(); st.loading = false; loadPage(false); }, "download");
          moreBox.appendChild(more);
        }
      }, function (e) {
        st.loading = false;
        if (!appState.root || token !== appState.token || appState.tab !== kind) return;
        st.error = String((e && e.message) || e || "加载失败");
        if (!st.items.length) gridBox.replaceChildren(stateBox("线路暂时不可用", st.error, [btn("重试", "slk-btn--sm", function () { gridBox.replaceChildren(skeletonGrid(8)); st.error = ""; loadPage(true); }, "refresh")]));
        else toast("加载更多失败：" + st.error);
      });
    }
    paintChips();
    if (st.items.length && st.order && st.items.length >= (st.offset || 0)) {
      gridBox.appendChild(grid(st.items));
      var countEl = head.querySelector("#slkBbCount"); if (countEl) countEl.textContent = "共 " + st.total + " 部 · 已加载 " + st.items.length;
      if (st.done) moreBox.appendChild(H("span", { class: "slk-blocksub", text: "已经到底了" }));
      else moreBox.appendChild(btn("加载更多", "slk-btn--primary", function () { st.loading = false; loadPage(false); }, "download"));
    } else {
      gridBox.replaceChildren(skeletonGrid(8));
      loadPage(true);
    }
  }
  function renderAppShelf(inner, token) {
    var sec = H("section");
    var head = H("div", { class: "slk-secthead" }, H("h3", null, ico("folder"), "我的书架"), H("small", { text: "漫画、轻小说、历史与书签" }),
      H("div", { class: "slk-actions" },
        btn("看漫画", "slk-btn--sm", function () { appSetTab("comic"); }, "book"),
        btn("看轻小说", "slk-btn--sm", function () { appSetTab("novel"); }, "bookopen")));
    sec.appendChild(head);
    var comics = Object.keys(shelf.comic).map(function (k) { return shelf.comic[k]; }).sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    var novels = Object.keys(shelf.novel).map(function (k) { return shelf.novel[k]; }).sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    sec.appendChild(H("div", { class: "slk-secthead" }, H("h3", null, ico("book"), "收藏漫画"), H("small", { text: comics.length ? comics.length + " 部" : "" })));
    sec.appendChild(comics.length ? grid(comics) : stateBox("还没有收藏漫画", "在漫画详情页点「加入书架」，之后就能从这里继续看。", [btn("去逛漫画", "slk-btn--sm", function () { appSetTab("comic"); }, "book")]));
    sec.appendChild(H("div", { class: "slk-secthead", style: "margin-top:22px" }, H("h3", null, ico("bookopen"), "收藏轻小说"), H("small", { text: novels.length ? novels.length + " 部" : "" })));
    sec.appendChild(novels.length ? grid(novels) : stateBox("还没有收藏轻小说", "在轻小说详情页点「加入书架」，下次打开就能接着读。", [btn("去逛轻小说", "slk-btn--sm", function () { appSetTab("novel"); }, "bookopen")]));
    var histHead = H("div", { class: "slk-secthead", style: "margin-top:22px" },
      H("h3", null, ico("clock"), "阅读历史"),
      H("small", { text: historyList.length ? historyList.length + " 条" : "" }),
      historyList.length ? H("div", { class: "slk-actions" }, btn("清空历史", "slk-btn--sm", function () { historyList.length = 0; lsSet("history", historyList); if (appState.tab === "shelf") renderAppShelf(inner, token); }, "close")) : null
    );
    sec.appendChild(histHead);
    sec.appendChild(historyList.length ? historyRows() : stateBox("还没有阅读记录", "打开任意漫画或轻小说阅读后，进度会自动保存在这里。"));
    var bmHead = H("div", { class: "slk-secthead", style: "margin-top:22px" }, H("h3", null, ico("star"), "书签"), H("small", { text: bookmarks.length ? bookmarks.length + " 个" : "" }));
    sec.appendChild(bmHead);
    sec.appendChild(bookmarks.length ? bookmarkRows() : stateBox("还没有书签", "阅读时点右上角「书签」就能记住当前话。"));
    inner.appendChild(sec);
  }
  function miniRow(iconName, title, sub, onOpen, onRemove) {
    var row = H("div", { class: "slk-card", style: "flex-direction:row;align-items:center;gap:10px;padding:10px;border:1px solid var(--line);border-radius:12px;background:var(--surface)" },
      H("span", { class: "slk-pill" }, ico(iconName), title.split(" ")[0]),
      H("div", { style: "flex:1;min-width:0" }, H("b", { style: "display:block;font-size:.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis", text: title }), H("small", { style: "display:block;font-size:.7rem;color:var(--text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis", text: sub })),
      btn("继续", "slk-btn--sm slk-btn--primary", onOpen, "play"),
      onRemove ? iconBtn("close", "移除", "slk-btn--sm", onRemove) : null
    );
    row.style.cursor = "default";
    row.addEventListener("click", function (e) { if (e.target.closest("button")) return; onOpen(); });
    return row;
  }
  function historyRows() {
    var box = H("div", { style: "display:grid;gap:8px" });
    historyList.slice(0, 30).forEach(function (h) {
      if (!h) return;
      var sub = (h.kind === "novel" ? ("轻小说 · " + (h.volumeName || "正文") + " · " + (h.entryName || "")) : ("漫画 · " + (h.chapterName || ""))) + (h.ts ? " · " + fmtTime(h.ts) : "");
      box.appendChild(miniRow(h.kind === "novel" ? "bookopen" : "book", "继续阅读 " + (h.name || ""), sub, function () {
        closeKiraApp();
        resumeHistory(h);
      }));
    });
    return box;
  }
  function bookmarkRows() {
    var box = H("div", { style: "display:grid;gap:8px" });
    bookmarks.slice(0, 40).forEach(function (b) {
      if (!b) return;
      var sub = (b.kind === "novel" ? ("轻小说 · " + (b.volumeName || "") + " · " + (b.entryName || "")) : ("漫画 · " + (b.chapterName || ""))) + (b.ts ? " · " + fmtTime(b.ts) : "");
      box.appendChild(miniRow("star", b.name || "书签", sub, function () {
        closeKiraApp();
        resumeBookmark(b);
      }, function () {
        var idx = bookmarks.findIndex(function (x) { return x && x.key === b.key; });
        if (idx >= 0) bookmarks.splice(idx, 1);
        lsSet("bookmarks", bookmarks);
        if (appState.tab === "shelf" && appState.root) appSetTab("shelf");
      }));
    });
    return box;
  }
  function resumeHistory(h) {
    if (!h) return;
    if (h.kind === "novel") openNovelDetail(h, { autoRead: { volumeId: h.volumeId, entryIndex: h.entryIndex } });
    else openComicDetail(h, { autoRead: { chapterUuid: h.chapterUuid, chapterIndex: h.chapterIndex } });
  }
  function resumeBookmark(b) {
    if (!b) return;
    if (b.kind === "novel") openNovelDetail(b, { autoRead: { volumeId: b.volumeId, entryIndex: b.entryIndex } });
    else openComicDetail(b, { autoRead: { chapterUuid: b.chapterUuid, chapterIndex: b.chapterIndex } });
  }

  /* ---------------- 漫画详情 ---------------- */
  function closeDetail(root) {
    if (!root) return;
    if (root.parentNode) root.remove();
    syncLock();
  }
  function loadAllChapters(path) {
    var all = [], offset = 0, guard = 0;
    function page() {
      return hotGet("/api/v3/comic/" + encodeURIComponent(path) + "/group/default/chapters", { limit: 100, offset: offset, platform: 3 }).then(function (res) {
        var list = Array.isArray(res.list) ? res.list : [];
        all = all.concat(list);
        var total = Number(res.total || all.length) || all.length;
        offset += list.length; guard++;
        if (offset < total && list.length && guard < 12) return page();
        return all;
      });
    }
    return page().then(function (list) {
      return list.map(function (c) { return { uuid: String(c.uuid || ""), name: cleanName(c.name || "未命名话"), index: Number(c.index || 0), ordered: Number(c.ordered || 0), size: Number(c.size || 0) }; }).filter(function (c) { return c.uuid; }).sort(function (a, b) { return (a.index - b.index) || (a.ordered - b.ordered); });
    });
  }
  function detailShell(kind, item) {
    var root = H("div", { class: "slk-detail", role: "dialog", "aria-modal": "true", "aria-label": (kind === "novel" ? "轻小说详情" : "漫画详情") });
    var box = H("div", { class: "slk-detailbox" });
    root.appendChild(box);
    root.addEventListener("click", function (e) { if (e.target === root) closeDetail(root); });
    var closeBtn = iconBtn("close", "关闭详情", "slk-btn--sm", function () { closeDetail(root); });
    var top = H("div", { class: "slk-detailtop" }, H("b", { text: kind === "novel" ? "轻小说详情" : "漫画详情" }), closeBtn);
    var content = H("div");
    box.appendChild(top); box.appendChild(content);
    document.body.appendChild(root); syncLock();
    return { root: root, box: box, content: content };
  }
  function detailMetaBlock(item, extra) {
    var cover = H("div", { class: "slk-detailcover" });
    if (item.cover) {
      var img = H("img", { alt: item.name, referrerpolicy: "no-referrer" }); img.src = proxy(item.cover);
      img.addEventListener("error", function () { this.remove(); cover.appendChild(H("div", { class: "slk-coverfallback", style: "height:100%;display:grid;place-items:center", text: firstChar(item.name) })); });
      cover.appendChild(img);
    } else cover.appendChild(H("div", { class: "slk-coverfallback", style: "height:100%;display:grid;place-items:center", text: firstChar(item.name) }));
    var tags = H("div", { class: "slk-detailtags" });
    (item.themes || []).slice(0, 8).forEach(function (t) { tags.appendChild(H("span", { class: "slk-tag", text: t })); });
    if (item.status) tags.appendChild(H("span", { class: "slk-tag", text: item.status }));
    if (extra && extra.region) tags.appendChild(H("span", { class: "slk-tag", text: extra.region }));
    var metaBits = [];
    if (item.author) metaBits.push("作者：" + item.author);
    if (extra && extra.lastChapter) metaBits.push("最新：" + extra.lastChapter);
    if (item.updated) metaBits.push("更新：" + item.updated);
    var info = H("div", { class: "slk-detailinfo" },
      H("h3", { text: item.name }),
      metaBits.length ? H("div", { class: "slk-detailmeta", text: metaBits.join(" · ") }) : null,
      tags.children.length ? tags : null,
      item.brief ? H("p", { class: "slk-brief", text: item.brief }) : H("p", { class: "slk-brief", text: "暂无简介。" })
    );
    return { cover: cover, info: info };
  }
  function openComicDetail(item, opts) {
    opts = opts || {};
    var path = item && item.path; if (!path) return;
    var sh = detailShell("comic", item);
    sh.content.appendChild(loadingBox("正在获取漫画详情与章节…"));
    var cancelled = false;
    Promise.all([
      hotGet("/api/v3/comic2/" + encodeURIComponent(path), { platform: 3 }).catch(function () { return null; }),
      loadAllChapters(path).catch(function (e) { return { __error: String((e && e.message) || e || "章节加载失败") }; })
    ]).then(function (arr) {
      if (cancelled || !document.contains(sh.root)) return;
      var detailRaw = arr[0], chaptersRaw = arr[1];
      var comic = (detailRaw && detailRaw.comic) ? normComic(detailRaw.comic) : null;
      var merged = Object.assign({}, item, comic || {});
      if (!merged.name) merged.name = item.name || "未命名漫画";
      var chapters = Array.isArray(chaptersRaw) ? chaptersRaw : [];
      var chapErr = chaptersRaw && chaptersRaw.__error ? chaptersRaw.__error : "";
      sh.root.setAttribute("aria-label", "漫画详情：" + merged.name);
      var block = detailMetaBlock(merged, merged);
      var hist = historyFind("comic", path);
      var startIdx = 0, startLabel = "从第一话开始";
      if (hist && chapters.length) {
        var hi = chapters.findIndex(function (c) { return c.uuid === hist.chapterUuid; });
        if (hi < 0 && hist.chapterIndex != null) hi = chapters.findIndex(function (c) { return c.index === Number(hist.chapterIndex); });
        if (hi >= 0) { startIdx = hi; startLabel = "继续阅读 · " + (chapters[hi].name || ("第" + (hi + 1) + "话")); }
      }
      var readBtn = btn(startLabel, "slk-btn--primary", function () {
        if (!chapters.length) { toast("当前线路没有可用章节"); return; }
        openMangaReader(merged, chapters, startIdx);
      }, "play");
      if (!chapters.length) readBtn.disabled = true;
      var shelfBtn = btn(inShelf(merged) ? "已在书架" : "加入书架", "", function () { toggleShelf(merged); refreshShelfButtons(); }, "folder");
      shelfBtn.setAttribute("data-slk-shelf", "1"); shelfBtn.setAttribute("data-slk-shelf-kind", "comic"); shelfBtn.setAttribute("data-slk-shelf-path", path); shelfBtn.setAttribute("data-slk-primary", "1");
      if (inShelf(merged)) shelfBtn.classList.add("slk-btn--primary");
      var refreshBtn = iconBtn("refresh", "刷新", "slk-btn--sm", function () { closeDetail(sh.root); openComicDetail(item, opts); });
      block.info.appendChild(H("div", { class: "slk-detailact" }, readBtn, shelfBtn, refreshBtn));
      sh.content.replaceChildren(H("div", { class: "slk-detailmain" }, block.cover, block.info));
      var chapBox = H("div", { class: "slk-chapterbox" });
      var cHead = H("div", { class: "slk-chapterboxhead" }, H("b", { text: "章节列表" }), H("small", { style: "font-size:.72rem;color:var(--text-3)", text: chapters.length ? ("共 " + chapters.length + " 话") : "" }));
      var filter = H("input", { class: "slk-sheetfilter", type: "search", placeholder: "筛选章节，如 第 12 话", style: "margin:0;flex:0 1 200px;margin-left:auto" });
      cHead.appendChild(filter);
      chapBox.appendChild(cHead);
      if (!chapters.length) {
        chapBox.appendChild(stateBox(chapErr ? "章节加载失败" : "暂无可读章节", chapErr || "热辣线路未返回该作品的章节，可能已下架或仅在 COPY 主站提供；可以稍后重试。", [btn("重试获取", "slk-btn--sm", function () { closeDetail(sh.root); openComicDetail(item, opts); }, "refresh")]));
      } else {
        var cg = H("div", { class: "slk-chaptergrid" });
        chapters.forEach(function (c, i) {
          var cb = H("button", { type: "button", class: "slk-chapterbtn" + (c.uuid === (hist && hist.chapterUuid) ? " is-on" : ""), title: c.name },
            H("span", { text: c.name || ("第" + (i + 1) + "话") }),
            c.size ? H("small", { text: c.size + "P" }) : null);
          cb.addEventListener("click", function () { startIdx = i; openMangaReader(merged, chapters, i); });
          cg.appendChild(cb);
        });
        chapBox.appendChild(cg);
        filter.addEventListener("input", function () {
          var q = filter.value.trim().toLowerCase();
          Array.prototype.forEach.call(cg.children, function (b) { b.hidden = !!q && String(b.getAttribute("title") || "").toLowerCase().indexOf(q) < 0 && String(b.textContent || "").toLowerCase().indexOf(q) < 0; });
        });
      }
      sh.content.appendChild(chapBox);
      if (opts.autoRead) {
        var target = -1;
        if (opts.autoRead.chapterUuid) target = chapters.findIndex(function (c) { return c.uuid === opts.autoRead.chapterUuid; });
        if (target < 0 && opts.autoRead.chapterIndex != null) target = chapters.findIndex(function (c) { return c.index === Number(opts.autoRead.chapterIndex); });
        if (target < 0) target = 0;
        if (chapters.length) {
          // 自动继续阅读时不再保留空白详情在上层
          openMangaReader(merged, chapters, target);
        }
      }
    });
    sh.root.__cancel = function () { cancelled = true; };
  }

  /* ---------------- 漫画阅读器 ---------------- */
  function closeReader(root) {
    if (root && root.parentNode) root.remove();
    var rr = document.querySelector(".slk-sheet"); if (rr) rr.remove();
    syncLock();
  }
  function openSheet(title, buildBody) {
    var old = document.querySelector(".slk-sheet"); if (old) old.remove();
    var sheet = H("div", { class: "slk-sheet", role: "dialog", "aria-modal": "true", "aria-label": title });
    var closeBtn = iconBtn("close", "关闭", "slk-btn--sm", function () { sheet.remove(); });
    var body = H("div", { class: "slk-sheetbody" });
    var box = H("div", { class: "slk-sheetbox" }, H("div", { class: "slk-sheethead" }, H("b", { text: title }), closeBtn), body);
    sheet.appendChild(box);
    sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.remove(); });
    document.body.appendChild(sheet);
    buildBody(body, function () { sheet.remove(); });
    return sheet;
  }
  function applyReaderBg(root, which) {
    if (which === "black") root.setAttribute("data-bg", "black");
    else if (which === "paper") root.setAttribute("data-bg", "paper");
    else root.removeAttribute("data-bg");
  }
  var mangaState = null;
  function openMangaReader(comic, chapters, startIdx) {
    if (!comic || !chapters || !chapters.length) return;
    var old = document.querySelector(".slk-reader--manga"); if (old) old.remove();
    var st = { comic: comic, chapters: chapters, idx: clamp(startIdx || 0, 0, chapters.length - 1), images: [], page: 0, token: 0, pref: readerPrefs, root: null, stage: null, titleEl: null, subEl: null, posEl: null, prevBtn: null, nextBtn: null, bookmarkBtn: null };
    mangaState = st;
    var root = H("div", { class: "slk-reader slk-reader--manga", role: "dialog", "aria-modal": "true", "aria-label": "漫画阅读器" });
    applyReaderBg(root, readerPrefs.mangaBg);
    var titleEl = H("b", { text: comic.name });
    var subEl = H("small", { text: "" });
    var backBtn = iconBtn("left", "返回", "", function () { closeReader(root); mangaState = null; });
    var dirBtn = iconBtn("list", "目录", "", function () { openMangaDirSheet(st); });
    var setBtn = iconBtn("sliders", "阅读设置", "", function () { openMangaSettingsSheet(st); });
    var bmBtn = btn("书签", "slk-btn--sm", function () { toggleMangaBookmark(st); }, "star");
    var top = H("div", { class: "slk-reader__top" }, backBtn, H("div", { class: "slk-reader__title" }, titleEl, subEl), dirBtn, setBtn, bmBtn);
    var stage = H("div", { class: "slk-reader__stage", tabindex: "0" });
    var prevBtn = btn("上一话", "slk-btn--sm", function () { mangaChapterGo(st, -1); }, "left");
    var nextBtn = btn("下一话", "slk-btn--sm", function () { mangaChapterGo(st, 1); }, null);
    nextBtn.appendChild(ico("right"));
    var posEl = H("span", { class: "slk-reader__pos", text: "" });
    var bottom = H("div", { class: "slk-reader__bottom" }, prevBtn, posEl, nextBtn);
    root.appendChild(top); root.appendChild(stage); root.appendChild(bottom);
    document.body.appendChild(root);
    st.root = root; st.stage = stage; st.titleEl = titleEl; st.subEl = subEl; st.posEl = posEl; st.prevBtn = prevBtn; st.nextBtn = nextBtn; st.bookmarkBtn = bmBtn;
    syncLock();
    stage.addEventListener("keydown", function (e) {
      if (st.pref.mangaMode !== "paged") return;
      if (e.key === "ArrowRight") { e.preventDefault(); mangaPageGo(st, st.pref.mangaDir === "rtl" ? -1 : 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); mangaPageGo(st, st.pref.mangaDir === "rtl" ? 1 : -1); }
    });
    mangaLoadChapter(st, st.idx);
    setTimeout(function () { try { stage.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function chapterCacheKey(path, uuid) { return "chimg::" + path + "::" + uuid; }
  function mangaLoadChapter(st, idx, opts) {
    idx = clamp(idx, 0, st.chapters.length - 1);
    opts = opts || {};
    st.idx = idx; st.page = 0; st.images = [];
    var ch = st.chapters[idx];
    st.subEl.textContent = (ch.name || ("第" + (idx + 1) + "话")) + " · " + (idx + 1) + "/" + st.chapters.length;
    st.prevBtn.disabled = idx <= 0;
    st.nextBtn.disabled = idx >= st.chapters.length - 1;
    st.posEl.textContent = ch.name || ("第" + (idx + 1) + "话");
    updateMangaBookmarkBtn(st);
    st.stage.replaceChildren(loadingBox("正在加载本话图片…"));
    var tok = ++st.token;
    var key = chapterCacheKey(st.comic.path, ch.uuid);
    var hit = cacheGet(key, 1800000);
    if (hit && hit.length) {
      st.images = hit; if (opts.last) st.page = hit.length - 1; renderMangaStage(st); recordMangaHistory(st); return;
    }
    hotGet("/api/v3/comic/" + encodeURIComponent(st.comic.path) + "/chapter/" + encodeURIComponent(ch.uuid), { platform: 3 }).then(function (res) {
      if (!mangaState || mangaState !== st || tok !== st.token || !document.contains(st.root)) return;
      var c = res && res.chapter ? res.chapter : (res || {});
      var urls = (Array.isArray(c.contents) ? c.contents : []).map(function (x) { return x && x.url ? String(x.url) : ""; }).filter(Boolean);
      if (!urls.length) throw new Error("本话没有可用图片");
      cacheSet(key, urls);
      st.images = urls; if (opts.last) st.page = urls.length - 1;
      renderMangaStage(st);
      recordMangaHistory(st);
    }).catch(function (e) {
      if (!mangaState || mangaState !== st || tok !== st.token || !document.contains(st.root)) return;
      st.stage.replaceChildren(stateBox("本话加载失败", String((e && e.message) || e || "线路异常"), [btn("重试", "slk-btn--sm", function () { mangaLoadChapter(st, st.idx); }, "refresh"), btn("上一话", "slk-btn--sm", function () { mangaChapterGo(st, -1); }, "left"), btn("下一话", "slk-btn--sm", function () { mangaChapterGo(st, 1); }, "right")]));
    });
  }
  function recordMangaHistory(st) {
    var ch = st.chapters[st.idx];
    historyAdd({ kind: "comic", path: st.comic.path, name: st.comic.name, cover: st.comic.cover, chapterUuid: ch.uuid, chapterName: ch.name || ("第" + (st.idx + 1) + "话"), chapterIndex: ch.index, idx: st.idx });
    updateMangaBookmarkBtn(st);
  }
  function mangaBookmarkEntry(st) {
    var ch = st.chapters[st.idx];
    return { kind: "manga", path: st.comic.path, name: st.comic.name, cover: st.comic.cover, chapterUuid: ch.uuid, chapterName: ch.name || ("第" + (st.idx + 1) + "话"), chapterIndex: ch.index, idx: st.idx };
  }
  function updateMangaBookmarkBtn(st) {
    if (!st.bookmarkBtn) return;
    var on = !!bookmarkFind(mangaBookmarkEntry(st));
    st.bookmarkBtn.setAttribute("aria-pressed", on ? "true" : "false");
    var span = st.bookmarkBtn.querySelector("span"); if (span) span.textContent = on ? "已存书签" : "书签";
    st.bookmarkBtn.classList.toggle("slk-btn--primary", on);
  }
  function toggleMangaBookmark(st) { toggleBookmark(mangaBookmarkEntry(st)); updateMangaBookmarkBtn(st); }
  function renderMangaStage(st) {
    var stage = st.stage, images = st.images;
    if (!images.length) return;
    if (st.pref.mangaMode === "paged") {
      stage.classList.add("is-paged");
      renderMangaPaged(st);
    } else {
      stage.classList.remove("is-paged");
      var wrap = H("div", { class: "slk-manga-scroll", dataset: { width: st.pref.mangaWidth || "fit" } });
      images.forEach(function (u, i) {
        var img = H("img", { alt: "第 " + (i + 1) + " 页", loading: i < 2 ? "eager" : "lazy", decoding: "async", referrerpolicy: "no-referrer" });
        img.src = proxy(u);
        img.addEventListener("error", function () {
          if (this.parentNode) {
            var lock = H("div", { class: "slk-imglock", text: "第 " + (i + 1) + " 页加载失败，点这里重试" });
            lock.addEventListener("click", function () { var ni = H("img", { alt: "第 " + (i + 1) + " 页", referrerpolicy: "no-referrer" }); ni.src = proxy(u); lock.replaceWith(ni); });
            this.replaceWith(lock);
          }
        });
        wrap.appendChild(img);
      });
      var end = H("div", { class: "slk-novelend" }, "本话完" + (st.idx < st.chapters.length - 1 ? " · 下一话：" + st.chapters[st.idx + 1].name : " · 已是最后一话"));
      if (st.idx < st.chapters.length - 1) {
        var nb = btn("阅读下一话", "slk-btn--primary slk-btn--sm", function () { mangaChapterGo(st, 1); });
        nb.style.marginTop = "8px"; end.appendChild(H("div", null, nb));
      }
      wrap.appendChild(end);
      stage.replaceChildren(wrap);
      stage.scrollTop = 0;
      st.posEl.textContent = "本话 " + images.length + " 页";
    }
  }
  function renderMangaPaged(st) {
    var stage = st.stage, images = st.images;
    if (st.page >= images.length) st.page = images.length - 1;
    if (st.page < 0) st.page = 0;
    var holder = H("div", { class: "slk-manga-paged" });
    var img = H("img", { alt: "第 " + (st.page + 1) + " 页", referrerpolicy: "no-referrer" });
    img.src = proxy(images[st.page]);
    var nextImg = new Image(); if (st.page + 1 < images.length) nextImg.src = proxy(images[st.page + 1]);
    holder.appendChild(img);
    var nav = H("div", { class: "slk-pagenav" });
    var left = iconBtn("left", "上一页", "slk-btn--icon", function () { mangaPageGo(st, st.pref.mangaDir === "rtl" ? 1 : -1); });
    var right = iconBtn("right", "下一页", "slk-btn--icon", function () { mangaPageGo(st, st.pref.mangaDir === "rtl" ? -1 : 1); });
    left.style.cssText = "width:42px;height:64px;background:#0000006b;color:#fff;border-color:#ffffff2b;border-radius:14px"; right.style.cssText = left.style.cssText;
    nav.appendChild(left); nav.appendChild(right);
    holder.appendChild(nav);
    holder.appendChild(H("div", { class: "slk-pagecount", text: (st.page + 1) + " / " + images.length }));
    // 触摸左右滑动翻页
    var sx = 0, sy = 0;
    holder.addEventListener("touchstart", function (e) { if (e.touches && e.touches[0]) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    holder.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy)) return;
      var dir = dx < 0 ? 1 : -1;
      mangaPageGo(st, st.pref.mangaDir === "rtl" ? -dir : dir);
    }, { passive: true });
    stage.replaceChildren(holder);
    st.posEl.textContent = "第 " + (st.page + 1) + " / " + images.length + " 页";
  }
  function mangaPageGo(st, dir) {
    if (!st.images.length) return;
    if (st.pref.mangaMode !== "paged") return;
    var np = st.page + dir;
    if (np < 0) {
      if (st.idx > 0) mangaLoadChapter(st, st.idx - 1, { last: true });
      return;
    }
    if (np >= st.images.length) {
      if (st.idx < st.chapters.length - 1) { mangaChapterGo(st, 1); }
      else toast("已经是最后一页");
      return;
    }
    st.page = np; renderMangaPaged(st);
  }
  function mangaChapterGo(st, delta) {
    var ni = st.idx + delta;
    if (ni < 0) { toast("已经是第一话"); return; }
    if (ni >= st.chapters.length) { toast("已经是最后一话"); return; }
    mangaLoadChapter(st, ni);
  }
  function applyMangaPrefs(st) {
    applyReaderBg(st.root, st.pref.mangaBg);
    if (st.images.length) renderMangaStage(st);
    if (st.pref.mangaMode === "scroll") st.stage.classList.remove("is-paged");
  }
  function openMangaSettingsSheet(st) {
    openSheet("阅读设置", function (body, close) {
      function seg(label, options, current, onPick) {
        var box = H("div", { class: "slk-seg", role: "group", "aria-label": label });
        options.forEach(function (o) {
          var b = H("button", { type: "button", "aria-pressed": current === o[0] ? "true" : "false", text: o[1] });
          b.addEventListener("click", function () {
            onPick(o[0]);
            Array.prototype.forEach.call(box.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          });
          box.appendChild(b);
        });
        return H("div", { class: "slk-sheetrow" }, H("label", { text: label }), box);
      }
      body.appendChild(seg("阅读模式", [["scroll", "滚动阅读"], ["paged", "翻页阅读"]], st.pref.mangaMode, function (v) { st.pref.mangaMode = v; prefsSave(); st.page = 0; applyMangaPrefs(st); }));
      body.appendChild(seg("翻页方向", [["ltr", "从左到右"], ["rtl", "从右到左"]], st.pref.mangaDir, function (v) { st.pref.mangaDir = v; prefsSave(); if (st.pref.mangaMode === "paged") renderMangaStage(st); }));
      body.appendChild(seg("图片宽度", [["fit", "适配屏宽"], ["full", "铺满显示"]], st.pref.mangaWidth, function (v) { st.pref.mangaWidth = v; prefsSave(); if (st.pref.mangaMode === "scroll") renderMangaStage(st); }));
      body.appendChild(seg("阅读背景", [["theme", "跟随主题"], ["black", "纯黑"], ["paper", "纸白"]], st.pref.mangaBg, function (v) { st.pref.mangaBg = v; prefsSave(); applyReaderBg(st.root, v); }));
      var cacheBtn = btn("缓存本话", "slk-btn--sm", function () {
        if (!st.images.length) { toast("本话还没有加载完成"); return; }
        if ("caches" in window) {
          caches.open("slk-manga-images-v1").then(function (c) {
            return Promise.all(st.images.map(function (u) { return c.add(proxy(u)).catch(function () {}); }));
          }).then(function () { toast("本话 " + st.images.length + " 页已写入离线缓存"); }, function () { toast("缓存失败，可继续在线阅读"); });
        } else toast("当前环境不支持离线缓存，图片会使用浏览器缓存");
      }, "download");
      var reloadBtn = btn("重新加载本话", "slk-btn--sm", function () { close(); cacheSet(chapterCacheKey(st.comic.path, st.chapters[st.idx].uuid), []); mangaLoadChapter(st, st.idx); }, "refresh");
      body.appendChild(H("div", { class: "slk-sheetrow" }, cacheBtn, reloadBtn));
      body.appendChild(H("p", { class: "slk-note", text: "图片经跨域代理加载并缓存；翻页模式支持左右滑动与方向键。" }));
    });
  }
  function openMangaDirSheet(st) {
    openSheet("章节目录", function (body, close) {
      var filter = H("input", { class: "slk-sheetfilter", type: "search", placeholder: "筛选章节…" });
      var list = H("div", { class: "slk-sheetlist" });
      st.chapters.forEach(function (c, i) {
        var b = H("button", { type: "button", class: "slk-chapterbtn" + (i === st.idx ? " is-on" : ""), title: c.name },
          H("span", { text: c.name || ("第" + (i + 1) + "话") }), c.size ? H("small", { text: c.size + "P" }) : null);
        b.addEventListener("click", function () { close(); mangaLoadChapter(st, i); });
        list.appendChild(b);
      });
      filter.addEventListener("input", function () {
        var q = filter.value.trim().toLowerCase();
        Array.prototype.forEach.call(list.children, function (b) { b.hidden = !!q && (String(b.getAttribute("title") || "").toLowerCase().indexOf(q) < 0 && String(b.textContent || "").toLowerCase().indexOf(q) < 0); });
      });
      body.appendChild(filter); body.appendChild(list);
      list.addEventListener("click", function () {});
      setTimeout(function () { var on = list.querySelector(".is-on"); if (on && on.scrollIntoView) on.scrollIntoView({ block: "center" }); }, 30);
    });
  }

  /* ---------------- 轻小说详情 ---------------- */
  function openNovelDetail(item, opts) {
    opts = opts || {};
    var path = item && item.path; if (!path) return;
    var sh = detailShell("novel", item);
    sh.content.appendChild(loadingBox("正在获取轻小说详情与分卷…"));
    Promise.all([
      copyGet("/api/v3/book/" + encodeURIComponent(path), { in_mainland: "true", platform: 3 }).catch(function () { return null; }),
      copyGet("/api/v3/book/" + encodeURIComponent(path) + "/volumes", { platform: 3 }).catch(function () { return null; })
    ]).then(function (arr) {
      if (!document.contains(sh.root)) return;
      var bookRaw = arr[0] && arr[0].book ? arr[0].book : null;
      var book = bookRaw ? normNovel(bookRaw) : Object.assign({}, item);
      if (!book.name) book.name = item.name || "未命名轻小说";
      var volRes = arr[1] || {};
      var volumes = (Array.isArray(volRes.list) ? volRes.list : []).map(function (v) {
        return { id: String(v.id || ""), name: cleanName(v.name || ("第" + ((Number(v.index) || 0) + 1) + "卷")), index: Number(v.index || 0), count: Number(v.count || 0), sort: Number(v.sort || 0) };
      }).filter(function (v) { return v.id; }).sort(function (a, b) { return (a.index - b.index) || (a.sort - b.sort); });
      sh.root.setAttribute("aria-label", "轻小说详情：" + book.name);
      var block = detailMetaBlock(book, { region: book.region });
      var hist = historyFind("novel", path);
      var startVol = 0;
      if (hist && hist.volumeId) { var vi = volumes.findIndex(function (v) { return v.id === hist.volumeId; }); if (vi >= 0) startVol = vi; }
      var startLabel = hist ? "继续阅读 · " + (hist.entryName || hist.volumeName || "上次进度") : "从第一卷开始";
      var readBtn = btn(startLabel, "slk-btn--primary", function () {
        if (!volumes.length) { toast("当前线路没有可用分卷"); return; }
        openNovelReader(book, volumes, startVol, hist && hist.volumeId === volumes[startVol].id ? hist.entryIndex : 0);
      }, "play");
      if (!volumes.length) readBtn.disabled = true;
      var shelfBtn = btn(inShelf(book) ? "已在书架" : "加入书架", "", function () { toggleShelf(book); refreshShelfButtons(); }, "folder");
      shelfBtn.setAttribute("data-slk-shelf", "1"); shelfBtn.setAttribute("data-slk-shelf-kind", "novel"); shelfBtn.setAttribute("data-slk-shelf-path", path); shelfBtn.setAttribute("data-slk-primary", "1");
      if (inShelf(book)) shelfBtn.classList.add("slk-btn--primary");
      block.info.appendChild(H("div", { class: "slk-detailact" }, readBtn, shelfBtn, iconBtn("refresh", "刷新", "slk-btn--sm", function () { closeDetail(sh.root); openNovelDetail(item, opts); })));
      sh.content.replaceChildren(H("div", { class: "slk-detailmain" }, block.cover, block.info));
      var volBox = H("div", { class: "slk-chapterbox" });
      volBox.appendChild(H("div", { class: "slk-chapterboxhead" }, H("b", { text: "分卷列表" }), H("small", { style: "font-size:.72rem;color:var(--text-3)", text: volumes.length ? ("共 " + volumes.length + " 卷") : "" })));
      if (!volumes.length) {
        volBox.appendChild(stateBox("暂无分卷", "COPY 线路未返回分卷信息，可能尚未上架或需要稍后重试。", [btn("重试获取", "slk-btn--sm", function () { closeDetail(sh.root); openNovelDetail(item, opts); }, "refresh")]));
      } else {
        var vg = H("div", { class: "slk-chaptergrid" });
        volumes.forEach(function (v, i) {
          var vb = H("button", { type: "button", class: "slk-chapterbtn" + (hist && hist.volumeId === v.id ? " is-on" : "") },
            H("span", { text: v.name }), v.count ? H("small", { text: v.count + " 话" }) : null);
          vb.addEventListener("click", function () { openNovelReader(book, volumes, i, 0); });
          vg.appendChild(vb);
        });
        volBox.appendChild(vg);
      }
      sh.content.appendChild(volBox);
      if (opts.autoRead) {
        var tv = 0;
        if (opts.autoRead.volumeId) { var ix = volumes.findIndex(function (v) { return v.id === String(opts.autoRead.volumeId); }); if (ix >= 0) tv = ix; }
        if (volumes.length) openNovelReader(book, volumes, tv, Number(opts.autoRead.entryIndex) || 0);
      }
    });
  }

  /* ---------------- 轻小说阅读器 ---------------- */
  var novelState = null;
  function fetchBuffer(url, timeoutMs) {
    var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, timeoutMs || 30000);
    return fetch(url, { method: "GET", mode: "cors", credentials: "omit", cache: "force-cache", signal: ctrl.signal }).then(function (r) {
      clearTimeout(timer); if (!r.ok) throw new Error("正文下载失败 HTTP " + r.status);
      return r.arrayBuffer();
    }, function (e) { clearTimeout(timer); throw e; });
  }
  function decodeEntities(s) {
    return String(s || "").replace(/&#(?:([0-9]+)|[xX]([0-9a-fA-F]+));/g, function (m, dec, hex) {
      var cp = dec ? parseInt(dec, 10) : parseInt(hex, 16);
      if (!isFinite(cp) || cp < 0x20 || (cp >= 0x7f && cp <= 0x9f) || (cp >= 0xd800 && cp <= 0xdfff) || cp === 0x2028 || cp === 0x2029 || cp > 0x10ffff) return m;
      return String.fromCodePoint(cp);
    });
  }
  function decodeTxtBuffer(buf, encoding) {
    var enc = String(encoding || "UTF-8").trim().toLowerCase().replace(/_/g, "-");
    if (enc === "utf8" || enc === "utf-8") enc = "utf-8";
    else if (enc === "gbk" || enc === "gb2312" || enc === "cp936") enc = "gbk";
    else if (enc === "gb18030") enc = "gb18030";
    else enc = "utf-8";
    var text;
    try { text = new TextDecoder(enc).decode(buf); }
    catch (e) {
      try { text = new TextDecoder("gb18030").decode(buf); } catch (e2) { text = new TextDecoder("utf-8").decode(buf); }
    }
    if (text && text.charCodeAt(0) === 0xfeff) text = text.slice(1);
    return text;
  }
  function applyNovelStyle(st) {
    var root = st.root;
    root.setAttribute("data-rtheme", st.pref.novelTheme || "paper");
    root.style.setProperty("--slk-nfs", String(clamp(st.pref.novelFont, 14, 30)) + "px");
    root.style.setProperty("--slk-nlh", String(clamp(st.pref.novelLine, 1.3, 2.6)));
    root.style.setProperty("--slk-npad", String(clamp(st.pref.novelPad, 6, 56)) + "px");
  }
  function openNovelReader(book, volumes, volIdx, entryIndex) {
    var old = document.querySelector(".slk-reader--novel"); if (old) old.remove();
    var st = { book: book, volumes: volumes, volIdx: clamp(volIdx || 0, 0, volumes.length - 1), entryIdx: 0, volume: null, entries: [], loading: false, token: 0, pref: readerPrefs, root: null, stage: null, titleEl: null, subEl: null, posEl: null, prevBtn: null, nextBtn: null, bookmarkBtn: null, initialEntry: Number(entryIndex) || 0 };
    novelState = st;
    var root = H("div", { class: "slk-reader slk-reader--novel", role: "dialog", "aria-modal": "true", "aria-label": "轻小说阅读器" });
    var titleEl = H("b", { text: book.name });
    var subEl = H("small", { text: "" });
    var top = H("div", { class: "slk-reader__top" },
      iconBtn("left", "返回", "", function () { closeReader(root); novelState = null; }),
      H("div", { class: "slk-reader__title" }, titleEl, subEl),
      iconBtn("list", "目录", "", function () { openNovelDirSheet(st); }),
      iconBtn("sliders", "阅读设置", "", function () { openNovelSettingsSheet(st); }),
      btn("书签", "slk-btn--sm", function () { toggleNovelBookmark(st); }, "star")
    );
    var stage = H("div", { class: "slk-reader__stage" });
    var prevBtn = btn("上一章", "slk-btn--sm", function () { novelEntryGo(st, -1); }, "left");
    var nextBtn = btn("下一章", "slk-btn--sm", function () { novelEntryGo(st, 1); }, "right");
    var posEl = H("span", { class: "slk-reader__pos", text: "" });
    var bottom = H("div", { class: "slk-reader__bottom" }, prevBtn, posEl, nextBtn);
    root.appendChild(top); root.appendChild(stage); root.appendChild(bottom);
    document.body.appendChild(root);
    st.root = root; st.stage = stage; st.titleEl = titleEl; st.subEl = subEl; st.posEl = posEl; st.prevBtn = prevBtn; st.nextBtn = nextBtn; st.bookmarkBtn = top.querySelector("button[aria-pressed], .slk-btn:last-child");
    st.bookmarkBtn = top.children[4];
    applyNovelStyle(st);
    syncLock();
    novelLoadVolume(st, st.volIdx, st.initialEntry);
  }
  function novelLoadVolume(st, volIdx, entryIndex) {
    volIdx = clamp(volIdx, 0, st.volumes.length - 1);
    var vol = st.volumes[volIdx];
    st.volIdx = volIdx; st.token++; var tok = st.token; st.loading = true; st.entries = [];
    if (st.prevBtn) st.prevBtn.disabled = true;
    if (st.nextBtn) st.nextBtn.disabled = true;
    st.subEl.textContent = vol.name + " · 正在加载正文…";
    st.posEl.textContent = vol.name;
    st.stage.replaceChildren(loadingBox("正在下载并解码本卷正文…"));
    copyGet("/api/v3/book/" + encodeURIComponent(st.book.path) + "/volume/" + encodeURIComponent(vol.id), { in_mainland: "true", platform: 3 }).then(function (res) {
      if (!novelState || novelState !== st || tok !== st.token || !document.contains(st.root)) return;
      if (res && (res.is_lock || res.is_vip && !res.volume)) throw new Error("该卷暂不可访问");
      var v = res && res.volume ? res.volume : null;
      if (!v) throw new Error("本卷内容为空");
      st.volume = v;
      var rawEntries = Array.isArray(v.contents) ? v.contents : [];
      var txtAddr = v.txt_addr || "";
      if (!txtAddr || !rawEntries.length) throw new Error("本卷尚未提供正文");
      var reqUrl = proxy(txtAddr);
      return fetchBuffer(reqUrl, 30000).then(function (buf) {
        if (!novelState || novelState !== st || tok !== st.token || !document.contains(st.root)) return;
        var text = decodeTxtBuffer(buf, v.txt_encoding || "UTF-8");
        var lines = text.split(/\r\n|\n|\r/);
        var entries = rawEntries.map(function (e, i) {
          var ct = Number(e.content_type) || 1;
          if (ct === 1) {
            var s = Number(e.start_lines), en = Number(e.end_lines);
            var ps = [];
            if (isFinite(s) && isFinite(en) && s >= 0 && en >= s && en <= lines.length) {
              for (var j = s; j < en; j++) ps.push(decodeEntities(lines[j]));
            }
            return { idx: i, name: cleanName(e.name || ("第 " + (i + 1) + " 章")), type: "text", paragraphs: ps };
          }
          return { idx: i, name: cleanName(e.name || ("插图 " + (i + 1))), type: "image", content: String(e.content || "") };
        });
        st.entries = entries;
        var target = entryIndex === "last" ? Math.max(0, entries.length - 1) : clamp(Number(entryIndex) || 0, 0, Math.max(0, entries.length - 1));
        st.entryIdx = target;
        renderNovelEntry(st);
      });
    }).catch(function (e) {
      if (!novelState || novelState !== st || tok !== st.token || !document.contains(st.root)) return;
      st.loading = false;
      st.prevBtn.disabled = true; st.nextBtn.disabled = true;
      st.stage.replaceChildren(stateBox("正文加载失败", String((e && e.message) || e || "线路异常"), [
        btn("重试", "slk-btn--sm", function () { novelLoadVolume(st, st.volIdx, st.entryIdx); }, "refresh"),
        btn("上一卷", "slk-btn--sm", function () { if (st.volIdx > 0) novelLoadVolume(st, st.volIdx - 1, 0); }, "left"),
        btn("下一卷", "slk-btn--sm", function () { if (st.volIdx < st.volumes.length - 1) novelLoadVolume(st, st.volIdx + 1, 0); }, "right")
      ]));
    });
  }
  function renderNovelEntry(st) {
    st.loading = false;
    var entries = st.entries;
    if (!entries.length) return;
    st.entryIdx = clamp(st.entryIdx, 0, entries.length - 1);
    var e = entries[st.entryIdx], vol = st.volume || {};
    st.subEl.textContent = (st.volume ? (st.volumes[st.volIdx].name + " · ") : "") + e.name;
    st.posEl.textContent = (st.entryIdx + 1) + " / " + entries.length;
    st.prevBtn.disabled = st.entryIdx <= 0 && st.volIdx <= 0;
    st.nextBtn.disabled = st.entryIdx >= entries.length - 1 && st.volIdx >= st.volumes.length - 1;
    var prevLabel = st.entryIdx <= 0 ? (st.volIdx > 0 ? "上一卷" : "上一章") : "上一章";
    var nextLabel = st.entryIdx >= entries.length - 1 ? (st.volIdx < st.volumes.length - 1 ? "下一卷" : "下一章") : "下一章";
    st.prevBtn.lastChild.textContent = prevLabel;
    st.nextBtn.lastChild.textContent = nextLabel;
    var wrap = H("div", { class: "slk-novelwrap" });
    wrap.appendChild(H("h2", { class: "slk-novelchaptertitle", text: e.name }));
    var textBox = H("div", { class: "slk-noveltext" });
    if (e.type === "image") {
      if (e.content) {
        var im = H("img", { alt: e.name, loading: "lazy", referrerpolicy: "no-referrer" }); im.src = proxy(e.content);
        im.addEventListener("error", function () { this.replaceWith(H("div", { class: "slk-imglock", text: "插图加载失败" })); });
        textBox.appendChild(im);
      } else textBox.appendChild(H("p", { text: "（此处插图缺少地址）" }));
    } else {
      var frag = document.createDocumentFragment(), wrote = 0;
      (e.paragraphs || []).forEach(function (p) {
        var t = String(p == null ? "" : p).trim();
        if (!t) return;
        frag.appendChild(H("p", { text: t.replace(/^[\s\u3000]+/, "") }));
        wrote++;
      });
      if (!wrote) frag.appendChild(H("p", { text: "（本章暂无正文）" }));
      textBox.appendChild(frag);
    }
    wrap.appendChild(textBox);
    var isLast = st.entryIdx >= entries.length - 1;
    var endBox = H("div", { class: "slk-novelend" }, "— 本章完 —");
    if (isLast && st.volIdx < st.volumes.length - 1) {
      endBox.appendChild(H("div", null, btn("继续下一卷 · " + st.volumes[st.volIdx + 1].name, "slk-btn--primary slk-btn--sm", function () { novelLoadVolume(st, st.volIdx + 1, 0); }, "right")));
    } else if (!isLast) {
      endBox.appendChild(H("div", null, btn("下一章 · " + entries[st.entryIdx + 1].name, "slk-btn--primary slk-btn--sm", function () { novelEntryGo(st, 1); }, "right")));
    }
    wrap.appendChild(endBox);
    st.stage.replaceChildren(wrap);
    st.stage.scrollTop = 0;
    updateNovelBookmarkBtn(st);
    historyAdd({ kind: "novel", path: st.book.path, name: st.book.name, cover: st.book.cover, volumeId: st.volumes[st.volIdx].id, volumeName: st.volumes[st.volIdx].name, entryIndex: st.entryIdx, entryName: e.name });
  }
  function novelEntryGo(st, delta) {
    if (st.loading) return;
    var ni = st.entryIdx + delta;
    if (ni >= 0 && ni < st.entries.length) { st.entryIdx = ni; renderNovelEntry(st); return; }
    if (delta > 0) {
      if (st.volIdx < st.volumes.length - 1) novelLoadVolume(st, st.volIdx + 1, 0);
      else toast("已经是最后一章");
    } else {
      if (st.volIdx > 0) novelLoadVolume(st, st.volIdx - 1, "last");
      else toast("已经是第一章");
    }
  }
  function novelBookmarkEntry(st) {
    var e = st.entries[st.entryIdx];
    return { kind: "novel", path: st.book.path, name: st.book.name, cover: st.book.cover, volumeId: st.volumes[st.volIdx].id, volumeName: st.volumes[st.volIdx].name, entryIndex: st.entryIdx, entryName: e ? e.name : "" };
  }
  function updateNovelBookmarkBtn(st) {
    if (!st.bookmarkBtn || !st.entries.length) return;
    var on = !!bookmarkFind(novelBookmarkEntry(st));
    st.bookmarkBtn.setAttribute("aria-pressed", on ? "true" : "false");
    var span = st.bookmarkBtn.querySelector("span"); if (span) span.textContent = on ? "已存书签" : "书签";
    st.bookmarkBtn.classList.toggle("slk-btn--primary", on);
  }
  function toggleNovelBookmark(st) { if (!st.entries.length) return; toggleBookmark(novelBookmarkEntry(st)); updateNovelBookmarkBtn(st); }
  function openNovelSettingsSheet(st) {
    openSheet("阅读设置", function (body) {
      function rangeRow(label, min, max, step, get, set) {
        var valueEl = H("span", { text: String(get()) });
        var input = H("input", { type: "range", min: min, max: max, step: step, value: get(), "aria-label": label });
        input.addEventListener("input", function () { set(Number(input.value)); valueEl.textContent = String(input.value); prefsSave(); applyNovelStyle(st); });
        body.appendChild(H("div", { class: "slk-sheetrow" }, H("label", null, H("span", { text: label }), valueEl), input));
      }
      rangeRow("字号", 14, 30, 1, function () { return st.pref.novelFont; }, function (v) { st.pref.novelFont = v; });
      rangeRow("行距", 1.4, 2.5, 0.05, function () { return Number(st.pref.novelLine).toFixed(2); }, function (v) { st.pref.novelLine = v; });
      rangeRow("页边距", 8, 48, 2, function () { return st.pref.novelPad; }, function (v) { st.pref.novelPad = v; });
      var themes = [["paper", "#f6f1e7", "纸白"], ["sepia", "#efe2c8", "羊皮纸"], ["green", "#dcebdc", "护眼绿"], ["dark", "#121215", "夜间黑"]];
      var sw = H("div", { class: "slk-actions" });
      themes.forEach(function (t) {
        var b = H("button", { type: "button", class: "slk-themeswatch", title: t[2], "aria-label": t[2], "aria-pressed": st.pref.novelTheme === t[0] ? "true" : "false", style: "background:" + t[1] });
        b.addEventListener("click", function () {
          st.pref.novelTheme = t[0]; prefsSave(); applyNovelStyle(st);
          Array.prototype.forEach.call(sw.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        });
        sw.appendChild(b);
      });
      body.appendChild(H("div", { class: "slk-sheetrow" }, H("label", { text: "阅读主题" }), sw));
      body.appendChild(H("p", { class: "slk-note", text: "字号、行距、页边距与主题会实时预览并自动保存。" }));
    });
  }
  function openNovelDirSheet(st) {
    openSheet("目录 · " + st.book.name, function (body, close) {
      var sel = H("select", { class: "slk-volselect", "aria-label": "切换分卷" });
      st.volumes.forEach(function (v, i) {
        var o = H("option", { value: String(i), text: v.name + (v.count ? " · " + v.count + " 话" : "") });
        if (i === st.volIdx) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener("change", function () { var i = Number(sel.value) || 0; close(); novelLoadVolume(st, i, 0); });
      body.appendChild(sel);
      var filter = H("input", { class: "slk-sheetfilter", type: "search", placeholder: "筛选本章节目录…" });
      var list = H("div", { class: "slk-sheetlist" });
      (st.entries || []).forEach(function (e, i) {
        var b = H("button", { type: "button", class: "slk-chapterbtn" + (i === st.entryIdx ? " is-on" : ""), title: e.name }, H("span", { text: e.name }), e.type === "image" ? H("small", { text: "图" }) : null);
        b.addEventListener("click", function () { close(); st.entryIdx = i; renderNovelEntry(st); });
        list.appendChild(b);
      });
      filter.addEventListener("input", function () {
        var q = filter.value.trim().toLowerCase();
        Array.prototype.forEach.call(list.children, function (b) { b.hidden = !!q && (String(b.getAttribute("title") || "").toLowerCase().indexOf(q) < 0 && String(b.textContent || "").toLowerCase().indexOf(q) < 0); });
      });
      body.appendChild(filter); body.appendChild(list);
      setTimeout(function () { var on = list.querySelector(".is-on"); if (on && on.scrollIntoView) on.scrollIntoView({ block: "center" }); }, 30);
    });
  }

  /* ---------------- 主搜索页 / 首页内联搜索 接入 ---------------- */
  function kiraSearchBlock(q, mode) {
    var sec = H("section", { class: "slk-inline", "data-slk": "kira" });
    var titleTxt = mode === "compact" ? "追番书城 · 漫画与轻小说" : "追番书城 · 漫画与轻小说";
    var head = H("div", { class: "slk-inlinehead" },
      H("span", { class: "slk-inlinetitle" }, ico("bookopen"), titleTxt),
      H("span", { class: "slk-status", text: q ? "正在匹配追番书库…" : "输入关键词搜索漫画和轻小说" }),
      H("button", { type: "button", class: "slk-btn slk-btn--sm slk-btn--primary", style: "margin-left:auto", onclick: function () { openKiraApp("home", q || ""); } }, "打开追番书城", ico("right"))
    );
    sec.appendChild(head);
    var content = H("div");
    sec.appendChild(content);
    if (!q) {
      var chips = H("div", { class: "slk-chips" });
      ["海贼王", "斗罗大陆", "鬼灭之刃", "异世界", "恋爱", "转生"].forEach(function (kw) {
        var c = H("button", { type: "button", class: "slk-chip", text: kw });
        c.addEventListener("click", function () {
          if (SL.searchView && SL.searchView.show) SL.searchView.show({ q: kw, type: "kira" });
        });
        chips.appendChild(c);
      });
      content.appendChild(chips);
      content.appendChild(stateBox("搜漫画、搜轻小说，都在这里", "点上面的热词，或直接在搜索框输入作品名；书城里的漫画、轻小说、书架与阅读器都会同步出现。", [btn("打开追番书城", "slk-btn--sm", function () { openKiraApp("home"); }, "grid")]));
      return sec;
    }
    content.appendChild(skeletonGrid(4));
    searchKira(q).then(function (res) {
      if (!document.contains(sec)) return;
      sec.querySelector(".slk-status").textContent = "漫画 " + res.totalComics + " 部 · 轻小说 " + res.totalNovels + " 部" + (res.comicError || res.novelError ? " · 部分线路异常" : "");
      content.replaceChildren();
      var limit = mode === "compact" ? 4 : 18;
      if (res.comics.length) {
        var bh = H("div", { class: "slk-blockhead" }, H("h3", { class: "slk-blocktitle" }, ico("book"), "漫画"), H("span", { class: "slk-blocksub", text: "找到 " + res.totalComics + " 部" }));
        if (mode === "compact") bh.appendChild(H("button", { type: "button", class: "slk-morelink", onclick: function () { SL.searchView.show({ q: q, type: "kira" }); } }, "查看全部", ico("right")));
        content.appendChild(H("div", { class: "slk-block" }, bh, grid(res.comics.slice(0, limit))));
      }
      if (res.novels.length) {
        var nh = H("div", { class: "slk-blockhead" }, H("h3", { class: "slk-blocktitle" }, ico("bookopen"), "轻小说"), H("span", { class: "slk-blocksub", text: "找到 " + res.totalNovels + " 部" }));
        if (mode === "compact") nh.appendChild(H("button", { type: "button", class: "slk-morelink", onclick: function () { SL.searchView.show({ q: q, type: "kira" }); } }, "查看全部", ico("right")));
        content.appendChild(H("div", { class: "slk-block" }, nh, grid(res.novels.slice(0, limit))));
      }
      if (!res.comics.length && !res.novels.length) {
        var errs = [res.comicError, res.novelError].filter(Boolean).join("；");
        content.appendChild(stateBox(errs ? "追番线路暂时不可用" : "追番书库没有找到匹配", errs || ("没有找到和「" + q + "」相关的漫画或轻小说。"), [btn("重试", "slk-btn--sm", function () { delete searchMem[q]; var nw = kiraSearchBlock(q, mode); sec.replaceWith(nw); }, "refresh")]));
      }
      if (mode !== "compact" && (res.comics.length || res.novels.length)) {
        content.appendChild(H("div", { class: "slk-block" }, H("div", { class: "slk-actions" },
          btn("在影视乐园搜索「" + q + "」", "slk-btn--sm", function () { if (SL.searchView && SL.searchView.isOpen && SL.searchView.isOpen()) { SL.actions.run("home"); } openVideoSearch(q); }, "play"),
          btn("在书城中查看", "slk-btn--sm", function () { openKiraApp("home", q); }, "grid")
        )));
      }
    });
    return sec;
  }
  var viewState = { wrap: null, q: "", type: "", token: 0, timer: 0, observer: null };
  function stopViewKira() {
    clearTimeout(viewState.timer);
    viewState.observer && viewState.observer.disconnect();
    viewState.observer = null;
    if (viewState.wrap && viewState.wrap.parentNode) viewState.wrap.remove();
    viewState.wrap = null; viewState.q = ""; viewState.type = "";
  }
  function startViewKira(q, type) {
    var body = document.getElementById("svBody"); if (!body) return;
    stopViewKira();
    viewState.q = q; viewState.type = type;
    var tok = ++viewState.token;
    var wrap = H("div", { class: "slk-view-wrap", "data-slk": "kira" });
    wrap.appendChild(kiraSearchBlock(q, type === "all" ? "compact" : "full"));
    viewState.wrap = wrap;
    var anchor = body.querySelector(".slmv-wrap");
    if (anchor && anchor.parentNode === body) anchor.after(wrap); else body.insertBefore(wrap, body.firstChild);
    try {
      viewState.observer = new MutationObserver(function () {
        if (tok !== viewState.token || viewState.q !== q || viewState.type !== type) return;
        if (!SL.searchView || !SL.searchView.isOpen || !SL.searchView.isOpen()) return;
        var b = document.getElementById("svBody"); if (!b) return;
        if (wrap.parentNode !== b) {
          var anc = b.querySelector(".slmv-wrap");
          if (anc && anc.parentNode === b) anc.after(wrap); else b.insertBefore(wrap, b.firstChild);
        }
      });
      viewState.observer.observe(body, { childList: true, subtree: false });
    } catch (e) {}
  }
  function scheduleViewKira(q, type) {
    clearTimeout(viewState.timer);
    viewState.timer = setTimeout(function () {
      if (!SL.searchView || !SL.searchView.isOpen || !SL.searchView.isOpen()) return;
      if (!q && type !== "kira") { stopViewKira(); return; }
      var st = SL.search && SL.search.state ? SL.search.state : {};
      if (st.type && st.type !== type && (st.type === "site" || st.type === "album" || st.type === "image" || st.type === "magnet")) { stopViewKira(); return; }
      startViewKira(q || String(st.q || "").trim(), type || st.type);
    }, 45);
  }
  function onSearchStateKira() {
    if (!SL.searchView || !SL.searchView.isOpen || !SL.searchView.isOpen()) return;
    var st = SL.search && SL.search.state ? SL.search.state : {};
    var type = st.type || "", q = String(st.q || "").trim();
    if (type === "kira") scheduleViewKira(q, type);
    else if (type === "all" && q) scheduleViewKira(q, type);
    else stopViewKira();
  }
  var inlineState = { q: "", wrap: null, timer: 0, observer: null };
  function removeInlineKira() {
    if (inlineState.wrap && inlineState.wrap.parentNode) inlineState.wrap.remove();
    inlineState.wrap = null; inlineState.q = "";
  }
  function checkInlineKira() {
    if (!SL.router || SL.router.view !== "home") { removeInlineKira(); return; }
    if (SL.searchView && SL.searchView.isOpen && SL.searchView.isOpen()) return;
    var box = document.querySelector("#viewHome .inline");
    if (!box || box.hidden) { removeInlineKira(); return; }
    var body = box.querySelector(".inline__body"); if (!body) return;
    var scopeBtn = document.querySelector('.hsearch__scope button[aria-checked="true"]');
    if (scopeBtn && scopeBtn.dataset.value === "album") { removeInlineKira(); return; }
    var inp = document.querySelector("input.hsearch__input");
    var q = String((inp && inp.value) || "").trim();
    if (!q) { var bEl = box.querySelector(".inline__title b"); q = bEl ? String(bEl.textContent || "").trim() : ""; }
    if (!q) { removeInlineKira(); return; }
    var slmvHost = body.querySelector(".slmv-inline-wrap");
    if (inlineState.q === q && inlineState.wrap && document.contains(inlineState.wrap)) {
      if (slmvHost && inlineState.wrap.parentNode !== slmvHost) slmvHost.appendChild(inlineState.wrap);
      return;
    }
    removeInlineKira();
    var wrap = H("div", { class: "slk-inline-wrap", "data-slk": "kira" });
    wrap.appendChild(kiraSearchBlock(q, "compact"));
    inlineState.wrap = wrap; inlineState.q = q;
    if (slmvHost) slmvHost.appendChild(wrap);
    else { body.classList.add("slk-inline-host"); body.appendChild(wrap); }
  }
  var checkInlineKiraDebounced = SL.debounce ? SL.debounce(checkInlineKira, 160) : function () { setTimeout(checkInlineKira, 160); };
  function bootInlineObserve() {
    try {
      inlineState.observer = new MutationObserver(checkInlineKiraDebounced);
      var home = document.getElementById("viewHome") || document.body;
      inlineState.observer.observe(home, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    } catch (e) {}
  }

  /* ---------------- 入口 / 初始化 ---------------- */
  function patchSearchTypes() {
    try {
      var conf = SL.data && SL.data.search;
      if (!conf) return;
      if (Array.isArray(conf.modes) && !conf.modes.some(function (m) { return m && m.id === "kira"; })) {
        conf.modes.push({ id: "kira", name: "追番", icon: "book", type: "kira", hint: "Kira 追番书城：漫画与轻小说搜索、书架与阅读器" });
      }
      if (Array.isArray(conf.resultTypes) && !conf.resultTypes.some(function (t) { return t && t.id === "kira"; })) {
        conf.resultTypes.push({ id: "kira", name: "追番", icon: "book" });
      }
    } catch (e) {}
  }
  function hookSearchView() {
    if (SL.on) {
      SL.on("search:state", onSearchStateKira);
      SL.on("view:change", function (v) {
        if (v !== "search" && !(SL.searchView && SL.searchView.isOpen && SL.searchView.isOpen())) stopViewKira();
        if (v === "home") setTimeout(checkInlineKira, 60);
      });
    }
    document.addEventListener("input", function (e) {
      if (e.target && e.target.matches && e.target.matches("input.hsearch__input")) checkInlineKiraDebounced();
    });
    document.addEventListener("change", function (e) {
      if (e.target && e.target.closest && e.target.closest(".hsearch")) checkInlineKiraDebounced();
      if (e.target && e.target.closest && e.target.closest(".slk-card") === null) {}
    });
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".hsearch__scope button")) checkInlineKiraDebounced();
    });
    document.addEventListener("keydown", function (e) {
      if (mangaState && mangaState.root && document.contains(mangaState.root) && mangaState.pref.mangaMode === "paged" && !document.querySelector(".slk-sheet")) {
        var tg = (e.target && e.target.tagName || "").toLowerCase();
        var typing = tg === "input" || tg === "textarea" || tg === "select" || (e.target && e.target.isContentEditable);
        if (!typing && e.key === "ArrowRight") { e.preventDefault(); mangaPageGo(mangaState, mangaState.pref.mangaDir === "rtl" ? -1 : 1); return; }
        if (!typing && e.key === "ArrowLeft") { e.preventDefault(); mangaPageGo(mangaState, mangaState.pref.mangaDir === "rtl" ? 1 : -1); return; }
      }
      if (e.key === "Escape") {
        var sheet = document.querySelector(".slk-sheet");
        if (sheet) { sheet.remove(); e.preventDefault(); return; }
        var reader = document.querySelector(".slk-reader");
        if (reader) {
          reader.remove(); mangaState = null; novelState = null; syncLock(); e.preventDefault(); return;
        }
        var detail = document.querySelector(".slk-detail");
        if (detail) { detail.remove(); syncLock(); e.preventDefault(); return; }
        if (appState.root) { closeKiraApp(); e.preventDefault(); }
      }
    });
  }
  function patchActions() {
    try {
      if (!SL.actions || typeof SL.actions.run !== "function") return;
      var orig = SL.actions.run;
      SL.actions.run = function (action, options) {
        if (action === "kira:open") { openKiraApp("home"); return; }
        if (action === "kira:search") { openKiraApp("home"); setTimeout(function () { if (appState.searchInput) appState.searchInput.focus(); }, 120); return; }
        if (action === "dshgo:open") {
          try { if (window.Android && window.Android.openDshGo) { window.Android.openDshGo(); return; } } catch (e) {}
          if (SL.toast) SL.toast("DSH-GO 原生界面请在巳泷资源库 App 内打开");
          return;
        }
        if (action === "reader:open") {
          try { if (window.Android && window.Android.openReaderMode) { window.Android.openReaderMode(); return; } } catch (e) {}
          if (SL.toast) SL.toast("阅读模式请在巳泷资源库 App 内使用");
          return;
        }
        return orig.call(SL.actions, action, options);
      };
    } catch (e) {}
  }
  function bootKira() {
    patchSearchTypes();
    patchActions();
    buildHomePanel();
    hookSearchView();
    bootInlineObserve();
    // 预取，让首页面板尽快出图
    loadKiraHome().catch(function () {});
    loadKiraBooks().catch(function () {});
    setTimeout(checkInlineKira, 300);
    try { window.SLKira = { version: VERSION, open: openKiraApp, search: searchKira, openComic: openComicDetail, openNovel: openNovelDetail, openVideo: openVideoSearch }; } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootKira);
  else bootKira();
})();
/* 巳泷资源库 · Kira 追番书城 8.9.0 */
