import '../../styles/templates/page.faq.scss';

document.querySelectorAll('.faq').forEach((element) => {
  element.addEventListener('click', () => {
    element.classList.toggle('active');
  });
});
