export const bindTrigger = (element, eventName, trigger = 'click') => {
  element.addEventListener(trigger, () => {
    const customEvent = new CustomEvent(eventName);
    window.dispatchEvent(customEvent);
  });
};

export default (root) => {
  root.querySelectorAll('[data-trigger]')
    .forEach((element) => bindTrigger(element, element.dataset.trigger));
};
