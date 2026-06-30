(function () {
  const landingPage = document.getElementById('landing-page');
  const portfolioPage = document.getElementById('portfolio-page');
  const idCardBtn = document.querySelector('[data-target="portfolio"]');
  const homeBtn = document.getElementById('pf-home-btn');

  function showPage(targetPage) {
    const currentPage = document.querySelector('.page.active');
    if (currentPage === targetPage) return;

    currentPage.classList.add('page-transition-out');

    setTimeout(() => {
      currentPage.classList.remove('active', 'page-transition-out');
      targetPage.classList.add('active', 'page-transition-in');
      window.scrollTo(0, 0);

      setTimeout(() => {
        targetPage.classList.remove('page-transition-in');
      }, 300);
    }, 250);
  }

  idCardBtn.addEventListener('click', () => showPage(portfolioPage));
  homeBtn.addEventListener('click', () => showPage(landingPage));

  document.querySelectorAll('.pf-nav-links a').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelector('.speaker-btn')?.addEventListener('click', function () {
    this.classList.toggle('muted');
    this.style.opacity = this.classList.contains('muted') ? '0.4' : '1';
  });
})();
