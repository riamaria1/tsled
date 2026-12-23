const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

document.querySelectorAll('[data-workshop]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.querySelector('select[name="workshop"]');
    if (select) select.value = link.dataset.workshop;
  });
});

const dateInput = document.querySelector('input[name="date"]');
if (dateInput) {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().slice(0, 10);
  dateInput.min = localDate;
}

document.querySelector('#bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.querySelector('#formMessage');
  if (!form.reportValidity()) return;

  // Демонстрационный режим: подключите Formspree или серверный обработчик,
  // чтобы заявки действительно поступали администратору.
  const data = Object.fromEntries(new FormData(form).entries());
  console.log('Заявка для подключения к обработчику:', data);
  message.textContent = 'Форма заполнена. Для реальной отправки заявки необходимо подключить сервис приёма форм.';
  form.reset();
});
