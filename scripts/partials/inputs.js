const selector = '.form__field--text input, .form__field--select select';
const className = 'form__field--empty';

export const removeClass = (input) => { input.parentNode.classList.remove(className); };

export const toggleClass = (input) => { input.parentNode.classList.toggle(className, input.value === ''); };

export const bindInput = (input) => {
  input.addEventListener('focus', () => removeClass(input));
  input.addEventListener('blur', () => toggleClass(input));
  input.addEventListener('change', () => toggleClass(input));
  toggleClass(input);
};

export default (root) => {
  root.querySelectorAll(selector).forEach(bindInput);
};
