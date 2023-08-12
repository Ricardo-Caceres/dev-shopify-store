import '../utilities/webpack-path';
import onFirstIntersect from '../utilities/onFirstIntersect';
import { load } from '../utilities/vue';

import '../../styles/templates/critical.index.scss';
import '../../styles/templates/index.scss';

load({
  featuredCollection: (element) => onFirstIntersect(element)
    .then(() => import(/* webpackChunkName: "featuredCollection" */ '../instances/FeaturedCollectionSection'))
    .then((module) => module.default),
  testimonials: (element) => onFirstIntersect(element, { rootMargin: '300px 0px' })
    .then(() => import(/* webpackChunkName: "testimonials" */ '../instances/TestimonialsSection'))
    .then((module) => module.default),
  slideshow: (element) => onFirstIntersect(element, { rootMargin: '300px 0px' })
    .then(() => import(/* webpackChunkName: "slideshow" */ '../instances/SlideshowSection'))
    .then((module) => module.default),
  sliderText: (element) => onFirstIntersect(element, { rootMargin: '300px 0px' })
    .then(() => import(/* webpackChunkName: "slideshow" */ '../instances/SliderText'))
    .then((module) => module.default),
  video: (element) => onFirstIntersect(element, { rootMargin: '300px 0px' })
    .then(() => import(/* webpackChunkName: "video" */ '../instances/Video'))
    .then((module) => module.default),
  featuredSuggestions: (element) => onFirstIntersect(element)
    .then(() => import(/* webpackChunkName: "featuredSuggestions" */ '../instances/FeaturedSuggestions'))
    .then((module) => module.default),
});

if (document.querySelector('.js-rellax')) {
  import(/* webpackChunkName: "rellax" */ 'rellax')
    .then(({ default: Rellax }) => Rellax('.js-rellax', {
      speed: 2.5,
      center: true,
    }));
}

if (document.querySelector('.js-scroll-reveal')) {
  import(/* webpackChunkName: "scrollreveal" */ 'scrollreveal')
    .then(({ default: ScrollReveal }) => ScrollReveal().reveal('.js-scroll-reveal', {
      scale: 1,
      duration: 1500,
      viewFactor: 0.25,
      distance: '40px',
    }));
}
