import _ from '@/common/utils/lodash';
import { generateColorStyle } from './gutenberg-style';

let getButtonBorder = ({ isHover } = {}) => {
  let sides = ['top', 'left', 'right', 'bottom'];
  let style = 'solid';
  let color = null;
  if (isHover) {
    color = '${theme.colors.@@colorIndex@@|variant3}';
  } else {
    color = '${theme.colors.@@colorIndex@@}';
  }

  let result = {};

  _.each(sides, side => {
    result[side] = {
      style,
      color,
    };
  });

  return result;
};
function getWooSelectorWithPrefix(selectors) {
  let result = [];
  selectors.forEach(selector => {
    result.push(`#colibri.woocommerce-page  .content .h-section ${selector}`);
    result.push(`#colibri.woocommerce .content .h-section ${selector}`);
  });

  return result;
}

const backgroundProps = {
  props: {
    background: {
      color: '${theme.colors.@@colorIndex@@}',
    },
  },

  hover: {
    background: {
      color: '${theme.colors.@@colorIndex@@|variant3}',
    },
  },
};

const typographyColorProps = {
  props: {
    typography: {
      color: '${theme.colors.@@colorIndex@@}',
    },
  },
};

const borderProps = {
  props: {
    border: getButtonBorder(),
  },

  hover: {
    border: getButtonBorder({ isHover: true }),
  },
};

let style = {
  colorStyle: [],

  primaryColorStyle: [
    _.merge(
      {
        selector: _.merge(
          [],
          getWooSelectorWithPrefix([
          'input[type=submit]',
          ' input[type=button]',
          '.button',
          ' a.button',
          'button.button',
          'input.button',
          'input#submit',
          'a.added_to_cart',
            '.ui-slider-range',
            '.ui-slider-handle',
            '.wc-block-cart__submit-button',
            '.wc-block-components-checkout-place-order-button'
        ]),
          ['#colibri .woocommerce-store-notice'],
        ),
      },
      backgroundProps,
      borderProps,
    ),

    _.merge(
      {
        selector: getWooSelectorWithPrefix([
          '.star-rating::before',
          '.star-rating span::before',
        ]),
      },
      typographyColorProps,
    ),

    _.merge(
      {
        selector: getWooSelectorWithPrefix(['.price']),
      },
      typographyColorProps,
    ),

    {
      selector: getWooSelectorWithPrefix(['.price del']),
      props: {
        typography: {
          color: '${theme.colors.@@colorIndex@@|variant1}',
        },
      },
    },

    _.merge(
      {
        selector: getWooSelectorWithPrefix(['.onsale']),
      },
      backgroundProps,
    ),

    _.merge(
      {
        selector: '#colibri.woocommerce ul.products li.product h2:hover',
      },
      typographyColorProps,
    ),

    {
      selector: getWooSelectorWithPrefix([
        '.woocommerce-pagination .page-numbers.current',
        '.woocommerce-pagination a.page-numbers:hover',
      ]),
      props: {
        background: {
          color: '${theme.colors.@@colorIndex@@}',
        },
      },
    },

    _.merge(
      {
        selector: getWooSelectorWithPrefix(['.comment-form-rating .stars a']),
      },
      typographyColorProps,
    ),
  ],
};

let generateWoocommerceStyle = (styleManager, colors) => {
  generateColorStyle(styleManager, 0, style.primaryColorStyle);

  _.each(colors, (color, colorIndex) => {
    generateColorStyle(styleManager, colorIndex, style.colorStyle);
  });
};

export { generateWoocommerceStyle };
