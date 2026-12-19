(function () {
  var LANGS = ['zh-Hant', 'zh-Hans', 'ja', 'ko', 'en', 'fr', 'de', 'es'];

  function pick() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (LANGS.indexOf(h) >= 0) return h;
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase();
      if (l.indexOf('zh') === 0) {
        return /hant|tw|hk|mo/.test(l) ? 'zh-Hant' : 'zh-Hans';
      }
      var p = l.split('-')[0];
      if (LANGS.indexOf(p) >= 0) return p;
    }
    return 'en';
  }

  function show(lang) {
    document.documentElement.lang = lang;
    var secs = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < secs.length; i++) {
      var on = secs[i].getAttribute('data-lang') === lang;
      secs[i].hidden = !on;
      if (on && secs[i].getAttribute('data-title')) {
        document.title = secs[i].getAttribute('data-title');
      }
    }
    var links = document.querySelectorAll('nav.langs a');
    for (var j = 0; j < links.length; j++) {
      if (links[j].getAttribute('href') === '#' + lang) {
        links[j].setAttribute('aria-current', 'true');
      } else {
        links[j].removeAttribute('aria-current');
      }
    }
  }

  document.documentElement.className += ' js';
  show(pick());
  window.addEventListener('hashchange', function () { show(pick()); });
})();
