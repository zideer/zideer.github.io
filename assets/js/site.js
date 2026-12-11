(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  root.classList.remove('no-js');

  /* ----------------------------------------------------------------------
     Mobile menu
     ---------------------------------------------------------------------- */

  var toggle = doc.querySelector('.menu-toggle');
  var menu = doc.getElementById('mobile-menu');
  var header = doc.querySelector('.site-header');

  function closeMenu() {
    if (!toggle || !menu || menu.hidden) return;
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', toggle.getAttribute('data-open-label') || 'Open menu');
    doc.body.classList.remove('nav-open');
  }

  function openMenu() {
    if (!toggle || !menu) return;
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', toggle.getAttribute('data-close-label') || 'Close menu');
    doc.body.classList.add('nav-open');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      if (menu.hidden) {
        openMenu();
      } else {
        closeMenu();
      }
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });

    doc.addEventListener('click', function (event) {
      if (menu.hidden) return;
      if (header && !header.contains(event.target)) closeMenu();
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });

    var desktop = window.matchMedia('(min-width: 901px)');
    var onChange = function (event) {
      if (event.matches) closeMenu();
    };
    if (desktop.addEventListener) {
      desktop.addEventListener('change', onChange);
    } else if (desktop.addListener) {
      desktop.addListener(onChange);
    }
  }

  /* ----------------------------------------------------------------------
     Language preference
     ---------------------------------------------------------------------- */

  doc.addEventListener('click', function (event) {
    var link = event.target.closest('a[data-lang-link]');
    if (!link) return;
    try {
      localStorage.setItem('zideer.lang', link.getAttribute('data-lang-link'));
    } catch (error) {
      /* Storage may be unavailable in private modes; navigation still works. */
    }
  });

  /* ----------------------------------------------------------------------
     Daily curiosity — rotate by the visitor's local calendar day
     ---------------------------------------------------------------------- */

  var rotator = doc.querySelector('[data-curiosity-rotator]');
  if (rotator) {
    var items = rotator.querySelectorAll('[data-curiosity-item]');
    if (items.length > 1) {
      var now = new Date();
      var localDay = Math.floor(
        new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000
      );
      var index = ((localDay % items.length) + items.length) % items.length;
      for (var i = 0; i < items.length; i += 1) {
        items[i].hidden = i !== index;
      }
    }
  }

  /* ----------------------------------------------------------------------
     Explained quizzes
     ---------------------------------------------------------------------- */

  var questions = doc.querySelectorAll('[data-quiz-question]');
  Array.prototype.forEach.call(questions, function (question) {
    var quiz = question.closest('.quiz');
    var options = question.querySelectorAll('[data-correct]');
    var feedback = question.querySelector('.quiz-feedback');
    var explain = question.querySelector('.quiz-explain');
    var answered = false;

    Array.prototype.forEach.call(options, function (option) {
      option.addEventListener('click', function () {
        if (answered) return;
        answered = true;

        var isCorrect = option.getAttribute('data-correct') === 'true';
        var correct = question.querySelector('[data-correct="true"]');

        if (correct) correct.classList.add('is-correct');
        if (!isCorrect) option.classList.add('is-wrong');

        option.setAttribute('aria-pressed', 'true');

        Array.prototype.forEach.call(options, function (other) {
          other.disabled = true;
          if (other !== option) other.setAttribute('aria-pressed', 'false');
        });

        if (feedback && quiz) {
          var message = isCorrect
            ? quiz.getAttribute('data-correct-msg')
            : quiz.getAttribute('data-wrong-msg');
          if (message) feedback.textContent = message;
          feedback.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
        }

        if (explain) explain.hidden = false;
      });
    });
  });

  /* ----------------------------------------------------------------------
     Scroll reveals
     ---------------------------------------------------------------------- */

  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceMotion = motionQuery.matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealSelector = [
      '.section-head',
      '.article-lead',
      '.article-art-frame',
      '.guess-card',
      '.fun-fact',
      '.activity-card',
      '.takeaways',
      '.sources',
      '.theme-card',
      '.story-tile',
      '.story-feature',
      '.story-mini',
      '.value-card',
      '.method-step',
      '.quiz',
      '.closing-panel',
      '.stat-board',
      '.daily-stage',
      '.privacy-section'
    ].join(',');
    var revealGroups = '.theme-grid,.story-grid,.method-grid,.value-grid';

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    Array.prototype.forEach.call(doc.querySelectorAll(revealSelector), function (el) {
      if (el.closest('[hidden]')) return;
      var group = el.parentElement && el.parentElement.closest(revealGroups);
      if (group) {
        var peers = Array.prototype.filter.call(group.children, function (child) {
          return child.matches(revealSelector);
        });
        var order = peers.indexOf(el);
        if (order > 0) {
          el.style.setProperty('--reveal-delay', Math.min(order, 5) * 70 + 'ms');
        }
      }
      el.classList.add('reveal');
      revealObserver.observe(el);
    });

    root.classList.add('js-motion');
  }

  /* ----------------------------------------------------------------------
     Hero parallax
     ---------------------------------------------------------------------- */

  var heroArt = doc.querySelector('.hero-art-frame');
  if (heroArt && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    var heroParallax = function (event) {
      var rect = heroArt.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      heroArt.style.setProperty('--tilt', (x * 2.4).toFixed(2) + 'deg');
    };
    var heroReset = function () {
      heroArt.style.removeProperty('--tilt');
    };
    heroArt.addEventListener('pointermove', heroParallax);
    heroArt.addEventListener('pointerleave', heroReset);
  }

  /* ----------------------------------------------------------------------
     Magic wand cursor and click sparkles
     ---------------------------------------------------------------------- */

  var finePointer = window.matchMedia('(pointer: fine)').matches;

  if (finePointer && !reduceMotion) {
    var wand = doc.createElement('div');
    wand.className = 'magic-cursor';
    wand.setAttribute('aria-hidden', 'true');
    wand.innerHTML =
      '<svg class="wand" viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">' +
      '<circle class="wand-glow" cx="12" cy="12" r="6" fill="rgba(255,201,40,0.32)"/>' +
      '<path d="M15.5 15.5 L41 41" stroke="#6f4318" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M15.5 15.5 L41 41" stroke="#b97f3e" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M12 2.4 L14.7 8.3 L21.3 9.2 L16.5 13.7 L17.7 20.2 L12 17 L6.3 20.2 L7.5 13.7 L2.7 9.2 L9.3 8.3 Z" fill="#ffc928" stroke="#e39c00" stroke-width="1" stroke-linejoin="round"/>' +
      '<circle cx="20" cy="8" r="1.4" fill="#ff8a1f"/>' +
      '<circle cx="5" cy="16" r="1.2" fill="#ff8a1f"/>' +
      '</svg>';
    doc.body.appendChild(wand);
    doc.body.classList.add('has-magic-cursor');

    var wandX = -100;
    var wandY = -100;
    var wandShown = false;

    var moveWand = function (event) {
      wandX = event.clientX;
      wandY = event.clientY;
      wand.style.transform = 'translate3d(' + (wandX - 9) + 'px,' + (wandY - 8) + 'px,0)';
      if (!wandShown) {
        wandShown = true;
        wand.classList.add('is-visible');
      }
    };

    doc.addEventListener('pointermove', moveWand, { passive: true });

    doc.addEventListener('pointerdown', function (event) {
      if (event.button !== 0) return;
      var burst = 7;
      for (var s = 0; s < burst; s += 1) {
        var spark = doc.createElement('span');
        spark.className = 'click-spark' + (s % 3 === 0 ? ' is-star' : '');
        var angle = (Math.PI * 2 * s) / burst + Math.random() * 0.5;
        var distance = 22 + Math.random() * 34;
        spark.style.left = event.clientX + 'px';
        spark.style.top = event.clientY + 'px';
        spark.style.setProperty('--size', (4 + Math.random() * 6).toFixed(1) + 'px');
        spark.style.setProperty('--dx', (Math.cos(angle) * distance).toFixed(1) + 'px');
        spark.style.setProperty('--dy', (Math.sin(angle) * distance - 8).toFixed(1) + 'px');
        doc.body.appendChild(spark);
        (function (node) {
          node.addEventListener('animationend', function () {
            if (node.parentNode) node.parentNode.removeChild(node);
          });
        })(spark);
      }
    });

    doc.addEventListener('pointerleave', function () {
      wand.classList.remove('is-visible');
      wandShown = false;
    });
  }

  /* ----------------------------------------------------------------------
     Reading progress
     ---------------------------------------------------------------------- */

  var progress = doc.querySelector('.reading-progress');
  if (progress) {
    var fill = progress.firstElementChild;
    if (fill) {
      progress.hidden = false;
      var ticking = false;

      var update = function () {
        ticking = false;
        var max = root.scrollHeight - root.clientHeight;
        var ratio = max > 0 ? Math.min(1, Math.max(0, root.scrollTop / max)) : 0;
        fill.style.width = (ratio * 100).toFixed(2) + '%';
      };

      var request = function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      };

      window.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', request);
      update();
    }
  }
})();
