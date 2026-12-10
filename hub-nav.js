/* EasyHR 도구 박스 공통 상단 메뉴
 * 사용법: 각 페이지의 </body> 바로 앞에 한 줄 추가
 *   <script src="/hub-nav.js"></script>
 * 메뉴를 늘리려면 아래 LINKS 배열에 한 줄만 추가하면 모든 페이지에 반영됩니다.
 * - 현재 위치는 주소(path)로 자동 판별해 연한 파란 배경으로 표시합니다.
 * - 다른 페이지 안에 iframe으로 들어간 경우(예: 성과평가 사용설명 창)에는 표시하지 않습니다.
 * - 공통 규격: 높이 56px · 흰 배경 · 테두리 #E2E7EF · 포인트 #315F96
 */
(function () {
  if (document.getElementById('easyhr-hub-nav')) return;
  try { if (window.top !== window.self) return; } catch (e) { return; }

  var LINKS = [
    { href: '/',            label: '도구 박스 홈',     match: 'exact' },
    { href: '/main/',       label: 'easyhr',           match: 'prefix' },
    { href: '/evaluation/', label: '성과평가',         match: 'prefix' },
    { href: '/leave/',      label: '연차계산',         match: 'prefix' },
    { href: '/office/',     label: '직장생활 패키지',  match: 'prefix' }
  ];

  var path = location.pathname;
  var css = document.createElement('style');
  css.textContent =
    '#easyhr-hub-nav{box-sizing:border-box;position:relative;z-index:50;width:100%;height:56px;background:#fff;' +
    'border-bottom:1px solid #E2E7EF;display:flex;align-items:center;gap:20px;padding:0 20px;' +
    'font:500 14px/1 "Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif;color:#68768A}' +
    '#easyhr-hub-nav .hub-brand{flex:none;display:flex;align-items:center;gap:9px;color:#202B3C;font-weight:700;font-size:15px;text-decoration:none;letter-spacing:-.01em}' +
    '#easyhr-hub-nav .hub-logo{width:26px;height:26px;border-radius:7px;background:#315F96;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;letter-spacing:-.02em}' +
    '#easyhr-hub-nav .hub-menu{flex:1;min-width:0;display:flex;align-items:center;justify-content:flex-start;gap:4px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
    '#easyhr-hub-nav .hub-menu::-webkit-scrollbar{display:none}' +
    '#easyhr-hub-nav .hub-menu a:first-child{margin-left:auto}' +
    '#easyhr-hub-nav .hub-menu a{flex:none;white-space:nowrap;color:#68768A;text-decoration:none;padding:9px 14px;border-radius:8px;font-size:14px;font-weight:500;transition:background .15s,color .15s}' +
    '#easyhr-hub-nav .hub-menu a:hover{background:#F0F4F9;color:#202B3C}' +
    '#easyhr-hub-nav .hub-menu a.is-here{background:#E8EFF7;color:#315F96;font-weight:700}' +
    'body.dark #easyhr-hub-nav{background:#17233a;border-bottom-color:rgba(255,255,255,.1);color:#aebbd0}' +
    'body.dark #easyhr-hub-nav .hub-brand{color:#fff}' +
    'body.dark #easyhr-hub-nav .hub-menu a{color:#aebbd0}' +
    'body.dark #easyhr-hub-nav .hub-menu a:hover{background:rgba(255,255,255,.08);color:#fff}' +
    'body.dark #easyhr-hub-nav .hub-menu a.is-here{background:rgba(255,255,255,.14);color:#fff}' +
    '@media(max-width:640px){#easyhr-hub-nav{gap:10px;padding:0 12px}#easyhr-hub-nav .hub-brand span.t{display:none}}' +
    '@media print{#easyhr-hub-nav{display:none!important}}';
  document.head.appendChild(css);

  /* 페이지마다 있는 전역 nav{} 스타일이 번지지 않도록 nav 대신 div(role=navigation)를 사용 */
  var bar = document.createElement('div');
  bar.id = 'easyhr-hub-nav';
  bar.setAttribute('role', 'navigation');
  bar.setAttribute('aria-label', 'EasyHR 도구 박스 메뉴');

  var brand = document.createElement('a');
  brand.className = 'hub-brand';
  brand.href = '/';
  brand.innerHTML = '<span class="hub-logo" aria-hidden="true">E</span><span class="t">EasyHR 도구 박스</span>';
  bar.appendChild(brand);

  var menu = document.createElement('div');
  menu.className = 'hub-menu';
  LINKS.forEach(function (l) {
    var a = document.createElement('a');
    a.href = l.href;
    a.textContent = l.label;
    var here = l.match === 'exact'
      ? (path === '/' || path === '/index.html')
      : path.indexOf(l.href) === 0;
    if (here) { a.className = 'is-here'; a.setAttribute('aria-current', 'page'); }
    menu.appendChild(a);
  });
  bar.appendChild(menu);

  document.body.insertBefore(bar, document.body.firstChild);
  /* 현재 메뉴가 가려져 있으면(좁은 화면) 보이는 위치로 스크롤 */
  var cur = menu.querySelector('.is-here');
  if (cur && cur.scrollIntoView) { try { menu.scrollLeft = cur.offsetLeft - 40; } catch (e) {} }
})();
