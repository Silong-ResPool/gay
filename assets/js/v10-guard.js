/* v10：详情页不展示数据文件路径（data/categories/*.js） */
(function () {
  var re = /data\/categories\/[A-Za-z0-9_-]+\.js/g;
  function scrub(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, hits = [];
    while ((n = w.nextNode())) if (re.test(n.nodeValue)) hits.push(n);
    hits.forEach(function (t) { t.nodeValue = t.nodeValue.replace(re, '').replace(/\s{2,}/g, ' ').trim(); });
    root.querySelectorAll('.detail__row').forEach(function (row) {
      var dt = row.querySelector('dt'), dd = row.querySelector('dd');
      if (!dt) return;
      var k = dt.textContent.trim(), v = dd ? dd.textContent.trim() : '';
      if (/^(数据文件|分类文件|仓库文件|数据源)$/.test(k)) { row.remove(); return; }
      if (k === '链接' && /^(apps|data|\.\.?)\//.test(v)) row.remove();
    });
    root.querySelectorAll('dt').forEach(function (dt) {
      if (/^(数据文件|分类文件|仓库文件)\s*$/.test(dt.textContent.trim()) && dt.parentElement) dt.parentElement.style.display = 'none';
    });
  }
  function boot() { scrub(document.body); new MutationObserver(function () { scrub(document.body); }).observe(document.body, { subtree: true, childList: true }); }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot();
})();
