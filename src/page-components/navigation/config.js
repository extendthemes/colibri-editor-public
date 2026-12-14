import { defaultNodeStructure } from '@/common/node-structure/index';
import { height } from '@/common/node-structure/props/custom-height';

import {
  applyColumnWidth,
  getAutoColumn,
  getFitToContentColumn,
  getPercentageColumn,
} from '@/page-components/column/utils';
import { ELEMENTS } from '@/page-components/components-list';
import _ from '@/common/utils/lodash';
import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';
import { getNavigationMenu } from '@/page-components/menu/data/content-defaults';
import { HorizontalAlignValues } from '@/common/node-structure/props/horizontal-align';
import layoutTypeSvgs from '@/page-components/navigation/data/layout-type-svg';
import { MENU_COMPONENT_NAMES } from '@/page-components/menu';
import { sectionConfig } from '@/page-components/section/data/config';
import { addProTagToItems, withProMoreOptions } from '@/common/utils/index';

let WidthTypesEnum = sectionConfig.WidthTypesEnum;

let paddingZero = function() {
  return {
    top: {
      unit: 'px',
      value: '',
    },
    bottom: {
      unit: 'px',
      value: '',
    },
    left: {
      unit: 'px',
      value: '',
    },
    right: {
      unit: 'px',
      value: '',
    },
  };
};

const WidthUi = {
  TypesList: [
    { value: WidthTypesEnum.BOXED, label: 'Container' },
    { value: WidthTypesEnum.FULL_WIDTH, label: 'Full' },
  ],
};

const stickyStartAtValues = {
  IMMEDIATELY: 'immediately',
  AFTER_HERO: 'afterHero',
};
let stickyStartAtItems = [
  { label: 'immediately', value: stickyStartAtValues.IMMEDIATELY },
];

stickyStartAtItems = withProMoreOptions(stickyStartAtItems);

const stickyStartAt = {
  items: stickyStartAtItems,
  values: stickyStartAtValues,
};

const animationNameValues = {
  SLIDE_DOWN: 'slideDown',
  FADE: 'fade',
  NONE: 'none',
};

const animationNameItems = [
  { label: 'none', value: animationNameValues.NONE },
  { label: 'slide down', value: animationNameValues.SLIDE_DOWN },
  { label: 'fade', value: animationNameValues.FADE },
];

const animationsInOutByNames = {
  [animationNameValues.SLIDE_DOWN]: {
    IN: 'slideInDown',
    OUT: 'slideOutDownNavigation',
  },
  [animationNameValues.FADE]: {
    IN: 'fadeIn',
    OUT: 'fadeOut',
  },
  [animationNameValues.NONE]: {
    IN: 'h-global-transition-disable',
    OUT: 'h-global-transition-disable',
  },
};

const allAnimation = {
  IN: [],
  OUT: [],
};
_.each(animationsInOutByNames, inOutNames => {
  _.each(inOutNames, (animationClasses, propertyName) => {
    allAnimation[propertyName].push(animationClasses);
  });
});
const animationName = {
  items: animationNameItems,
  values: animationNameValues,
  inOutAnimations: {
    byName: animationsInOutByNames,
    allInAnimations: allAnimation.IN,
    allOutAnimations: allAnimation.OUT,
  },
};

const animationDurationUnits = [{ label: 's', value: 's' }];
const animationDurationUnitsSettings = {
  s: {
    min: 0,
    max: 2,
    step: 0.1,
  },
};

const animationDuration = {
  units: animationDurationUnits,
  unitsSettings: animationDurationUnitsSettings,
};

let defaultValue = {
  width: WidthTypesEnum.BOXED,
  showHeader: false,
  overlap: false,
  sticky: false,
  stickyStartAt: stickyStartAtValues.IMMEDIATELY,
  showTopBar: false,
  animation: {
    name: animationNameValues.SLIDE_DOWN,
  },
};

const defaultStructure = defaultNodeStructure({
  props: defaultValue,
  style: {
    animation: {
      duration: {
        unit: 's',
        value: 0.5,
      },
    },
  },
  localProps: {
    uuid: null,
  },
});

let logo = () => {
  return {
    name: ELEMENTS.LOGO,
  };
};

let centeredMenuStyle = defaultNodeStructure({
  style: {
    descendants: {
      innerMenu: {
        justifyContent: HorizontalAlignValues.CENTER,
      },
    },
  },
});

let menu = (structure = {}) => {
  let themeLocation = { id: 'header-menu', label: 'Header primary menu' };
  return getNavigationMenu(themeLocation, {
    ...structure,
  });
};

let mirror = (name, inner = false) => {
  return {
    name: ELEMENTS.MIRROR,
    ...defaultNodeStructure({
      localProps: {
        inner,
        source: name,
      },
    }),
  };
};

let colTypeContent = {
  logo: () => {
    return [logo()];
  },
  menu: structure => {
    return [menu(structure)];
  },
  custom: () => {
    return [];
  },
};

let colTypeContentSticky = {
  logo: () => {
    return [mirror('navigation-logo', true)];
  },
  menu: () => {
    return [mirror('navigation-menu', true)];
  },
  custom: () => {
    return [mirror('navigation-custom', true)];
  },
};

let col = (type, data = {}) => {
  let { width, stickyWidth, sticky = false } = data;

  let mobileWidth = data.mobileWidth || width;

  let children = sticky
    ? _.get(colTypeContentSticky, type, [])
    : _.get(colTypeContent, type, []);

  if (_.isFunction(children)) {
    children = children(_.get(data[type], 'structure', {}));
  }

  let stickyAncestor = {};

  if (stickyWidth) {
    stickyAncestor = {
      ancestor: {
        sticky: applyColumnWidth({}, stickyWidth),
      },
    };
  }

  let localProps = {
    internal: { navContent: { type } },
  };

  localProps = _.merge(localProps, data.localProps || {});

  if (!sticky) {
    localProps = _.merge(localProps, {
      attrs: {
        'data-placeholder-provider': `navigation-${type}`,
      },
      internal: { navContent: { type }, mirror: `navigation-${type}` },
    });
  }

  let props = _.merge(
    { verticalAlign: VerticalAlignValues.MIDDLE },
    data.props || {},
  );

  let node = {
    name: ELEMENTS.COLUMN,
    ...defaultNodeStructure({
      props,
      localProps: {
        ...localProps,
      },
      localStyle: {
        ...applyColumnWidth({}, width, mobileWidth),
        ...stickyAncestor,
      },
      style: {
        padding: paddingZero(),
        descendants: {
          outer: {
            padding: paddingZero(),
          },
        },
      },
    }),
    children,
  };

  return {
    type,
    width,
    mobileWidth,
    stickyWidth,
    node,
  };
};

let NavLayoutsEnum = {
  LOGO_SPACING_MENU: 'logo-spacing-menu',
  LOGO_ABOVE_MENU: 'logo-above-menu',
  LOGO_MENU_CUSTOM: 'logo-menu-custom',
  MENU_LOGO_CUSTOM: 'menu-logo-custom',
  LOGO_CUSTOM_MENU_BELLOW: 'logo-custom-menu-bellow',
  CUSTOM: 'custom',
  SAME: 'same',
};

const NavLayoutsStickyFreeEnum = [NavLayoutsEnum.SAME];

let NavLayoutsSticky = {
  [NavLayoutsEnum.LOGO_SPACING_MENU]: {
    cols: [
      col('logo', {
        width: getFitToContentColumn(),
        mobileWidth: getAutoColumn(),
        sticky: true,
      }),
      col('spacing', {
        width: getAutoColumn(),
        props: { hide: { mobile: true } },
        sticky: true,
      }),
      col('menu', {
        width: getFitToContentColumn(),
        mobileWidth: getFitToContentColumn(),
        sticky: true,
      }),
    ],
  },

  [NavLayoutsEnum.LOGO_MENU_CUSTOM]: {
    cols: [
      col('logo', {
        width: getFitToContentColumn(),
        mobileWidth: getAutoColumn(),
        sticky: true,
      }),
      col('menu', {
        width: getAutoColumn(),
        mobileWidth: getFitToContentColumn(),
        sticky: true,
      }),
      col('custom', {
        width: getFitToContentColumn(),
        mobileWidth: {
          type: 'custom',
          custom: { value: '100', unit: '%' },
        },
        sticky: true,
      }),
    ],
  },

  [NavLayoutsEnum.MENU_LOGO_CUSTOM]: {
    cols: [
      col('menu', {
        width: getPercentageColumn(40),
        mobileWidth: getAutoColumn(),
        sticky: true,
      }),
      col('logo', {
        width: getPercentageColumn(20),
        mobileWidth: getFitToContentColumn(),
        sticky: true,
      }),
      col('custom', {
        width: getPercentageColumn(40),
        mobileWidth: {
          type: 'custom',
          custom: { value: '100', unit: '%' },
        },
        sticky: true,
      }),
    ],
  },
};

let NavLayouts = {
  [NavLayoutsEnum.LOGO_SPACING_MENU]: {
    cols: [
      col('logo', {
        width: getFitToContentColumn(),
        mobileWidth: getAutoColumn(),
      }),
      col('spacing', {
        width: getAutoColumn(),
        props: { hide: { mobile: true } },
      }),
      col('menu', {
        width: getFitToContentColumn(),
        mobileWidth: getFitToContentColumn(),
      }),
    ],
  },

  [NavLayoutsEnum.LOGO_ABOVE_MENU]: {
    cols: [
      [col('logo', { width: getAutoColumn() })],
      [
        col('menu', {
          width: getAutoColumn(),
          menu: { structure: centeredMenuStyle },
        }),
      ],
    ],
    stickyLayout: NavLayoutsEnum.LOGO_SPACING_MENU,
  },

  [NavLayoutsEnum.LOGO_MENU_CUSTOM]: {
    cols: [
      col('logo', {
        width: getFitToContentColumn(),
        mobileWidth: getAutoColumn(),
      }),
      col('menu', {
        width: getAutoColumn(),
        mobileWidth: getFitToContentColumn(),
      }),
      col('custom', {
        width: getFitToContentColumn(),
        mobileWidth: {
          type: 'custom',
          custom: { value: '100', unit: '%' },
        },
      }),
    ],
  },
  [NavLayoutsEnum.MENU_LOGO_CUSTOM]: {
    cols: [
      col('menu', {
        width: getPercentageColumn(40),
        mobileWidth: getAutoColumn(),
      }),
      col('logo', {
        width: getPercentageColumn(20),
        mobileWidth: getFitToContentColumn(),
      }),
      col('custom', {
        width: getPercentageColumn(40),
        mobileWidth: {
          type: 'custom',
          custom: { value: '100', unit: '%' },
        },
      }),
    ],
  },
  [NavLayoutsEnum.LOGO_CUSTOM_MENU_BELLOW]: {
    cols: [
      [
        col('logo', { width: getFitToContentColumn() }),
        col('custom', { width: getAutoColumn() }),
      ],
      [col('menu', { width: getAutoColumn(100) })],
    ],
    stickyLayout: NavLayoutsEnum.LOGO_MENU_CUSTOM,
  },
};

const setStructureInfo = items => {
  _.each(items, item => {
    let names = [[]];
    _.each(item.cols, (col, index) => {
      if (_.isArray(col)) {
        names[index] = _.map(col, 'type');
      } else {
        names[0].push(col.type);
      }
    });
    item.structure = names;
  });
};

setStructureInfo(NavLayouts);
setStructureInfo(NavLayoutsSticky);

let NavLayoutsOptions = [
  {
    label: 'logo / nav',
    value: NavLayoutsEnum.LOGO_SPACING_MENU,
    icon: layoutTypeSvgs.logoNav,
  },

  {
    label: 'logo above menu',
    value: NavLayoutsEnum.LOGO_ABOVE_MENU,
    icon: layoutTypeSvgs.logoAbove,
  },

  {
    label: 'custom',
    value: NavLayoutsEnum.CUSTOM,
    icon: layoutTypeSvgs.custom,
  },
];

NavLayoutsOptions = withProMoreOptions(NavLayoutsOptions);

let NavLayoutsStickyOptions = _.filter(NavLayoutsOptions, item => {
  return _.has(NavLayoutsSticky, item.value);
});

NavLayoutsStickyOptions.push({
  label: 'same layout',
  value: NavLayoutsEnum.SAME,
});
NavLayoutsStickyOptions.push({ label: 'Custom', value: NavLayoutsEnum.CUSTOM });

NavLayoutsStickyOptions = addProTagToItems(
  NavLayoutsStickyOptions,
  NavLayoutsStickyFreeEnum,
);

const NavStatesTypes = {
  NORMAL: 'normal',
  STICKY: 'sticky',
};

const rowDefaults = defaultNodeStructure({
  props: {
    fullBackground: false,
    layout: {
      equalWidth: false,
      itemsPerRow: 1,
      horizontalGap: 0,
      verticalGap: 0,
      horizontalInnerGap: 0,
      verticalInnerGap: 0,
    },
    media: {
      mobile: {
        layout: {
          horizontalGap: 2,
          verticalGap: 2,
          horizontalInnerGap: 0,
          verticalInnerGap: 0,
        },
      },
    },
  },
  style: {
    padding: paddingZero(),
    descendants: {
      outer: {
        padding: paddingZero(),
      },
    },
  },
});

const navigationPadding = {
  top: {
    unit: 'px',
    value: 20,
  },
  bottom: {
    unit: 'px',
    value: 20,
  },
};

const stickyNavigationPadding = {
  top: {
    unit: 'px',
    value: 10,
  },
  bottom: {
    unit: 'px',
    value: 10,
  },
};

let defaultElement = {
  node: {
    name: ELEMENTS.NAVIGATION,
    ...defaultNodeStructure({
      style: {
        padding: navigationPadding,
        mobile: {
          padding: {
            top: {
              unit: 'px',
              value: 0,
            },
            bottom: {
              unit: 'px',
              value: 0,
            },
          },
        },
        ancestor: {
          sticky: {
            padding: stickyNavigationPadding,
            background: {
              color: '#ffffff',
            },
          },
        },
      },
    }),
    children: [
      {
        name: ELEMENTS.ROW,
        ...rowDefaults,
        children: _.map(
          NavLayouts[NavLayoutsEnum.LOGO_SPACING_MENU].cols,
          'node',
        ),
      },
    ],
  },
  rules: [],
};

const CComponentNavigation = {
  props: {
    width: {
      ui: WidthUi,
    },
    height,
    stickyStartAt,
    animation: {
      name: animationName,
    },
  },
  style: {
    animation: {
      duration: animationDuration,
    },
  },
  default: {
    element: defaultElement,
    structure: defaultStructure,
  },
  rowDefaults,
  NavStatesTypes,
  NavLayoutsOptions,
  NavLayoutsEnum,
  NavLayouts,
  NavLayoutsSticky,
  NavLayoutsStickyOptions,
};

const elementStyleByNavLayout = {
  [NavLayoutsEnum.LOGO_SPACING_MENU]: {
    'hop-logo'(element, sticky, panel) {
      panel.setProp('horizontalTextAlign', 'left', {
        media: 'desktop',
        nodeId: element.id,
        ancestor: '',
      });
      panel.setProp('horizontalTextAlign', 'left', {
        media: 'mobile',
        nodeId: element.id,
        ancestor: '',
      });
    },
    [MENU_COMPONENT_NAMES.HORIZONTAL](element, sticky, panel) {
      panel.setStyle('justifyContent', 'flex-end', {
        media: 'desktop',
        nodeId: element.id,
        styledComponent: 'innerMenu',
        ancestor: '',
      });

      panel.setStyle('textAlign', 'center', {
        nodeId: element.parentId,
        media: 'mobile',
        ancestor: '',
      });
    },
  },

  [NavLayoutsEnum.LOGO_ABOVE_MENU]: {
    'hop-logo'(element, sticky, panel) {
      panel.setProp('horizontalTextAlign', 'center', {
        media: 'desktop',
        nodeId: element.id,
        ancestor: '',
      });

      panel.setProp('horizontalTextAlign', 'center', {
        media: 'mobile',
        nodeId: element.id,
        ancestor: '',
      });
    },
    [MENU_COMPONENT_NAMES.HORIZONTAL](element, sticky, panel) {
      panel.setStyle('justifyContent', 'center', {
        media: 'desktop',
        nodeId: element.id,
        styledComponent: 'innerMenu',
        ancestor: '',
      });

      panel.setStyle('justifyContent', 'center', {
        media: 'mobile',
        nodeId: element.id,
        styledComponent: 'innerMenu',
        ancestor: '',
      });

      panel.setStyle('background.color', 'rgba(23, 37, 42, 0.48)', {
        nodeId:
          panel.$store.getters['page/allNodesById'][element.parentId].parentId,
        media: 'mobile',
        ancestor: '',
      });

      panel.setStyle('textAlign', 'center', {
        media: 'desktop',
        nodeId: element.parentId,
        ancestor: '',
      });

      panel.setStyle('textAlign', 'center', {
        media: 'mobile',
        nodeId: element.parentId,
        ancestor: '',
      });
    },
  },

  [NavLayoutsEnum.LOGO_MENU_CUSTOM]: {
    'hop-logo'(element, sticky, panel) {
      panel.setProp('horizontalTextAlign', 'left', {
        media: 'desktop',
        nodeId: element.id,
        ancestor: '',
      });

      panel.setProp('horizontalTextAlign', 'left', {
        media: 'mobile',
        nodeId: element.id,
        ancestor: '',
      });
    },
    [MENU_COMPONENT_NAMES.HORIZONTAL](element, sticky, panel) {
      panel.setStyle('justifyContent', 'flex-end', {
        media: 'desktop',
        nodeId: element.id,
        styledComponent: 'innerMenu',
        ancestor: '',
      });

      panel.setStyle('textAlign', 'center', {
        nodeId: element.parentId,
        media: 'mobile',
        ancestor: '',
      });
    },
    'hop-button-group'(element, sticky, panel) {
      panel.setStyle('textAlign', 'left', {
        media: 'desktop',
        nodeId: element.id,
        ancestor: '',
      });

      panel.setStyle('textAlign', 'center', {
        nodeId: element.id,
        media: 'mobile',
        ancestor: '',
      });
    },
  },

  [NavLayoutsEnum.MENU_LOGO_CUSTOM]: {
    'hop-logo'(element, sticky, panel) {
      panel.setProp('horizontalTextAlign', 'center', {
        media: 'desktop',
        nodeId: element.id,
        ancestor: '',
      });
    },

    [MENU_COMPONENT_NAMES.HORIZONTAL](element, sticky, panel) {
      panel.setStyle('justifyContent', 'flex-start', {
        media: 'desktop',
        nodeId: element.id,
        styledComponent: 'innerMenu',
        ancestor: '',
      });

      panel.setStyle('textAlign', 'left', {
        nodeId: element.parentId,
        media: 'mobile',
        ancestor: '',
      });
    },
    'hop-button-group'(element, sticky, panel) {
      panel.setStyle('textAlign', 'right', {
        media: 'desktop',
        nodeId: element.id,
        ancestor: '',
      });

      panel.setStyle('textAlign', 'center', {
        nodeId: element.id,
        media: 'mobile',
        ancestor: '',
      });
    },
  },

  [NavLayoutsEnum.LOGO_CUSTOM_MENU_BELLOW]: {
    'hop-logo'(element, sticky, panel) {
      panel.setProp('horizontalTextAlign', 'left', {
        media: 'desktop',
        nodeId: element.id,
        ancestor: '',
      });
    },
    [MENU_COMPONENT_NAMES.HORIZONTAL](element, sticky, panel) {
      panel.setStyle('justifyContent', 'center', {
        media: 'desktop',
        nodeId: element.id,
        styledComponent: 'innerMenu',
        ancestor: '',
      });

      panel.setStyle('background.color', 'rgba(23, 37, 42, 0.48)', {
        nodeId:
          panel.$store.getters['page/allNodesById'][element.parentId].parentId,
        media: 'mobile',
        ancestor: '',
      });

      panel.setStyle('textAlign', 'center', {
        nodeId: element.parentId,
        media: 'mobile',
        ancestor: '',
      });
    },
    'hop-button-group'(element, sticky, panel) {
      panel.setStyle('textAlign', 'right', {
        media: 'desktop',
        nodeId: element.id,
        ancestor: '',
      });

      panel.setStyle('textAlign', 'right', {
        nodeId: element.id,
        media: 'mobile',
        ancestor: '',
      });
    },
  },
};

export { CComponentNavigation, NavLayoutsEnum };
export { elementStyleByNavLayout };
