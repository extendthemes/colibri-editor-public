import { properties } from '@/page-components/hero-section/index';
import { defaultNodeStructure } from '@/common/node-structure';
import {
  applyColumnWidth,
  getPercentageColumn,
} from '@/page-components/column/utils';
import ButtonGroup from './default-content/children/button-group';
import Heading from './default-content/children/heading';
import Text from './default-content/children/text';
import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';

const PROPS = properties.PROPS;
const COLUMN_PROPS = properties.COLUMN_PROPS;
const LAYOUT_VALUES = PROPS.heroSection.layout.VALUES;
const MEDIA_TYPE_VALUES = PROPS.heroSection.mediaType.VALUES;
const COLUMN_TYPE_VALUES = COLUMN_PROPS.internal.heroSection.type.VALUES;

export const getColumnData = ({ heroType, columnWidthAsPercentage }) => {
  let localProps = {
    internal: {
      heroSection: {
        type: heroType,
      },
    },
  };
  let defaultColumnWidth = 100;
  let columnWidth = columnWidthAsPercentage
    ? columnWidthAsPercentage
    : defaultColumnWidth;
  let localStyle = {
    ...applyColumnWidth(
      {},
      getPercentageColumn(columnWidth),
      getPercentageColumn(100),
    ),
  };

  let props = {
    verticalAlign: VerticalAlignValues.MIDDLE,
  };
  return defaultNodeStructure({ localProps, localStyle, props });
};

let heroStyle = {
  typography: {
    holders: {
      h1: { color: '${theme.colors.4}' },
      h2: { color: '${theme.colors.4}' },
      h3: { color: '${theme.colors.4}' },
      h4: { color: '${theme.colors.4}' },
      h5: { color: '${theme.colors.4}' },
      h6: { color: '${theme.colors.4}' },
      p: { color: '${theme.colors.4}' },
    },
  },
  background: {
    type: 'image',
  },
  padding: {
    top: {
      unit: 'px',
      value: '150',
    },
    bottom: {
      unit: 'px',
      value: '150',
    },
  },
};
let defaultTextColumnContent = [Heading, Text, ButtonGroup];
let defaultHero = {
  node: {
    name: 'hop-hero',
    ...defaultNodeStructure({
      props: {
        heroSection: {
          layout: LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT,
          mediaType: MEDIA_TYPE_VALUES.IMAGE,
        },
        attrs: {
          name: 'hero',
          id: 'hero',
        },
      },
      style: heroStyle,
    }),
    children: [
      {
        name: 'hop-row',
        ...defaultNodeStructure({
          props: { layout: { equalWidth: false } },
        }),
        children: [
          {
            name: 'hop-column',
            ...getColumnData({ heroType: COLUMN_TYPE_VALUES.TEXT }),
            children: defaultTextColumnContent,
          },
        ],
      },
    ],
  },
  rules: [],
};
export { defaultHero, defaultTextColumnContent };
export default {
  defaultHero,
};
