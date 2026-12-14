import tinycolor from 'tinycolor2';
import { toFixedNoRounding } from '@/common/utils/math';
const nrColorVariants = 5;

const changeColorHsv = function(color, filter) {
  let nrColorVariants = nrColorVariants;
  let tinyColorsVariants = getMonochromaticColors(color);
  let colorVariant = tinyColorsVariants.find((variantTinyColor, index) => {
    return index === filter.position;
  });
  if (!colorVariant) {
    return color;
  }
  let rgbColor = colorVariant.toRgbString();
  return rgbColor;
};

const hsvFilters = [
  {
    label: 'variant0',
    position: 0,
  },
  {
    label: 'variant1',
    position: 1,
  },
  {
    label: 'variant2',
    position: 2,
  },

  {
    label: 'variant3',
    position: 3,
  },
  {
    label: 'variant4',
    position: 4,
  },
];

function isShadeOfGrey(color) {
  let tColor = tinycolor(color);
  let hsvColor = tColor.toHsv();
  let { h, s } = hsvColor;
  if (h === 0 && s === 0) {
    return true;
  }

  return false;
}

function getHsvFilterOnColor(position) {
  return _.find(hsvFilters, obj => {
    return obj.position === position;
  });
}

let pipes = {};
hsvFilters.forEach(hsvFilter => {
  pipes[hsvFilter.label] = value => changeColorHsv(value, hsvFilter);
});

function getMonochromaticColors(color) {
  let tColor = tinycolor(color);
  return monochromatic(tColor, nrColorVariants).sort(function(a, b) {
    return a.toHsl().l < b.toHsl().l ? 1 : -1;
  });
}

function monochromatic(color, results) {
  if (results % 2 === 0) {
    console.error('monochromatic function can only return even arrays');
    return null;
  }
  results = results || 5;
  let tColor = tinycolor(color);
  let hsv = tColor.toHsv();
  let h = hsv.h,
    s = hsv.s,
    v = hsv.v;
  let originalV = v;
  let ret = [];
  if (isShadeOfGrey(tColor)) {
    let change = 1 / results;
    let whiteBlackResults = results;
    while (whiteBlackResults--) {
      ret.push(tinycolor({ h, s, v }));
      v = (v + change) % 1;
    }

    return ret;
  }

  let vArraySize = (results + 1) / 2;
  let sArraySize = vArraySize;

  let modification = 1 / vArraySize;

  let vResults = vArraySize;
  while (vResults--) {
    ret.push(tinycolor({ h, s, v }));
    v = (v + modification) % 1;
  }
  v = originalV;
  let sResults = sArraySize;
  while (sResults--) {
    let sColor = tinycolor({ h, s, v });
    if (!tinycolor.equals(sColor.toHexString(), color)) {
      ret.push(sColor);
    }
    s = (s + modification) % 1;
  }

  return ret;
}
export {
  nrColorVariants,
  hsvFilters,
  pipes,
  getMonochromaticColors,
  getHsvFilterOnColor,
};
