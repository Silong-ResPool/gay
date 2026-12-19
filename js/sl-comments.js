/* 巳泷资源库 · 分类匿名评论区（Waline）
   纯原生 JS，无第三方依赖。评论内容全部以纯文本渲染，避免 XSS。
   接口：POST /api/comment   GET /api/comment?path=... */
(function () {
  'use strict';
  if (window.SL_COMMENTS_READY) return;
  window.SL_COMMENTS_READY = true;

  var BASE = 'https://silong-waline-pro.pages.dev';
  var CACHE_KEY = 'slc_cache_v1';
  var MAX_LEN = 500;
  var state = { catId: '', catName: '', path: '', page: 1, pageSize: 20, list: [], total: 0, loading: false, sending: false };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function escAttr(s) { return String(s == null ? '' : s); }

  function readCacheMap() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function readCache(path) {
    var map = readCacheMap();
    var v = map[path];
    return v && Array.isArray(v.list) ? v : null;
  }
  function writeCache(path, list, total) {
    try {
      var map = readCacheMap();
      map[path] = { list: list.slice(0, 60), total: total || list.length, t: Date.now() };
      var keys = Object.keys(map);
      if (keys.length > 60) keys.sort(function (a, b) { return (map[a].t || 0) - (map[b].t || 0); }).slice(0, keys.length - 60).forEach(function (k) { delete map[k]; });
      localStorage.setItem(CACHE_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function htmlToText(html) {
    if (html == null) return '';
    var s = String(html);
    if (s.indexOf('<') === -1) return s;
    s = s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|blockquote|pre)>/gi, '\n');
    try {
      var doc = new DOMParser().parseFromString(s, 'text/html');
      return (doc.body.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
    } catch (e) {
      return s.replace(/<[^>]+>/g, '').replace(/\n{3,}/g, '\n\n').trim();
    }
  }

  function fmtTime(v) {
    if (!v) return '';
    var d = new Date(v);
    if (isNaN(d.getTime())) return String(v).slice(0, 16);
    function p(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function normList(json) {
    var d = json && json.data != null ? json.data : json;
    var total = 0;
    if (Array.isArray(d)) { total = d.length; }
    else if (d && Array.isArray(d.data)) { total = Number(d.totalCount != null ? d.totalCount : (d.count != null ? d.count : (d.total != null ? d.total : d.data.length))) || d.data.length; d = d.data; }
    else if (d && Array.isArray(d.comments)) { total = Number(d.totalCount != null ? d.totalCount : d.comments.length) || d.comments.length; d = d.comments; }
    else { d = []; }
    return { list: d, total: total };
  }

  function errMessage(json, status) {
    var msg = json && (json.errmsg || json.message || json.error || '') || '';
    var code = String((json && (json.code || json.errno)) || '') + ' ' + msg;
    if (/TOO_FAST|too\s*fast|频繁/i.test(code)) return '提交太快啦，请稍等几十秒再试。';
    if (/DUPLICATE|重复/i.test(code)) return '这条内容你已经发过啦，不用重复提交。';
    if (/SPAM|垃圾|敏感|FORBIDDEN|WORD/i.test(code)) return '内容未通过校验，请修改后再试。';
    if (status === 404) return '评论服务接口未找到（404）。';
    if (msg) return msg;
    return '请求失败（HTTP ' + status + '）';
  }

  /* ---------- 构建弹窗 ---------- */
  var mask, panel, titleEl, subEl, listEl, moreWrap, moreBtn, formEl, textEl, countEl, submitBtn, msgEl, closeBtn;

  function ensureUi() {
    if (mask) return;
    mask = el('div', 'slc-mask'); mask.id = 'slcMask'; mask.hidden = true;
    panel = el('div', 'slc-panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-labelledby', 'slcTitle');
    var head = el('div', 'slc-head');
    var tbox = el('div', 'slc-tbox');
    titleEl = el('div', 'slc-title'); titleEl.id = 'slcTitle';
    subEl = el('div', 'slc-sub', '匿名评论区 · 无需登录 · 发布后即时显示');
    tbox.appendChild(titleEl); tbox.appendChild(subEl);
    closeBtn = el('button', 'slc-close', '✕'); closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', '关闭评论区');
    head.appendChild(tbox); head.appendChild(closeBtn);

    var body = el('div', 'slc-body');
    listEl = el('div', 'slc-list');
    moreWrap = el('div', 'slc-morewrap'); moreWrap.hidden = true;
    moreBtn = el('button', 'slc-more', '加载更多评论'); moreBtn.type = 'button';
    moreWrap.appendChild(moreBtn);
    body.appendChild(listEl); body.appendChild(moreWrap);

    formEl = el('div', 'slc-form');
    textEl = el('textarea', 'slc-text'); textEl.maxLength = MAX_LEN; textEl.rows = 3;
    textEl.placeholder = '说点什么…（匿名发布，最多 ' + MAX_LEN + ' 字）';
    var row = el('div', 'slc-row');
    countEl = el('span', 'slc-count', '0 / ' + MAX_LEN);
    submitBtn = el('button', 'slc-submit', '发布评论'); submitBtn.type = 'button';
    row.appendChild(countEl); row.appendChild(submitBtn);
    msgEl = el('div', 'slc-msg'); msgEl.setAttribute('aria-live', 'polite');
    formEl.appendChild(textEl); formEl.appendChild(row); formEl.appendChild(msgEl);

    panel.appendChild(head); panel.appendChild(body); panel.appendChild(formEl);
    mask.appendChild(panel);
    document.body.appendChild(mask);

    closeBtn.addEventListener('click', close);
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
    moreBtn.addEventListener('click', function () { loadPage(state.page + 1, false); });
    textEl.addEventListener('input', function () {
      if (textEl.value.length > MAX_LEN) textEl.value = textEl.value.slice(0, MAX_LEN);
      countEl.textContent = textEl.value.length + ' / ' + MAX_LEN;
      msgEl.textContent = '';
    });
    submitBtn.addEventListener('click', submit);
    textEl.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') submit();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mask && !mask.hidden) close();
    });
  }

  function setMsg(text, isErr) {
    msgEl.textContent = text || '';
    msgEl.className = 'slc-msg' + (isErr ? ' is-err' : text ? ' is-ok' : '');
  }

  function open(catId, catName) {
    var cid = String(catId || '');
    openPath('/cat/' + cid, String(catName || catId || '分类') + ' · 评论区', cid, String(catName || catId || '分类'));
  }
  function openPath(path, heading, catId, catName) {
    ensureUi();
    state.catId = String(catId || '');
    state.catName = String(catName || heading || '');
    state.path = String(path || '/cat/' + state.catId);
    state.page = 1; state.list = []; state.total = 0; state.loading = false; state.sending = false;
    if (mask.parentNode !== document.body) document.body.appendChild(mask);
    titleEl.textContent = heading || (state.catName + ' · 评论区');
    textEl.value = ''; countEl.textContent = '0 / ' + MAX_LEN; setMsg('');
    listEl.innerHTML = '';
    mask.hidden = false;
    document.documentElement.classList.add('slc-open');
    var cached = readCache(state.path);
    if (cached && cached.list.length) {
      state.list = cached.list.slice(); state.total = cached.total || cached.list.length;
      renderList(false);
      var tip = el('div', 'slc-tip', '已展示上次缓存的评论，正在刷新…');
      listEl.insertBefore(tip, listEl.firstChild);
    } else {
      renderLoading();
    }
    loadPage(1, true);
    setTimeout(function () { try { textEl.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  function close() {
    if (!mask) return;
    mask.hidden = true;
    document.documentElement.classList.remove('slc-open');
  }

  function renderLoading() {
    listEl.innerHTML = '';
    var box = el('div', 'slc-empty');
    box.appendChild(el('span', 'slc-spin'));
    box.appendChild(el('span', null, '正在加载评论…'));
    listEl.appendChild(box);
    moreWrap.hidden = true;
  }

  function renderError(text) {
    listEl.innerHTML = '';
    var box = el('div', 'slc-empty slc-empty--err');
    box.appendChild(el('div', 'slc-empty-title', '评论加载失败'));
    box.appendChild(el('div', 'slc-empty-text', text || '请稍后再试'));
    var retry = el('button', 'slc-retry', '重新加载'); retry.type = 'button';
    retry.addEventListener('click', function () { renderLoading(); loadPage(1, true); });
    box.appendChild(retry);
    listEl.appendChild(box);
    moreWrap.hidden = true;
  }

  function renderEmpty() {
    listEl.innerHTML = '';
    var box = el('div', 'slc-empty');
    box.appendChild(el('div', 'slc-empty-title', '还没有评论'));
    box.appendChild(el('div', 'slc-empty-text', '来留下第一条匿名评论吧，发布后会直接显示在这里。'));
    listEl.appendChild(box);
    moreWrap.hidden = true;
  }

  function buildItem(c) {
    var item = el('div', 'slc-item');
    var top = el('div', 'slc-item-top');
    var nick = (c && (c.nick || c.author)) ? String(c.nick || c.author) : '匿名用户';
    var avatar = el('span', 'slc-avatar', nick.slice(0, 1).toUpperCase());
    var meta = el('div', 'slc-meta');
    var name = el('div', 'slc-name', nick);
    var time = el('div', 'slc-time', fmtTime(c && (c.insertedAt || c.createdAt || c.time)));
    meta.appendChild(name); meta.appendChild(time);
    top.appendChild(avatar); top.appendChild(meta);
    if (c && String(c.status).toLowerCase() === 'waiting') {
      var badge = el('span', 'slc-badge', '待审核'); top.appendChild(badge);
    }
    var content = el('div', 'slc-content', htmlToText(c && (c.comment != null ? c.comment : c.content)));
    item.appendChild(top); item.appendChild(content);
    return item;
  }

  function renderList(append) {
    if (!append) listEl.innerHTML = '';
    var arr = state.list;
    if (!arr.length) { renderEmpty(); return; }
    var start = append ? listEl.querySelectorAll('.slc-item').length : 0;
    var frag = document.createDocumentFragment();
    arr.slice(start).forEach(function (c) { frag.appendChild(buildItem(c || {})); });
    if (append && listEl.querySelector('.slc-empty')) listEl.innerHTML = '';
    listEl.appendChild(frag);
    var remaining = state.total > arr.length;
    moreWrap.hidden = !remaining;
    moreBtn.textContent = '加载更多评论（还有 ' + Math.max(0, state.total - arr.length) + ' 条）';
  }

  function normalizeComment(c) {
    return c && typeof c === 'object' ? c : { comment: String(c == null ? '' : c) };
  }

  function loadPage(page, reset) {
    if (state.loading) return;
    state.loading = true;
    if (reset) state.page = 1;
    var url = BASE + '/api/comment?path=' + encodeURIComponent(state.path) + '&page=' + page + '&pageSize=' + state.pageSize + '&sortBy=insertedAt_desc';
    fetch(url, { method: 'GET', headers: { 'Accept': 'application/json' }, cache: 'no-store' })
      .then(function (res) {
        return res.text().then(function (txt) {
          var json = null; try { json = JSON.parse(txt); } catch (e) {}
          if (!res.ok) throw new Error(errMessage(json, res.status));
          if (json && (json.errno || json.code) && Number(json.errno || json.code) !== 0 && json.errno !== 200) {
            if (json.errno !== 0) throw new Error(json.errmsg || json.message || '评论服务返回错误');
          }
          return json || {};
        });
      })
      .then(function (json) {
        var norm = normList(json);
        var incoming = norm.list.map(normalizeComment);
        if (page === 1) state.list = incoming;
        else state.list = state.list.concat(incoming);
        if (norm.total == null) norm.total = state.list.length;
        state.total = norm.total;
        state.page = page;
        if (typeof state.total !== 'number' || isNaN(state.total)) state.total = state.list.length;
        if (page === 1) writeCache(state.path, state.list, state.total);
        renderList(page !== 1);
      })
      .catch(function (err) {
        var cached = readCache(state.path);
        if (cached && cached.list.length && page === 1) {
          state.list = cached.list.slice(); state.total = cached.total || cached.list.length;
          renderList(false);
          var tip = el('div', 'slc-tip slc-tip--err', '当前无法连接评论服务，展示的是上次缓存的内容。');
          listEl.insertBefore(tip, listEl.firstChild);
        } else if (page === 1) {
          renderError(err && err.message ? err.message : '网络不可用');
        } else {
          setMsg('加载更多失败：' + (err && err.message ? err.message : '网络不可用'), true);
        }
      })
      .then(function () { state.loading = false; });
  }

  function submit() {
    if (state.sending) return;
    var text = (textEl.value || '').trim();
    if (!text) { setMsg('先写点内容再发布吧。', true); try { textEl.focus(); } catch (e) {} return; }
    if (text.length > MAX_LEN) { setMsg('内容不能超过 ' + MAX_LEN + ' 字。', true); return; }
    state.sending = true;
    submitBtn.disabled = true;
    var old = submitBtn.textContent; submitBtn.textContent = '提交中…';
    setMsg('');
    fetch(BASE + '/api/comment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ comment: text, url: state.path })
    }).then(function (res) {
      return res.text().then(function (txt) {
        var json = null; try { json = JSON.parse(txt); } catch (e) {}
        if (!res.ok) throw new Error(errMessage(json, res.status));
        if (json && json.errno != null && Number(json.errno) !== 0) throw new Error(errMessage(json, res.status));
        if (json && json.success === false) throw new Error(errMessage(json, res.status));
        return json || {};
      });
    }).then(function () {
      var posted = textEl.value;
      textEl.value = '';
      countEl.textContent = '0 / ' + MAX_LEN;
      setMsg('评论已发布。', false);
      // 即刻显示（无需等待刷新/审核）
      try {
        state.list.unshift({ nick: '我', comment: posted, insertedAt: Date.now(), status: 'approved' });
        state.total = Math.max(state.total + 1, state.list.length);
        renderList(false);
      } catch (e) {}
      try { if (window.SL && SL.toast) SL.toast('评论已发布'); } catch (e) {}
    }).catch(function (err) {
      setMsg(err && err.message ? err.message : '提交失败，请稍后再试。', true);
    }).then(function () {
      state.sending = false;
      submitBtn.disabled = false;
      submitBtn.textContent = old;
    });
  }

  /* 事件委托：任何带 data-comments-cat 的元素点击都能打开评论区 */
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-comments-cat]') : null;
    if (!btn) return;
    e.preventDefault();
    open(btn.getAttribute('data-comments-cat'), btn.getAttribute('data-comments-name') || '');
  });

  window.SL_openCatComments = open;
  window.SL_COMMENTS = { open: open, openPath: openPath, close: close, base: BASE, pathFor: function (id) { return '/cat/' + escAttr(id); } };
})();