import _ from '@/common/utils/lodash';
import Vue from 'vue';

function changeVariantsValues(variants) {
  return variants.map(variant => {
    if (variant === 'regular') {
      return '400';
    }
    if (variant === 'italic') {
      return '400italic';
    }

    return variant;
  });
}

let fonts = false;
let fontsById = {};

export function getWebFonts() {
  if (fonts && !_.isEmpty(fonts)) {
    return fonts;
  }

  let googleFonts = _.get(Vue.$service.getValue('webFonts', {}), 'items', []);

  if (!googleFonts.length) {
    return {};
  }

  _.each(googleFonts, (font, key) => {
    if (font.variants) {
      font.weights = changeVariantsValues(font.variants);
      font.type = 'google';
    }

    fontsById[font.family] = font;

  });

  fonts = {
    google: googleFonts,
  };

  return fonts;
}

export function getWebFontsById() {
  getWebFonts();
  return fontsById;
}
