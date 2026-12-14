import _ from '@/common/utils/lodash';
import colibriStaticAssetURL from '@/common/utils/colibri-static-asset-url';

let slideDefaultObject = {
  url: colibriStaticAssetURL(
      'leaf-nature-water-green-freshness-dew-1440543-pxhere.com.jpg',
  ),
};

let slideNewObject = {};

let defaultValue = {
  slides: [],
  duration: {
    value: '5000',
    unit: 'ms',
  },
  speed: {
    value: '1000',
    unit: 'ms',
  },
};

let durationOptionsConfig = {
  ms: {
    min: 500,
    max: 10000,
    step: 100,
  },
};

let speedOptionsConfig = {
  ms: {
    min: 0,
    max: 10000,
    step: 100,
  },
};

const getSlideDefault = function() {
  return _.cloneDeep(slideDefaultObject);
};

const getNewSlideObject = function() {
  return _.cloneDeep(slideNewObject);
};

const getSlidesDefault = function() {
  return [
    {
      id: 1,
      url: colibriStaticAssetURL(
        'leaf-nature-water-green-freshness-dew-1440543-pxhere.com.jpg',
      ),
    },
    {
      id: 2,
      url: colibriStaticAssetURL(
        'landscape-tree-water-nature-grass-outdoor-1327743-pxhere.com.jpg',
      ),
    },
    {
      id: 3,
      url: colibriStaticAssetURL(
        'beach-landscape-sea-water-nature-sand-1061655-pxhere.com.jpg',
      ),
    },
  ];
};

let properties = {
  durationOptionsConfig,
  speedOptionsConfig,
};

export {
  properties,
  getSlideDefault,
  getSlidesDefault,
  getNewSlideObject,
  defaultValue as default,
};
