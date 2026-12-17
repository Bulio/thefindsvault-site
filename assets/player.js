// Il player di YouTube si crea solo al clic: prima non parte nessuna richiesta a Google.
document.addEventListener('click', function (ev) {
  var b = ev.target.closest && ev.target.closest('.yt-facade');
  if (!b) return;
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.yt) + '?autoplay=1';
  f.title = b.dataset.title || 'Video';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  b.parentNode.replaceChild(f, b);
});
