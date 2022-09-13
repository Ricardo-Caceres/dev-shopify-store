import '../../styles/templates/page.ready-in-minutes.scss';

/**
 * @param element
 * @param duration
 */
function fadeOut(element) {
  document.querySelector('body').style.overflow = 'scroll';
  element.style.display = 'none';
  element.style.opacity = 0;
}
/**
 * take the value from the shopify user config to show the video
 */
function createFrame() {
  document.getElementById('videoyutub').src = document.getElementById('popup').getAttribute('data-url_video');
}

/**
 * rewritte srf from videoyutub to disabled iframe content
 */
function removeFrame() {
  document.getElementById('videoyutub').src = '';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-close').addEventListener('click', () => {
    removeFrame();
    fadeOut(document.getElementById('popup-wrap'), 1000);
  });
  document.getElementById('popup-wrap').addEventListener('click', () => {
    removeFrame();
    fadeOut(document.getElementById('popup-wrap'), 1000);
  });
  document.getElementById('showmodal').addEventListener('click', () => {
    createFrame();
    document.querySelector('body').style.overflow = 'hidden';
    const element = document.getElementById('popup-wrap');
    element.style.display = 'block';
    element.style.opacity = 1;
  });
}, false);
