/* eslint-disable max-len */
import colorPalette from './colorPalette';

const {
  COLOR_LANDSCAPE, COLOR_BORDERS, COLOR_WATER, COLOR_LINE, COLOR_POINT_FILL, COLOR_SELECTED_POINT,
} = colorPalette;

const COLORS = {
  BORDERS: COLOR_BORDERS,
  LANDSCAPE: COLOR_LANDSCAPE,
  LINE: COLOR_LINE,
  POINT: COLOR_SELECTED_POINT,
  POINT_FILL: COLOR_POINT_FILL,
  WATER: COLOR_WATER,
};

const markerIconPath = 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z';

const POINT_MARKER_ICON_CONFIG = {
  path: markerIconPath,
  strokeOpacity: 0.7,
  strokeWeight: 1,
  strokeColor: COLORS.POINT,
  fillColor: COLORS.POINT_FILL,
  fillOpacity: 1,
  scale: 2,
};

const mapSettings = {
  clickableIcons: false,
  streetViewControl: false,
  panControlOptions: false,
  gestureHandling: 'cooperative',
  // backgroundColor: COLORS.LANDSCAPE,
  mapTypeControl: false,
  zoomControlOptions: {
    style: 'SMALL',
  },
  zoom: 15,
  minZoom: 12,
  maxZoom: 17,
  // styles: [
  //   {
  //     featureType: 'landscape',
  //     stylers: [{ hue: COLORS.LANDSCAPE }, { saturation: 50.2 }, { lightness: -34.8 }, { gamma: 1 }],
  //   },
  //   {
  //     featureType: 'poi',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'road.highway',
  //     stylers: [{ hue: COLORS.LANDSCAPE }, { saturation: -19.8 }, { lightness: -1.8 }, { gamma: 1 }],
  //   },
  //   {
  //     featureType: 'road.arterial',
  //     stylers: [{ hue: COLORS.LANDSCAPE }, { saturation: 72.4 }, { lightness: -32.6 }, { gamma: 1 }],
  //   },
  //   {
  //     featureType: 'road.local',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'transit',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'administrative.province',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'administrative.locality',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'administrative.province',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'administrative.land_parcel',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'administrative.neighborhood',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'administrative.country',
  //     elementType: 'geometry.stroke',
  //     stylers: [{ visibility: 'on' }, { color: COLORS.BORDERS }],
  //   },
  //   {
  //     featureType: 'administrative',
  //     elementType: 'labels',
  //     stylers: [{ visibility: 'off' }],
  //   },
  //   {
  //     featureType: 'water',
  //     stylers: [{ hue: COLORS.WATER }, { saturation: -63.2 }, { lightness: 38 }, { gamma: 1 }],
  //   },
  // ],
};

export { mapSettings, POINT_MARKER_ICON_CONFIG };
