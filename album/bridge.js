/* 巳泷资源库 · 站内搜索「图片」分区
   1) 在「相册集」弹窗追加「相册三」入口
   2) 站内搜索新增图片分区：网页 / 图片，图片直接读 Image 仓库
   只读展示，不改原搜索逻辑，不暴露仓库路径。 */
(function () {
  if (window.__slAlbumBridge) return;
  window.__slAlbumBridge = true;

  var MANIFEST = 'https://silong-respool.github.io/Image/albums.json';
  var RAW_BASE = 'https://raw.githubusercontent.com/Silong-ResPool/Image/main/';
  var ALBUM_PAGE = './album/';
  var PAGE_V = '20261203';
  var ROOT = 'mrxc';
  var TTL = 60 * 1000;
  var MAX = 60;

  var cache = { ts: 0, albums: [] };
  var loading = null;
  var reqSeq = 0;
  var lastKw = '';
  var siteCat = 'web';
  var lastSiteHtml = '';
  var lastSiteStat = '';
  var renderingImages = false;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function albumUrl(extra) {
    return ALBUM_PAGE + '?v=' + PAGE_V + (extra ? '&' + extra : '');
  }
  function encodePath(path) {
    return String(path || '').split('/').map(function (x) { return encodeURIComponent(x); }).join('/');
  }
  function imageUrl(path) { return RAW_BASE + encodePath(path); }
  function natural(a, b) {
    return String(a || '').localeCompare(String(b || ''), 'zh-Hans-CN', { numeric: true, sensitivity: 'base' });
  }

  /* ---------- 把 albums.json 还原成相册 ---------- */
  function buildAlbums(files) {
    var map = {};
    (files || []).forEach(function (f) {
      var p = String((f && f.p) || '');
      if (!p || p.charAt(0) === '.') return;
      var parts = p.split('/');
      if (parts.length < 3 || parts[0] !== ROOT) return;
      var rel = parts.slice(1).join('/');
      var segsAll = rel.split('/');
      var name = segsAll.pop();
      var dir = segsAll.join('/');
      if (!dir) return;
      if (!map[dir]) {
        var segs = dir.split('/');
        var rest = segs.slice(1);
        map[dir] = {
          key: dir,
          name: rest.length ? rest.join(' / ') : '散图',
          short: rest.length ? rest[rest.length - 1] : segs[0],
          cat: segs[0],
          count: 0,
          size: 0,
          files: []
        };
      }
      var a = map[dir];
      a.count++;
      a.size += Number((f && f.s) || 0);
      a.files.push({ p: p, rel: rel, name: name, size: Number((f && f.s) || 0) });
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      if (a.cat !== b.cat) return natural(a.cat, b.cat);
      return natural(a.name, b.name);
    });
  }

  function fetchAlbums() {
    var now = Date.now();
    if (cache.albums.length && now - cache.ts < TTL) return Promise.resolve(cache.albums);
    if (loading) return loading;
    loading = fetch(MANIFEST + '?v=' + now, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('manifest ' + r.status);
        return r.json();
      })
      .then(function (d) {
        var albums = buildAlbums(d && d.files);
        if (!albums.length) throw new Error('manifest empty');
        cache = { ts: Date.now(), albums: albums };
        loading = null;
        return albums;
      })
      .catch(function () {
        loading = null;
        return cache.albums;
      });
    return loading;
  }

  /* ---------- 相册三入口 ---------- */
  function addAlbumEntry() {
    var b = $('albumB');
    if (!b || $('albumC')) return;
    var a = b.cloneNode(false);
    a.id = 'albumC';
    a.href = albumUrl();
    a.textContent = '相册三';
    b.parentNode.appendChild(a);
  }

  /* ---------- 检索：相册名、分类名、文件名都参与 ---------- */
  function albumScore(low, a) {
    var name = String(a.name || '').toLowerCase();
    var short = String(a.short || '').toLowerCase();
    var key = String(a.key || '').toLowerCase();
    var cat = String(a.cat || '').toLowerCase();
    var s = 0;
    if (short === low) s += 100;
    else if (short.indexOf(low) === 0) s += 72;
    else if (short.indexOf(low) >= 0) s += 56;
    if (name === low) s += 80;
    else if (name.indexOf(low) >= 0) s += 36;
    if (key.indexOf(low) >= 0) s += 20;
    if (cat.indexOf(low) >= 0) s += 14;
    return s;
  }

  function collect(q, albums) {
    var low = q.toLowerCase();
    var items = [], albumsHit = 0;
    albums.forEach(function (a) {
      var as = albumScore(low, a);
      var any = false;
      a.files.forEach(function (f) {
        var fileHit = String(f.rel || '').toLowerCase().indexOf(low) >= 0;
        if (!as && !fileHit) return;
        any = true;
        items.push({
          album: a,
          file: f,
          score: (fileHit ? 120 : 0) + as,
          fileHit: fileHit
        });
      });
      if (any) albumsHit++;
    });
    items.sort(function (x, y) {
      if (y.score !== x.score) return y.score - x.score;
      var c = natural(x.album.name, y.album.name);
      if (c) return c;
      return natural(x.file.rel, y.file.rel);
    });
    return { items: items, albums: albumsHit, total: items.length };
  }

  /* ---------- 图片结果 ---------- */
  function imageCard(it) {
    var a = it.album, f = it.file;
    var link = albumUrl('album=' + encodeURIComponent(a.key));
    return '<a class="slAbImg" href="' + esc(link) + '" data-full="' + esc(imageUrl(f.p)) + '"' +
      ' data-name="' + esc(f.name) + '" data-album="' + esc(a.name === '散图' ? a.cat + ' · 散图' : a.name) + '"' +
      ' data-key="' + esc(a.key) + '" title="' + esc(f.name) + '">' +
      '<img loading="lazy" decoding="async" src="' + esc(imageUrl(f.p)) + '" alt="' + esc(f.name) + '">' +
      '<span class="slAbTag">' + esc(it.fileHit ? '匹配' : (a.name === '散图' ? a.cat + ' · 散图' : a.name)) + '</span>' +
    '</a>';
  }

  function blockHtml(q, res) {
    var shown = res.items.slice(0, MAX);
    var more = res.total > shown.length
      ? '<div class="slAbMore">已显示前 ' + shown.length + ' 张，共 ' + res.total + ' 张命中 · <a href="' +
        esc(albumUrl('q=' + encodeURIComponent(q))) + '" target="_blank" rel="noopener">在相册集里继续筛选</a></div>'
      : '';
    return '<div class="slAbHead">' +
        '<span class="slAbTitle"><i class="fa-solid fa-images"></i> 图片结果</span>' +
        '<span class="slAbSub">' + res.total + ' 张命中 · ' + res.albums + ' 个相册</span>' +
        '<a class="slAbAll" href="' + esc(albumUrl(q ? 'q=' + encodeURIComponent(q) : '')) + '" target="_blank" rel="noopener">打开相册集 <i class="fa-solid fa-arrow-right"></i></a>' +
      '</div>' +
      '<div class="slAbImgs">' + shown.map(imageCard).join('') + '</div>' + more;
  }

  function setStat(text) {
    var st = $('srStat');
    if (st) st.textContent = text;
  }

  function currentQ() {
    var k = $('kw');
    if (k && String(k.value || '').trim()) return String(k.value).trim();
    var sk = $('srKw');
    if (sk && String(sk.value || '').trim()) return String(sk.value).trim();
    return lastKw;
  }

  function closeTopSearch() {
    var panel = $('slTopSearch');
    if (!panel || !panel.classList.contains('on')) return;
    var x = $('slTopX');
    if (x) x.click();
  }

  function renderImages(q) {
    q = String(q || currentQ() || '').trim();
    if (!q) return;
    var box = $('srBody');
    if (!box) return;
    closeTopSearch();
    var my = ++reqSeq;
    siteCat = 'album';
    renderingImages = true;
    setActive('album');
    setStat('站内 · 图片 · 正在读取相册…');
    box.innerHTML = '<div class="sr-load"><span class="spin"></span>正在检索相册图片…</div>';
    fetchAlbums().then(function (albums) {
      if (my !== reqSeq) return;
      if (!albums.length) {
        renderingImages = false;
        setStat('站内 · 图片 · 相册索引不可用');
        box.innerHTML = '<div class="sr-empty">相册索引暂时读取不到<br>稍后再试，或直接打开「相册集」</div>';
        return;
      }
      var res = collect(q, albums);
      if (!res.items.length) {
        renderingImages = false;
        setStat('站内 · 图片 · 0 张命中');
        box.innerHTML = '<div class="sr-empty">「' + esc(q) + '」没有找到相关图片<br>换个关键词，或去「网页」看看站点结果</div>';
        return;
      }
      setStat('站内 · 图片 · ' + res.total + ' 张命中 · ' + res.albums + ' 个相册');
      box.innerHTML = '<div id="slAlbumBlock" class="full">' + blockHtml(q, res) + '</div>';
      box.scrollTop = 0;
      renderingImages = false;
    });
  }

  function restoreWeb() {
    var box = $('srBody');
    if (!box) return;
    siteCat = 'web';
    setActive('web');
    if (lastSiteHtml) {
      renderingImages = true;
      box.innerHTML = lastSiteHtml;
      if (lastSiteStat) setStat(lastSiteStat);
      else normalizeSiteStat();
      renderingImages = false;
      return;
    }
    var go = $('goSearch');
    if (go) go.click();
  }

  /* ---------- 站内搜索的分区标签 ---------- */
  function isSiteMode() {
    var b = document.querySelector('#mSwitch [data-m="site"]');
    return !!(b && b.classList.contains('on'));
  }

  function siteTab() {
    var tabs = $('srTabs');
    if (!tabs) return null;
    var t = $('slSiteImgTab');
    if (t) return t;
    t = document.createElement('button');
    t.id = 'slSiteImgTab';
    t.type = 'button';
    t.className = 'sr-tab';
    t.setAttribute('data-c', 'album');
    t.textContent = '图片';
    tabs.appendChild(t);
    return t;
  }

  function setActive(cat) {
    var tabs = $('srTabs');
    if (!tabs) return;
    [].forEach.call(tabs.children, function (b) {
      var c = b.getAttribute('data-c');
      if (c) b.classList.toggle('on', c === cat);
      else b.classList.remove('on');
    });
  }

  function fitBody() {
    var view = $('srView');
    var body = $('srBody');
    if (!view || !body) return;
    if (view.classList.contains('inline')) {
      body.style.top = ''; body.style.height = ''; body.style.bottom = '';
      return;
    }
    var top = view.querySelector('.sr-top');
    var h = top ? top.offsetHeight : 0;
    if (!h) return;
    body.style.top = h + 'px';
    body.style.bottom = 'auto';
    body.style.height = Math.max(0, view.clientHeight - h) + 'px';
  }

  function showSiteTabs() {
    var tabs = $('srTabs');
    if (!tabs) return;
    var t = siteTab();
    [].forEach.call(tabs.children, function (b) {
      var c = b.getAttribute('data-c');
      if (b.classList.contains('sr-back') || c === 'web' || c === 'album') b.style.display = '';
      else b.style.display = 'none';
    });
    if (t) t.style.display = '';
    setActive(siteCat);
    fitBody();
  }

  function hideAlbumTab() {
    var t = $('slSiteImgTab');
    if (t) t.style.display = 'none';
  }

  function normalizeSiteStat() {
    var st = $('srStat');
    if (!st) return;
    var t = String(st.textContent || '');
    if (!/^站内 · 网页/.test(t)) st.textContent = t.replace(/^站内 · /, '站内 · 网页 · ');
  }

  function syncTabs() {
    if (!isSiteMode()) { hideAlbumTab(); fitBody(); return; }
    showSiteTabs();
  }

  /* 站内结果出现时缓存「网页」这一页，供切回来时秒还原 */
  function onBodyChange() {
    if (!isSiteMode()) { hideAlbumTab(); fitBody(); return; }
    showSiteTabs();
    if (renderingImages) return;
    var box = $('srBody');
    if (!box) return;
    var html = box.innerHTML || '';
    if (!html.trim() || html.indexOf('sr-load') >= 0 || html.indexOf('slAlbumBlock') >= 0 || html.indexOf('sr-empty') >= 0) return;
    closeTopSearch();
    lastKw = currentQ();
    lastSiteHtml = html;
    lastSiteStat = ($('srStat') || {}).textContent || '';
    siteCat = 'web';
    setActive('web');
    normalizeSiteStat();
  }

  function onTabsClick(e) {
    if (!isSiteMode()) return;
    var b = e.target && e.target.closest ? e.target.closest('.sr-tab') : null;
    if (!b) return;
    var c = b.getAttribute('data-c');
    if (c !== 'web' && c !== 'album') return;
    e.preventDefault();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    else e.stopPropagation();
    if (c === 'album') renderImages(currentQ());
    else restoreWeb();
  }

  function initSiteSearch() {
    var tabs = $('srTabs');
    if (!tabs) return;
    siteTab();
    if (!tabs.__slAbCapture) {
      tabs.addEventListener('click', onTabsClick, true);
      tabs.__slAbCapture = true;
    }
    var box = $('srBody');
    if (box && !box.__slAbObs) {
      var mo = new MutationObserver(function () {
        setTimeout(onBodyChange, 60);
      });
      mo.observe(box, { childList: true, subtree: true });
      box.__slAbObs = true;
    }
    /* 模式切换按钮不是全局函数，只能听 DOM 状态 */
    var ms = $('mSwitch');
    if (ms && !ms.__slAbMode) {
      ms.addEventListener('click', function () { setTimeout(syncTabs, 40); }, true);
      ms.__slAbMode = true;
    }
    syncTabs();
    window.addEventListener('resize', fitBody, { passive: true });
  }

  /* ---------- 图片灯箱 ---------- */
  function lightbox() {
    var ov = $('slAbLight');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'slAbLight';
    ov.innerHTML = '<button class="slAbLightX" type="button" title="关闭">×</button>' +
      '<div class="slAbLightBox"><img id="slAbLightImg" alt=""><div class="slAbLightCap">' +
      '<b id="slAbLightName"></b><span id="slAbLightAlbum"></span></div>' +
      '<a id="slAbLightLink" class="slAbLightLink" target="_blank" rel="noopener">打开该相册 <i class="fa-solid fa-arrow-right"></i></a></div>';
    ov.addEventListener('click', function (e) {
      if (e.target === ov || (e.target.closest && e.target.closest('.slAbLightX'))) {
        ov.classList.remove('on');
        $('slAbLightImg').src = '';
      }
    });
    document.body.appendChild(ov);
    return ov;
  }

  function openLight(el) {
    var ov = lightbox();
    var img = $('slAbLightImg');
    img.src = el.getAttribute('data-full') || '';
    $('slAbLightName').textContent = el.getAttribute('data-name') || '';
    $('slAbLightAlbum').textContent = el.getAttribute('data-album') || '';
    var key = el.getAttribute('data-key') || '';
    $('slAbLightLink').href = albumUrl('album=' + encodeURIComponent(key));
    ov.classList.add('on');
  }

  /* ---------- 样式 ---------- */
  function style() {
    if ($('slAbStyle')) return;
    var s = document.createElement('style');
    s.id = 'slAbStyle';
    s.textContent = [
      '#slAlbumBlock{margin:0;padding:2px 2px 10px}',
      '#slAlbumBlock.full{padding:2px 0 10px}',
      '.slAbHead{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}',
      '.slAbTitle{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:800;color:#f2eaff;letter-spacing:.5px}',
      '.slAbTitle i{color:#c084fc}',
      '.slAbSub{font-size:11px;color:#9a8fc4;padding:2px 8px;border:1px solid rgba(168,85,247,.2);border-radius:20px;background:rgba(168,85,247,.07)}',
      '.slAbAll{margin-left:auto;font-size:11.5px;color:#c4b5fd;text-decoration:none;display:flex;align-items:center;gap:5px;opacity:.9}',
      '.slAbAll:hover{color:#fff;opacity:1}',
      '.slAbImgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(122px,1fr));gap:8px}',
      '.slAbImg{position:relative;display:block;aspect-ratio:1/1;border-radius:10px;overflow:hidden;',
      'border:1px solid rgba(168,85,247,.22);background:radial-gradient(circle at 50% 40%,rgba(124,58,237,.2),rgba(6,3,12,.92));',
      'transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease}',
      '.slAbImg:hover{transform:translateY(-2px) scale(1.01);border-color:rgba(192,132,252,.6);box-shadow:0 8px 22px rgba(124,58,237,.3)}',
      '.slAbImg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
      '.slAbTag{position:absolute;left:5px;bottom:5px;max-width:calc(100% - 10px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;',
      'font-size:9px;color:#efe9ff;background:rgba(6,3,12,.72);border:1px solid rgba(168,85,247,.28);padding:3px 6px;border-radius:7px}',
      '.slAbMore{margin-top:10px;font-size:10.5px;color:#8f84b8;line-height:1.7}',
      '.slAbMore a{color:#c4b5fd;text-decoration:none}',
      '#slAbLight{position:fixed;inset:0;z-index:2147482500;display:none;align-items:center;justify-content:center;',
      'background:rgba(3,1,8,.88);backdrop-filter:blur(8px);padding:22px}',
      '#slAbLight.on{display:flex}',
      '.slAbLightX{position:absolute;top:14px;right:18px;width:38px;height:38px;border-radius:50%;border:1px solid rgba(168,85,247,.4);',
      'background:rgba(20,10,38,.8);color:#e9d5ff;font-size:20px;cursor:pointer}',
      '.slAbLightBox{display:flex;flex-direction:column;max-width:min(920px,94vw);max-height:92vh;gap:10px}',
      '#slAbLightImg{max-width:100%;max-height:calc(92vh - 92px);object-fit:contain;border-radius:12px;border:1px solid rgba(168,85,247,.3);',
      'box-shadow:0 24px 70px rgba(0,0,0,.6);background:#0a0514}',
      '.slAbLightCap{display:flex;flex-direction:column;gap:2px;color:#efe9ff}',
      '.slAbLightCap b{font-size:13px}.slAbLightCap span{font-size:10.5px;color:#9a8fc4}',
      '.slAbLightLink{align-self:flex-start;font-size:11.5px;color:#c4b5fd;text-decoration:none;display:flex;gap:5px;align-items:center}',
      '@media(max-width:560px){.slAbImgs{grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:7px}.slAbAll{display:none}}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }

  function init() {
    style();
    addAlbumEntry();
    initSiteSearch();
    setTimeout(initSiteSearch, 300);
    var mo = new MutationObserver(function () {
      if (!$('albumC')) addAlbumEntry();
      if (!$('slSiteImgTab')) initSiteSearch();
    });
    try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('#slAlbumBlock .slAbImg') : null;
      if (!a) return;
      if (a.getAttribute('data-full') && (e.button === 0 || e.button == null)) {
        e.preventDefault();
        openLight(a);
      }
    });
    setTimeout(fetchAlbums, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
