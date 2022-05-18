import '../../styles/snippets/_promo__tile.scss';
import { hexToRgb, rgbaToString } from '../utilities/hexToRgb';

const defaultSize = {
  desktop: '320x495',
  tablet: '371x577',
  mobile: '348x511',
};

export default {
  props: {
    promo: Object,
    collection: Object,
  },
  data() {
    return {
      mediaImg: {
        desktopDefaultSize: defaultSize.desktop,
        tabletDefaultSize: defaultSize.tablet,
        mobileDefaultSize: defaultSize.mobile,
      },
    };
  },
  computed: {
    url() {
      return (this.promo.link);
    },
    spanMediaQuery() {
      return [
        this.promo.desktopSpan,
        this.promo.tabletSpan,
        this.promo.mobileSpan,
      ];
    },
    promoImg() {
      const promoImgData = [
        {
          src: `https:${this.promo.desktopImg}`,
          display: true,
          type: 'desktop',
          span: this.promo.desktopSpan,
          aspectRatio: defaultSize.desktop,
          alt: this.promo.desktopAlt,
        },
        {
          src: `https:${this.promo.tabletImg}`,
          display: true,
          type: 'tablet',
          span: this.promo.tabletSpan,
          aspectRatio: defaultSize.tablet,
          alt: this.promo.tabletAlt,
        },
        {
          src: `https:${this.promo.mobileImg}`,
          display: true,
          type: 'mobile',
          span: this.promo.mobileSpan,
          aspectRatio: defaultSize.mobile,
          alt: this.promo.mobileAlt,
        },
      ];
      promoImgData.forEach((p) => {
        if (p.src.includes('no-image')) {
          p.src = '';
          p.display = false;
        }
      });

      promoImgData.forEach((p) => {
        if (p.type === 'desktop') {
          if (p.span.includes('one_quarter')) {
            p.aspectRatio = defaultSize.desktop;
          } else if (p.span.includes('two_quarters')) {
            p.aspectRatio = '680x496';
          } else if (p.span.includes('three_quarters')) {
            p.aspectRatio = '1040x496';
          } else if (p.span.includes('full_desktop')) {
            p.aspectRatio = '1400x496';
          }
        }
        if (p.type === 'tablet') {
          if (p.span.includes('one_third')) {
            p.aspectRatio = defaultSize.tablet;
          } else if (p.span.includes('two_thirds')) {
            p.aspectRatio = '765x577';
          } else if (p.span.includes('full_tablet')) {
            p.aspectRatio = '1159x577';
          }
        }
        if (p.type === 'mobile') {
          if (p.span.includes('one_half')) {
            p.aspectRatio = defaultSize.mobile;
          } else if (p.span.includes('full_mobile')) {
            p.aspectRatio = '703x511';
          }
        }
      });

      return promoImgData;
    },
    promoStyle() {
      const rgbColor = hexToRgb(this.promo.bgColor);
      const styleObject = {
        color: this.promo.txtColor,
        background: rgbaToString(rgbColor, this.promo.alpha),
        textAlign: this.promo.textAlign,
        justifyContent: this.promo.vertAlign,
      };

      return styleObject;
    },
  },
  template: '#promo-tile',
};
