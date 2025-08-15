document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll('.reveal-btn');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const profile = button.parentElement;
      const info = profile.querySelector('.info');

      button.style.display = 'none';
      info.classList.remove('hidden');
    });
  });
});
