/* EasyHR 도구 박스 공통 상단 메뉴
 * 사용법: 각 페이지의 </body> 바로 앞에 한 줄 추가
 *   <script src="/hub-nav.js"></script>
 * 메뉴를 늘리려면 아래 LINKS 배열에 한 줄만 추가하면 모든 페이지에 반영됩니다.
 * - 현재 위치는 주소(path)로 자동 판별해 흰 알약(오렌지 글자)으로 표시합니다.
 * - 다른 페이지 안에 iframe으로 들어간 경우(예: 성과평가 사용설명 창)에는 표시하지 않습니다.
 * - 공통 규격: 높이 56px · 아이보리 배경 #FBF8F5 · 테두리 #E9E2DA · 포인트 #D66B45
 */
(function () {
  if (document.getElementById('easyhr-hub-nav')) return;
  try { if (window.top !== window.self) return; } catch (e) { return; }

  var LINKS = [
    { href: '/',            label: '도구 박스 홈',     match: 'exact' },
    { href: '/main/',       label: 'easyhr',           match: 'prefix' },
    { href: '/evaluation/', label: '성과평가',         match: 'prefix' },
    { href: '/leave/',      label: '연차계산',         match: 'prefix' },
    { href: '/office/',     label: '직장생활 패키지',  match: 'prefix' },
    { href: '/qna/',        label: '사례검색',         match: 'prefix' },
    { href: '/forms/',      label: '인사서식(참고용)', match: 'prefix' }
  ];

  var path = location.pathname;
  var css = document.createElement('style');
  css.textContent =
    '#easyhr-hub-nav{box-sizing:border-box;position:relative;z-index:50;width:100%;height:56px;background:#FBF8F5;' +
    'border-bottom:1px solid #E9E2DA;display:flex;align-items:center;gap:20px;padding:0 20px;' +
    'font:500 14px/1 "Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif;color:#6E675F}' +
    '#easyhr-hub-nav .hub-brand{flex:none;display:flex;align-items:center;gap:9px;color:#292725;font-weight:700;font-size:15px;text-decoration:none;letter-spacing:-.01em}' +
    '#easyhr-hub-nav .hub-logo{width:34px;height:34px;max-width:none;margin:0;display:block;border-radius:50%}' +
    '#easyhr-hub-nav .hub-menu{flex:1;min-width:0;display:flex;align-items:center;justify-content:flex-start;gap:4px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
    '#easyhr-hub-nav .hub-menu::-webkit-scrollbar{display:none}' +
    '#easyhr-hub-nav .hub-menu a:first-child{margin-left:auto}' +
    '#easyhr-hub-nav .hub-menu a{flex:none;white-space:nowrap;color:#6E675F;text-decoration:none;padding:9px 16px;border-radius:999px;border:1px solid transparent;font-size:14px;font-weight:500;transition:background .15s,color .15s}' +
    '#easyhr-hub-nav .hub-menu a:hover{background:#EFE8E1;color:#292725}' +
    '#easyhr-hub-nav .hub-menu a.is-here{background:#fff;border-color:#E9E2DA;color:#B4532F;font-weight:700}' +
    'body.dark #easyhr-hub-nav{background:#1c1a18;border-bottom-color:rgba(255,255,255,.1);color:#bdb5ab}' +
    'body.dark #easyhr-hub-nav .hub-brand{color:#fff}' +
    'body.dark #easyhr-hub-nav .hub-menu a{color:#bdb5ab}' +
    'body.dark #easyhr-hub-nav .hub-menu a:hover{background:rgba(255,255,255,.08);color:#fff}' +
    'body.dark #easyhr-hub-nav .hub-menu a.is-here{background:rgba(255,255,255,.14);border-color:transparent;color:#fff}' +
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
  brand.innerHTML = '<img class="hub-logo" src="/brand/face.png" alt="" width="34" height="34"><span class="t">EasyHR 도구 박스</span>';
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
