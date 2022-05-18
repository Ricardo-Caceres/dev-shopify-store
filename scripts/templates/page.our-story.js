import '../../styles/templates/page.our-story.scss';

if (document.querySelector('.js-rellax')) {
  import(/* webpackChunkName: "rellax" */ 'rellax')
    .then(({ default: Rellax }) => Rellax('.js-rellax', {
      speed: 2.5,
      center: true,
    }));
}
