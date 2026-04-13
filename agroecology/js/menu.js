/* menu.js - ハンバーガーメニュー開閉 + 「もっと見る」展開 + ヒーローカルーセル */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    // ========== ヒーローカルーセル ==========
    var carousel = document.querySelector('.hero-carousel');
    if (carousel) {
      var slides   = carousel.querySelectorAll('.hero-carousel__slide');
      var dots     = carousel.querySelectorAll('.hero-carousel__dot');
      var track    = carousel.querySelector('.hero-carousel__track');
      var btnPrev  = carousel.querySelector('.hero-carousel__arrow--prev');
      var btnNext  = carousel.querySelector('.hero-carousel__arrow--next');
      var btnPause = carousel.querySelector('.hero-carousel__pause');
      var current  = 0;
      var total    = slides.length;
      var timer;
      var isPaused = false;
      var INTERVAL = 5000;

      function goTo(index) {
        slides[current].classList.remove('is-active');
        dots[current].classList.remove('is-active');
        current = (index + total) % total;
        slides[current].classList.add('is-active');
        dots[current].classList.add('is-active');
      }

      function startAuto() {
        if (isPaused) { return; }
        clearInterval(timer);
        track.setAttribute('aria-live', 'off');
        timer = setInterval(function () { goTo(current + 1); }, INTERVAL);
      }

      function stopAuto() {
        clearInterval(timer);
        track.setAttribute('aria-live', 'polite');
      }

      function resetAuto() {
        if (!isPaused) { startAuto(); }
      }

      // Pause/Play ボタン
      if (btnPause) {
        btnPause.addEventListener('click', function () {
          isPaused = !isPaused;
          if (isPaused) {
            stopAuto();
            btnPause.setAttribute('aria-label', 'スライドショーを再開');
            btnPause.textContent = '▶';
            carousel.classList.add('is-paused');
          } else {
            startAuto();
            btnPause.setAttribute('aria-label', 'スライドショーを一時停止');
            btnPause.innerHTML = '&#9646;&#9646;';
            carousel.classList.remove('is-paused');
          }
        });
      }

      if (btnPrev) {
        btnPrev.addEventListener('click', function () { goTo(current - 1); resetAuto(); });
      }
      if (btnNext) {
        btnNext.addEventListener('click', function () { goTo(current + 1); resetAuto(); });
      }
      dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
          goTo(parseInt(dot.dataset.index, 10));
          resetAuto();
        });
      });

      // ホバー中は自動切り替えを一時停止
      carousel.addEventListener('mouseenter', function () { if (!isPaused) { clearInterval(timer); } });
      carousel.addEventListener('mouseleave', function () { startAuto(); });

      // キーボードフォーカスが入ったときも一時停止（WCAG 2.2.2）
      carousel.addEventListener('focusin', function () { if (!isPaused) { clearInterval(timer); } });
      carousel.addEventListener('focusout', function (e) {
        if (!carousel.contains(e.relatedTarget)) { startAuto(); }
      });

      // 左右矢印キーでスライド切り替え
      carousel.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft')  { goTo(current - 1); resetAuto(); }
        if (e.key === 'ArrowRight') { goTo(current + 1); resetAuto(); }
      });

      startAuto();
    }
    // ========== ここまでカルーセル ==========

    // 「もっと見る」ボタン共通処理
    document.querySelectorAll('.show-more-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var container = btn.closest('section') || btn.parentElement;
        container.querySelectorAll('.is-hidden').forEach(function (el) {
          el.classList.remove('is-hidden');
        });
        btn.style.display = 'none';
      });
    });

    var hamburger = document.querySelector('.hamburger');
    var mobileMenu = document.querySelector('.mobile-menu');

    if (!hamburger || !mobileMenu) return;

    function closeMenu(returnFocus) {
      hamburger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      hamburger.setAttribute('aria-label', 'メニューを開く');
      hamburger.setAttribute('aria-expanded', 'false');
      if (returnFocus) { hamburger.focus(); }
    }

    hamburger.setAttribute('aria-expanded', 'false');

    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Escキーでメニューを閉じ、フォーカスをハンバーガーボタンへ戻す
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && hamburger.classList.contains('is-open')) {
        closeMenu(true);
      }
    });

    // メニュー外クリックで閉じる
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        closeMenu(false);
      }
    });

    // リサイズ時にモバイルメニューを閉じる（ハンバーガー表示ブレークポイントと合わせて 959px）
    window.addEventListener('resize', function () {
      if (window.innerWidth > 959) {
        closeMenu(false);
      }
    });
  });
}());
