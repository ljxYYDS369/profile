/* 双击任意图片（.shot 里的 img）在新标签打开原图 */
(function () {
  document.addEventListener('dblclick', function (e) {
    var img = e.target.closest && e.target.closest('.shot img');
    if (!img) return;
    if (e.target.closest('a')) return; // 已经包了链接的（荣誉页证书）不再处理
    var src = img.currentSrc || img.src;
    if (!src) return;
    window.open(src, '_blank', 'noopener');
  });

  // 给可双击的图加一点提示
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.shot img').forEach(function (img) {
      if (img.closest('a')) return;
      img.title = '双击查看原图';
    });
  });
})();
