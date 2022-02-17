(() => {
  const view = window.localStorage.getItem('custom_view');

  if (view !== 'applabb') {
    return;
  }

  document.body.classList.add('view-applabb');
})();
