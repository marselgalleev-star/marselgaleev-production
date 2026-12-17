const buttons = document.querySelectorAll('[data-period]');
const format = new Intl.NumberFormat('ru-RU');
buttons.forEach(button => button.addEventListener('click', () => {
  const period = button.dataset.period;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('.price-card').forEach(card => {
    card.querySelector('.price').textContent = format.format(Number(card.dataset[period])) + ' ₽';
    card.querySelector('.period').textContent = period === 'month' ? 'за месяц' : 'за год';
  });
}));
const mobile = document.querySelector('.mobile-nav');
mobile?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { mobile.open = false; }));
