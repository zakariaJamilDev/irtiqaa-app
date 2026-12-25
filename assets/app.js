(function () {
  'use strict';

  // ── Google Play links ──
  // The destination is fixed; only validated campaign labels ever reach it.
  var PLAY = 'https://play.google.com/store/apps/details?id=com.zakaria.quranapp&referrer=';
  var SAFE_SRC = /^[a-zA-Z0-9_-]{1,32}$/;
  var SAFE_UTM = /^[a-zA-Z0-9._-]{1,64}$/;

  function buildPlayUrl(search) {
    var query = new URLSearchParams(search);
    var utm = { utm_source: 'landing', utm_medium: 'web', utm_campaign: 'irtiqaa_v21_site' };
    var src = query.get('src') || '';

    if (SAFE_SRC.test(src)) {
      utm.utm_campaign = 'irtiqaa_v21_' + src;
      if (src === 'feed' || src === 'reels' || src === 'stories') {
        utm.utm_source = 'facebook';
        utm.utm_medium = 'cpc';
      }
    }
    // Explicit utm_* parameters win over the src shortcut.
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (key) {
      var value = query.get(key) || '';
      if (SAFE_UTM.test(value)) utm[key] = value;
    });

    return PLAY + encodeURIComponent(Object.keys(utm).map(function (key) {
      return key + '=' + utm[key];
    }).join('&'));
  }

  try {
    var playUrl = buildPlayUrl(window.location.search);
    document.querySelectorAll('.js-play-cta').forEach(function (link) { link.href = playUrl; });
  } catch (e) { /* the default links in the HTML keep working */ }

  // ── Sticky bar: only once the hero has left the screen ──
  var bar = document.querySelector('.sticky-cta');
  var hero = document.querySelector('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    document.body.classList.add('has-sticky');
    new IntersectionObserver(function (entries) {
      var entry = entries[entries.length - 1];
      bar.classList.toggle('on', !entry.isIntersecting && entry.boundingClientRect.top < 0);
    }, { rootMargin: '-60px 0px 0px 0px' }).observe(hero);
  }

  // ── Mini quiz ──
  var quiz = document.querySelector('.quiz');
  if (quiz) {
    var options = Array.prototype.slice.call(quiz.querySelectorAll('.option'));
    options.forEach(function (option) {
      option.addEventListener('click', function () {
        var correct = option.hasAttribute('data-correct');
        options.forEach(function (o) {
          o.disabled = true;
          if (o.hasAttribute('data-correct')) o.classList.add('right');
        });
        if (!correct) option.classList.add('wrong');
        quiz.querySelector('.verdict').textContent = correct
          ? 'أحسنت! جواب صحيح'
          : 'قريب! الجواب الصحيح هو: النمل';
        var result = quiz.querySelector('.quiz-result');
        result.hidden = false;
        result.focus({ preventScroll: true });
        result.scrollIntoView({ block: 'nearest' });
      });
    });
  }

  // ── Screenshot lightbox (native dialog: Escape and focus are handled) ──
  var box = document.querySelector('.lightbox');
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  if (box && typeof box.showModal === 'function') {
    var image = box.querySelector('img');
    var caption = box.querySelector('figcaption');
    var current = 0;
    var show = function (index) {
      current = (index + shots.length) % shots.length;
      var thumb = shots[current].querySelector('img');
      image.src = shots[current].getAttribute('data-full');
      image.alt = thumb.alt;
      caption.textContent = shots[current].querySelector('span').textContent;
    };
    shots.forEach(function (shot, index) {
      shot.addEventListener('click', function () { show(index); box.showModal(); });
    });
    box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
    box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
    box.addEventListener('click', function (e) {
      if (!e.target.closest('button, img')) box.close();
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current + 1);   // right-to-left: left is forward
      if (e.key === 'ArrowRight') show(current - 1);
    });
  }
})();
