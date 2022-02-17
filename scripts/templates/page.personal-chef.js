import '../../styles/templates/page.scss';
import '../../styles/templates/page.personal-chef.scss';

if (document.querySelector('.js-rellax')) {
  import(/* webpackChunkName: "rellax" */ 'rellax')
    .then(({ default: Rellax }) => Rellax('.js-rellax', {
      speed: 2.5,
      center: true,
    }));
}
