// Install page: show the steps for one platform (LG webOS or Android TV). #android in the address picks
// Android; the choice is kept for the next visit. Without JavaScript both sections stay visible.
(function () {
  var sw = document.querySelector('.platform-switch');
  if (!sw) return;
  document.documentElement.className += ' js';
  var buttons = sw.querySelectorAll('button');
  var sections = document.querySelectorAll('.platform');
  function show(p) {
    for (var i = 0; i < sections.length; i++) sections[i].hidden = sections[i].getAttribute('data-platform') !== p;
    for (var j = 0; j < buttons.length; j++) buttons[j].setAttribute('aria-pressed', String(buttons[j].getAttribute('data-platform') === p));
  }
  function stored() { try { return localStorage.getItem('nyvy-platform'); } catch (e) { return null; } }
  for (var k = 0; k < buttons.length; k++) {
    buttons[k].addEventListener('click', function () {
      var p = this.getAttribute('data-platform');
      show(p);
      try { localStorage.setItem('nyvy-platform', p); } catch (e) {}
      history.replaceState(null, '', p === 'android' ? '#android' : location.pathname + location.search);
    });
  }
  var first = location.hash === '#android' ? 'android' : location.hash === '#lg' ? 'lg' : stored() || 'lg';
  show(first === 'android' ? 'android' : 'lg');
  sw.hidden = false;
})();
