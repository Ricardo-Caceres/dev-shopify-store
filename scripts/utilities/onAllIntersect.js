export default (entryElement, options = { root: null, threshold: 0 }) => {
  const entryElements = [...document.querySelectorAll('[data-intersect-element]')];
  const targetElements = [...document.querySelectorAll('[data-intersect-target]')];

  const onIntersect = (entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      targetElements.forEach((targetElement) => {
        if (targetElement.dataset.intersectTarget === entry.target.id) {
          targetElement.classList.add('intersecting');
        }
      });
    });

    entries.filter((entry) => !entry.isIntersecting).forEach((entry) => {
      targetElements.forEach((targetElement) => {
        if (targetElement.dataset.intersectTarget === entry.target.id) {
          targetElement.classList.remove('intersecting');
        }
      });
    });
  };

  const observer = new IntersectionObserver(onIntersect, options);

  entryElements.forEach((element) => {
    observer.observe(element);
  });
};
