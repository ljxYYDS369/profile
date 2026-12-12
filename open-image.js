/* 双击图片在当前页放大查看（遮罩层），不跳新标签 */
(function () {
  var box, bigImg;

  function ensure() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', '图片预览');

    bigImg = document.createElement('img');
    bigImg.alt = '';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lightbox-close';
    btn.setAttribute('aria-label', '关闭预览');
    btn.textContent = '×';

    box.appendChild(bigImg);
    box.appendChild(btn);
    document.body.appendChild(box);

    box.addEventListener('click', close);          // 点空白关闭
    btn.addEventListener('click', close);
    bigImg.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  function open(src) {
    if (!src) return;
    ensure();
    bigImg.src = src;
    box.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    if (!box || !box.classList.contains('is-open')) return;
    box.classList.remove('is-open');
    bigImg.removeAttribute('src');
    document.body.style.overflow = '';
  }

  // 双击任意作品图放大
  document.addEventListener('dblclick', function (e) {
    var img = e.target.closest && e.target.closest('.shot img');
    if (!img) return;
    open(img.currentSrc || img.src);
  });

  // 荣誉页那种包了链接的证书，单击也走页内预览
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.shot-open');
    if (!a) return;
    e.preventDefault();
    open(a.getAttribute('href'));
  });

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.shot img').forEach(function (img) {
      img.title = img.closest('a') ? '点击放大查看' : '双击放大查看';
    });
  });
})();
