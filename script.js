// ☰ 버튼과 헤더를 찾기
const menuButton = document.querySelector('.menu-button');
const header = document.querySelector('.site-header');

// ☰를 누르면 메뉴를 열고, 다시 누르면 닫기
menuButton.addEventListener('click', function () {
  const isOpen = header.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', isOpen);  // 스크린리더용 상태
});

// 메뉴 글자를 누르면 이동하면서 메뉴도 닫기
document.querySelectorAll('nav a').forEach(function (link) {
  link.addEventListener('click', function () {
    header.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', false);
  });
});

// ---- 스크롤 등장 ----
// 작업 카드를 모두 찾아서, 처음엔 숨김 상태(reveal)로 만들기
const works = document.querySelectorAll('.work');
works.forEach(function (work) {
  work.classList.add('reveal');
});

// 화면에 보이는지 지켜보다가, 보이면 나타나게 하기
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');  // 나타나기
        observer.unobserve(entry.target);          // 한 번만: 더 이상 지켜보지 않기
      }
    });
  }, { threshold: 0.2 });  // 카드가 20% 보이면 시작

  works.forEach(function (work) {
    observer.observe(work);
  });
} else {
  // 오래된 브라우저에서는 그냥 다 보여 주기
  works.forEach(function (work) {
    work.classList.add('is-visible');
  });
}
