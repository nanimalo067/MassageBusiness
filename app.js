document.documentElement.classList.add('js-ready');

const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

if (menuButton && siteNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      siteNav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const dialog = document.querySelector('[data-dialog]');
const dialogTitle = document.querySelector('[data-dialog-title]');
const dialogDescription = document.querySelector('[data-dialog-description]');
const dialogPrice = document.querySelector('[data-dialog-price]');
const serviceContent = {
  '60': { title: 'Массаж тела · 60 минут', price: '3 500 ₽', description: 'Массаж всего тела с возможностью комбинировать антицеллюлитный, расслабляющий, классический и лимфодренажный виды массажа.' },
  '90': { title: 'Массаж тела · 90 минут', price: '4 000 ₽', description: 'Массаж всего тела с возможностью комбинировать антицеллюлитный, расслабляющий, классический и лимфодренажный виды массажа.' }
};

document.querySelectorAll('[data-service]').forEach((button) => {
  button.addEventListener('click', () => {
    const content = serviceContent[button.dataset.service];
    if (!content || !dialog) return;
    document.querySelectorAll('[data-service]').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    dialogTitle.textContent = content.title;
    dialogDescription.textContent = content.description;
    dialogPrice.textContent = content.price;
    if (typeof dialog.showModal === 'function') dialog.showModal();
  });
});

document.querySelector('[data-dialog-close]')?.addEventListener('click', () => {
  dialog.close();
  document.querySelectorAll('[data-service]').forEach((item) => item.classList.remove('is-active'));
});
dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) {
    dialog.close();
    document.querySelectorAll('[data-service]').forEach((item) => item.classList.remove('is-active'));
  }
});
