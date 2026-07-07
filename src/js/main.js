import '../scss/main.scss';

function initBurgerMenu() {
  const burgerBtn = document.querySelector('.header__burger');
  const navMenu = document.querySelector('.header__nav');
  const body = document.body;
  const navLinks = document.querySelectorAll('.nav-link');

  if (!burgerBtn || !navMenu) return;

  // Открытие/закрытие по клику на бургер-иконку
  burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    body.classList.toggle('no-scroll'); // Класс в CSS: overflow: hidden;
  });

  // Закрытие при клике на любой пункт меню
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burgerBtn.classList.remove('active');
      navMenu.classList.remove('active');
      body.classList.remove('no-scroll');
    });
  });

  // Закрытие при клике мимо меню (на оверлей)
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !burgerBtn.contains(e.target) && navMenu.classList.contains('active')) {
      burgerBtn.classList.remove('active');
      navMenu.classList.remove('active');
      body.classList.remove('no-scroll');
    }
  });
}

function initSlider() {
  const track = document.querySelector('.slider__track');
  const btnPrev = document.querySelector('.slider__btn--prev');
  const btnNext = document.querySelector('.slider__btn--next');

  if (!track || !btnPrev || !btnNext) return;

  let position = 0;
  const slideWidth = 433; // Ширина слайда (413px) + gap (20px)
  const maxPosition = slideWidth * 2; // Если у вас всего 3 слайда

  function updateButtons() {
    btnPrev.disabled = position === 0;
    btnNext.disabled = Math.abs(position) >= maxPosition;
  }

  btnNext.addEventListener('click', () => {
    if (Math.abs(position) < maxPosition) {
      position -= slideWidth;
      track.style.transform = `translateX(${position}px)`;
      updateButtons();
    }
  });

  btnPrev.addEventListener('click', () => {
    if (position < 0) {
      position += slideWidth;
      track.style.transform = `translateX(${position}px)`;
      updateButtons();
    }
  });

  updateButtons(); // Инициализация кнопок на старте
}

function initCountdown() {
  const daysVal = document.querySelector('.timer-item:nth-child(1) .timer-num');
  const hoursVal = document.querySelector('.timer-item:nth-child(3) .timer-num');
  const minutesVal = document.querySelector('.timer-item:nth-child(5) .timer-num');
  const secondsVal = document.querySelector('.timer-item:nth-child(7) .timer-num');

  if (!daysVal) return;

  const nextYear = new Date().getFullYear() + 1;
  const targetDate = new Date(`January 1, ${nextYear} 00:00:00`).getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      clearInterval(timerInterval);
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Добавляем ведущий ноль, если число меньше 10 (например, "05")
    daysVal.textContent = days;
    hoursVal.textContent = hours < 10 ? '0' + hours : hours;
    minutesVal.textContent = minutes < 10 ? '0' + minutes : minutes;
    secondsVal.textContent = seconds < 10 ? '0' + seconds : seconds;
  }

  const timerInterval = setInterval(updateTimer, 1000);
  updateTimer();
}

document.addEventListener('DOMContentLoaded', () => {
  initBurgerMenu();
  initSlider();
  initCountdown();
});
