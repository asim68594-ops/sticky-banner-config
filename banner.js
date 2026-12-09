(function () {
  function init() {
  var CONFIG_URL = 'https://raw.githubusercontent.com/asim68594-ops/sticky-banner-config/main/banner-config.json';
  var IMAGE_URL = 'https://raw.githubusercontent.com/asim68594-ops/sticky-banner-config/main/banner.jpg';
  var LINK_URL = 'https://a.techmass.shop/best-crm-software-small-business/';

  var css = '.tm-sticky-square{position:fixed;left:50%;bottom:16px;transform:translateX(-50%) translateY(120%);width:min(728px,calc(100vw - 32px));height:90px;z-index:9999;border:3px solid #f5a623;border-radius:12px;overflow:hidden;background:#0f2a4a;box-shadow:0 8px 30px rgba(0,0,0,.35);transition:transform .5s ease;}'
    + '.tm-sticky-square.tm-show{transform:translateX(-50%) translateY(0);}'
    + '.tm-sticky-square a{display:block;width:100%;height:100%;}'
    + '.tm-sticky-square img{width:100%;height:100%;object-fit:cover;object-position:center;display:block;}'
    + '.tm-sticky-close{position:absolute;top:6px;right:6px;width:28px;height:28px;border:none;border-radius:50%;background:#0f2a4a;color:#fff;font-size:18px;line-height:1;cursor:pointer;z-index:2;}'
    + 'body{padding-bottom:110px;}'
    + '.tm-sticky-square.tm-top{top:0;bottom:auto;transform:translateX(-50%) translateY(-120%);}'
    + '.tm-sticky-square.tm-top.tm-show{transform:translateX(-50%) translateY(0);}'
    + 'body.tm-top-active{padding-top:110px;padding-bottom:0;}'
    + '@media (max-width:600px){.tm-sticky-square{width:calc(100vw - 24px);height:100px;bottom:12px;}body{padding-bottom:120px;}.tm-sticky-square.tm-top{top:0;bottom:auto;}body.tm-top-active{padding-top:120px;padding-bottom:0;}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.className = 'tm-sticky-square';
  box.id = 'tmStickySquare';
  box.innerHTML = '<a href="' + LINK_URL + '" title="Best CRM Software for Small Business in 2026"><img src="' + IMAGE_URL + '" alt="Best CRM Software for Small Business in 2026"></a><button class="tm-sticky-close" id="tmStickyClose" aria-label="Close">&times;</button>';
  document.body.appendChild(box);

  var closeBtn = document.getElementById('tmStickyClose');

  function getHourInTimezone(timezone) {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: timezone, hour: 'numeric', hour12: false }).formatToParts(new Date());
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === 'hour') {
          var h = parseInt(parts[i].value, 10);
          return h === 24 ? 0 : h;
        }
      }
    } catch (e) {}
    return new Date().getHours();
  }

  function isActiveTime(cfg) {
    var hour = getHourInTimezone(cfg.timezone || 'Asia/Karachi');
    var start = cfg.startHour, end = cfg.endHour;
    if (start < end) return hour >= start && hour < end;
    return hour >= start || hour < end;
  }

  function showBanner() {
    setTimeout(function () { box.classList.add('tm-show'); }, 300);
  }

  function blockBanner() {
    box.style.display = 'none';
    document.body.style.paddingBottom = '0';
    document.body.style.paddingTop = '0';
    document.body.classList.remove('tm-top-active');
  }

  function applyPosition(cfg) {
    if (cfg && cfg.position === 'top') {
      box.classList.add('tm-top');
      document.body.classList.add('tm-top-active');
      document.body.style.paddingBottom = '0';
    }
  }

  fetch(CONFIG_URL + '?t=' + Date.now(), { cache: 'no-store' })
    .then(function (res) { return res.json(); })
    .then(function (cfg) {
      if (!cfg || cfg.enabled === false) { blockBanner(); return; }
      if (cfg.link) { var a = box.querySelector('a'); if (a) a.href = cfg.link; }
      if (cfg.image) { var img = box.querySelector('img'); if (img) img.src = cfg.image; }
      applyPosition(cfg);
      return fetch('https://ipwho.is/')
        .then(function (res) { return res.json(); })
        .then(function (data) {
          var blocked = cfg.blockedCountries || ['PK'];
          if (data && blocked.indexOf(data.country_code) !== -1) { blockBanner(); }
          else if (!isActiveTime(cfg)) { blockBanner(); }
          else { showBanner(); }
        });
    })
    .catch(function () { blockBanner(); });

  if (closeBtn) {
    closeBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      box.style.display = 'none';
      document.body.style.paddingBottom = '0';
      document.body.style.paddingTop = '0';
      document.body.classList.remove('tm-top-active');
    });
  }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
