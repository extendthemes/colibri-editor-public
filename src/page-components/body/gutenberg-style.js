import _ from '@/common/utils/lodash';

let getButtonBorder = () => {
  let sides = ['top', 'left', 'right', 'bottom'];
  let width = {
    value: '2',
    unit: 'px',
  };
  let style = 'solid';
  let color = '${theme.colors.@@colorIndex@@}';

  let result = {};

  _.each(sides, side => {
    result[side] = {
      width,
      style,
      color,
    };
  });

  return result;
};

let style = {
  colorStyle: [
    {
      selector: '.has-@@color@@-background-color',
      props: {
        background: {
          color: '${theme.colors.@@colorIndex@@}',
        },
      },
    },
    {
      selector:
        '.wp-block-button .wp-block-button__link.has-@@color@@-background-color',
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
    },
    {
      selector:
        '.wp-block-button.is-style-outline .wp-block-button__link.has-@@color@@-background-color',
      props: {
        color: '${theme.colors.@@colorIndex@@}',
        background: {
          color: 'transparent',
        },
        border: getButtonBorder(),
      },

      hover: {
        color: '#fff',
        background: {
          color: '${theme.colors.@@colorIndex@@}',
        },
      },
    },

    {
      selector: [
        '*[class^="wp-block-"].has-@@color@@-background-color',
        '*[class^="wp-block-"] .has-@@color@@-background-color',
        '*[class^="wp-block-"].is-style-solid-color.has-@@color@@-color',
        '*[class^="wp-block-"].is-style-solid-color blockquote.has-@@color@@-color',
        '*[class^="wp-block-"].is-style-solid-color blockquote.has-@@color@@-color p',
      ],
      props: {
        background: {
          color: '${theme.colors.@@colorIndex@@}',
        },
      },
    },

    {
      selector: '.has-@@color@@-color',
      props: {
        color: '${theme.colors.@@colorIndex@@}',
      },
    },
  ],

  primaryColorStyle: [
    {
      selector: [
        '.wp-block-button .wp-block-button__link:not(.has-background)',
        '.wp-block-file .wp-block-file__button',
      ],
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
    },

    {
      selector:
        '.wp-block-button.is-style-outline .wp-block-button__link:not(.has-background)',
      props: {
        color: '${theme.colors.@@colorIndex@@}',
        background: {
          color: 'transparent',
        },
        border: getButtonBorder(),
      },

      hover: {
        color: '#fff',
        background: {
          color: '${theme.colors.@@colorIndex@@}',
        },
      },
    },

    {
      selector: [
        '.has-background-color',
        '*[class^="wp-block-"].is-style-solid-color',
      ],
      props: {
        background: {
          color: '${theme.colors.@@colorIndex@@}',
        },
      },
    },
  ],
};

let parseProps = (props, colorIndex) => {
  let findStr = /@@colorIndex@@/gi;

  return _.mapValues(props, function(value) {
    if (_.isString(value)) {
      return value.replace(findStr, colorIndex);
    } else if (_.isObject(value)) {
      return parseProps(value, colorIndex);
    } else {
      return value;
    }
  });
};

let generateColorStyle = (styleManager, colorIndex, rules) => {
  _.each(rules, rule => {
    let selector = _.isArray(rule.selector) ? rule.selector : [rule.selector];
    let props = parseProps(rule.props, colorIndex);
    let colorClassPartial = 'colibri-color-' + (parseInt(colorIndex) + 1);

    selector = _.map(selector, value => {
      return value.replace('@@color@@', colorClassPartial);
    });

    styleManager.addComponentRules(props, {
      selector: selector.join(','),
      node: { type: 'global', styleRef: 'h-element' },
    });

    if (rule.hover) {
      let hoverProps = parseProps(rule.hover, colorIndex);
      let actionSelector = _.map(selector, value => {
        return [value + ':hover', value + ':focus', value + ':active'].join(
          ',',
        );
      });

      styleManager.addComponentRules(hoverProps, {
        selector: actionSelector.join(','),
        node: { type: 'global', styleRef: 'h-element' },
      });
    }
  });
};

let generateGutenbergStyle = (styleManager, colors) => {
  generateColorStyle(styleManager, 0, style.primaryColorStyle);

  _.each(colors, (color, colorIndex) => {
    generateColorStyle(styleManager, colorIndex, style.colorStyle);
  });
};

export { generateGutenbergStyle, generateColorStyle };
