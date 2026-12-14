import _ from '@/common/utils/lodash';
import { shapesValues } from '@/common/node-structure/styles/background/overlay/shapes';
import Vue from 'vue';

const overlayShapes = [
  {
    label: 'None',
    value: shapesValues.NONE,
    isTile: false,
  },
  {
    label: 'Circles',
    value: shapesValues.CIRCLES,
    isTile: false,
  },
  {
    label: '10deg Stripes',
    value: shapesValues.DEGREE_STRIPES,
    isTile: false,
  },
  {
    label: 'Rounded Square Blue',
    value: shapesValues.ROUNDED_SQUARE_BLUE,
    isTile: false,
  },
  {
    label: 'Many Rounded Squares Blue',
    value: shapesValues.MANY_ROUNDED_SQUARE_BLUE,
    isTile: false,
  },
  {
    label: 'Two Circles',
    value: shapesValues.TWO_CIRCLES,
    isTile: false,
  },
  {
    label: 'Circles 2',
    value: shapesValues.CIRCLES_TWO,
    isTile: false,
  },
  {
    label: 'Circles 3',
    value: shapesValues.CIRCLES_THREE,
    isTile: false,
  },
  {
    label: 'Circles Gradient',
    value: shapesValues.CIRCLES_GRADIENT,
    isTile: false,
  },
  {
    label: 'Circles White Gradient',
    value: shapesValues.CIRCLES_WHITE_GRADIENT,
    isTile: false,
  },
  {
    label: 'Waves',
    value: shapesValues.WAVES,
    isTile: false,
  },
  {
    label: 'Waves Inverted',
    value: shapesValues.WAVES_INVERTED,
    isTile: false,
  },
  {
    label: 'Dots',
    value: shapesValues.DOTS,
    isTile: true,
  },
  {
    label: 'Left Tilted Lines',
    value: shapesValues.LEFT_TILTED_LINES,
    isTile: true,
  },
  {
    label: 'Right Tilted Lines',
    value: shapesValues.RIGHT_TILTED_LINES,
    isTile: true,
  },
  {
    label: 'Right Tilted Strips',
    value: shapesValues.RIGHT_TILTED_STRIPES,
    isTile: false,
  },
];

let defaultValue = {
  enabled: false,
  type: 'color',
  color: {
    value: 'rgba(0,0,0,1)',
    opacity: 0.5,
  },
  gradient: {
    angle: 0,
    steps: [
      {
        position: 0,
        color: 'rgba(244,59,71,0.80)',
      },
      {
        position: 100,
        color: 'rgba(69,58,148,0.80)',
      },
    ],
  },
  shape: {
    value: shapesValues.NONE,
    isTile: false,
  },
  light: 0,
};

let properties = {
  overlayTypes: [
    { label: 'Color', value: 'color' },
    { label: 'Gradient', value: 'gradient' },
    { label: 'Shape Only', value: 'shapeOnly' },
  ],
  shapes: {
    values: shapesValues,
    items: overlayShapes,
  },
};

const getOverlayShapeStyle = (overlayData, { isPreview, shapesUrl } = {}) => {
  let style = {};
  const shapeName = overlayData.shape.value;
  if (shapeName == shapesValues.NONE) {
    return style;
  }
  if (overlayData.shape.isTile) {
    style.backgroundPosition = 'top left';
    style.backgroundRepeat = 'repeat';
  } else {
    style.backgroundPosition = 'center center';
    style.backgroundSize = 'cover';
    style.backgroundRepeat = 'no-repeat';
  }

  style.filter = `invert(${overlayData.light}%)`;

  return style;
};

export { properties, defaultValue as default, getOverlayShapeStyle };
