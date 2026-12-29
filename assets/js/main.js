(function () {
  var t = document.querySelector('.top__toggle'), n = document.getElementById('nav');
  if (t && n) t.addEventListener('click', function () {
    var open = n.classList.toggle('is-open');
    t.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('[data-pause]').forEach(function (b) {
    b.addEventListener('click', function () {
      var off = b.closest('.reviews').classList.toggle('is-paused');
      b.textContent = off ? 'Resume scrolling' : 'Pause scrolling';
    });
  });
})();
