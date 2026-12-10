/* EasyHR 허브 공통 상단 이동바
 * 사용법: 각 페이지의 </body> 바로 앞에 한 줄 추가
 *   <script src="/hub-nav.js"></script>
 * 메뉴를 늘리려면 아래 LINKS 배열에 한 줄만 추가하면 모든 페이지에 반영됩니다.
 * (루트 / 는 도구 박스 첫 화면, 인사총관리는 /main/ 입니다.)
 */
(function () {
  if (document.getElementById('easyhr-hub-nav')) return;

  var LINKS = [
    { href: '/',            label: '🏠 도구 박스',        match: 'exact' },
    { href: '/main/',       label: '🏢 인사총관리',       match: 'prefix' },
    { href: '/evaluation/', label: '📊 성과평가',         match: 'prefix' },
    { href: '/leave/',      label: '📅 연차계산기 (인사담당자용·회계연도)', match: 'prefix' },
    { href: '/office/',     label: '🧰 직장생활 패키지',  match: 'prefix' }
  ];

  var path = location.pathname;
  var css = document.createElement('style');
  css.textContent =
    '#easyhr-hub-nav{box-sizing:border-box;width:100%;background:#17233a;color:#dbe6f8;' +
    'font:500 14px/1.2 "Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif;' +
    'padding:9px 14px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 6px}' +
    '#easyhr-hub-nav a{color:#dbe6f8;text-decoration:none;padding:6px 12px;border-radius:8px;white-space:nowrap}' +
    '#easyhr-hub-nav a:hover{background:rgba(255,255,255,.12)}' +
    '#easyhr-hub-nav a.is-here{background:#2563eb;color:#fff;font-weight:700}' +
    '@media print{#easyhr-hub-nav{display:none!important}}';
  document.head.appendChild(css);

  var bar = document.createElement('nav');
  bar.id = 'easyhr-hub-nav';
  bar.setAttribute('aria-label', 'EasyHR 사이트 이동');

  LINKS.forEach(function (l) {
    var a = document.createElement('a');
    a.href = l.href;
    a.textContent = l.label;
    var here = l.match === 'exact'
      ? (path === '/' || path === '/index.html')
      : path.indexOf(l.href) === 0;
    if (here) a.className = 'is-here';
    bar.appendChild(a);
  });

  document.body.insertBefore(bar, document.body.firstChild);
})();
