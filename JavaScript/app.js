/* =========================================================
   목차(사이드바) 토글 · 주메뉴 → 부메뉴 토글
   1) 데스크톱 초기: 왼쪽 메뉴 보임 + 내용 영역 정상 배치
   2) 900px 이하: 메뉴 자동 숨김, 내용 전체 화면, 목차 버튼으로만 열고 닫음
   3) 다시 넓어지면: 데스크톱 초기 상태로 복원
   ========================================================= */
(function () {
    'use strict';

    var BREAKPOINT = 900;
    var sidebar = document.querySelector('.sidebar');
    var content = document.querySelector('.content');
    var btn = document.querySelector('.toc-btn');
    if (!sidebar || !content || !btn) return;

    function isSmall() {
        return window.innerWidth <= BREAKPOINT;
    }

    function setExpanded() {
        var visible = isSmall()
            ? sidebar.classList.contains('mobile-open')
            : !sidebar.classList.contains('hidden');
        btn.setAttribute('aria-expanded', visible ? 'true' : 'false');
    }

    /* 데스크톱 기본 상태: 메뉴 보임 + 내용 정상 배치 */
    function desktopDefault() {
        sidebar.classList.remove('hidden', 'mobile-open');
        content.classList.remove('full');
        setExpanded();
    }

    /* 작은 화면 기본 상태: 메뉴 숨김 + 내용 전체 화면 */
    function smallDefault() {
        sidebar.classList.remove('mobile-open');
        sidebar.classList.add('hidden');
        content.classList.add('full');
        setExpanded();
    }

    var wasSmall = isSmall();
    if (wasSmall) smallDefault(); else desktopDefault();

    /* 목차 버튼: 누를 때만 메뉴를 보였다/숨겼다 */
    btn.addEventListener('click', function () {
        if (isSmall()) {
            var open = sidebar.classList.toggle('mobile-open');
            sidebar.classList.toggle('hidden', !open);
            content.classList.add('full');
        } else {
            var hidden = sidebar.classList.toggle('hidden');
            content.classList.toggle('full', hidden);
        }
        setExpanded();
    });

    /* 화면 크기가 기준선을 넘나들 때만 기본 상태로 전환 */
    window.addEventListener('resize', function () {
        var small = isSmall();
        if (small !== wasSmall) {
            if (small) smallDefault(); else desktopDefault();
            wasSmall = small;
        }
    });

    /* 주메뉴 클릭 → 부메뉴 토글 */
    document.querySelectorAll('.nav-main').forEach(function (main) {
        main.addEventListener('click', function () {
            var group = main.closest('.nav-group');
            var open = group.classList.toggle('open');
            main.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    });

    /* 현재 페이지 메뉴가 보이도록 스크롤 */
    var active = sidebar.querySelector('.submenu a.active');
    if (active) {
        var top = active.offsetTop - sidebar.clientHeight / 3;
        if (top > 0) sidebar.scrollTop = top;
    }
})();
