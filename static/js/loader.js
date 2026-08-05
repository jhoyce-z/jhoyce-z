/* ==========================================================
   loader.js — Pantalla de carga tipo boot de terminal
   ========================================================== */
(function () {
  'use strict';

  var revisit = false;
  try { revisit = !!sessionStorage.getItem('jz-booted'); } catch (e) {}
  var SPEED = revisit ? 0.5 : 1.4;

  var screen = document.createElement('div');
  screen.id = 'loading-screen';
  screen.innerHTML =
    '<div class="loader-logo">Jhoyce<span>-z</span></div>' +
    '<div class="boot-text" id="boot-text"></div>' +
    '<div class="loader-bar"><div class="loader-bar-fill" id="loader-bar-fill"></div></div>';
  document.body.appendChild(screen);
  document.body.style.overflow = 'hidden';

  var LINES = [
    ['> Initializing Jhoyce-z Portfolio System...', 'info'],
    ['[  OK  ] Loading core modules', 'success'],
    ['[  OK  ] Starting design system', 'success'],
    ['[  OK  ] Initializing animations', 'success'],
    ['[  OK  ] Loading skill matrix', 'success'],
    ['[  OK  ] Connecting to projects DB', 'success'],
    ['[ WARN ] Enhanced Edition v2.0 detected', 'warning'],
    ['[  OK  ] System ready. Welcome, Juan Didy.', 'success']
  ];

  var bootText = screen.querySelector('#boot-text');
  var fill = screen.querySelector('#loader-bar-fill');

  LINES.forEach(function (line, i) {
    setTimeout(function () {
      var div = document.createElement('div');
      div.className = line[1];
      div.textContent = line[0];
      bootText.appendChild(div);
      fill.style.width = ((i + 1) / LINES.length) * 100 + '%';
    }, i * 280 * SPEED);
  });

  setTimeout(function () {
    screen.classList.add('hidden');
    document.body.style.overflow = '';
    try { sessionStorage.setItem('jz-booted', '1'); } catch (e) {}
    setTimeout(function () { screen.remove(); }, 900);
  }, (LINES.length * 280 + 500) * SPEED);
})();