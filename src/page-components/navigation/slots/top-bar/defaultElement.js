import { ELEMENTS } from '@/page-components/components-list';
import {
  applyColumnWidth,
  getPercentageColumn,
} from '@/page-components/column/utils';
import { defaultNodeStructure } from '@/common/node-structure';
import { getDefaultSocialIcons } from '@/page-components/social-icons';
import { getDefaultIconList } from '@/page-components/icon-list/props/icon-list';
import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';

const columnDefaultData = defaultNodeStructure({
  props: {
    verticalAlign: VerticalAlignValues.MIDDLE,
  },
  localStyle: {
    ...applyColumnWidth({}, getPercentageColumn(50)),
  },
});
const rowDefaultData = defaultNodeStructure({
  props: {
    layout: {
      equalWidth: false,
    },
    fullBackground: true,
  },
  style: {
    background: {
      color: 'black',
    },
  },
});

const iconListDefault = {
  props: {
    listLayout: 'horizontal',
  },
  localProps: {
    iconList: getDefaultIconList(),
  },
  style: {
    descendants: {
      icon: {
        fill: 'white',
      },
      text: {
        typography: {
          color: 'white',
        },
      },
    },
  },
};

const socialIconsDefault = {
  localProps: {
    icons: getDefaultSocialIcons(),
  },
  style: {
    descendants: {
      'icon-content': {
        fill: 'white',
      },
    },
  },
};

let topBar = {
  name: 'hop-top-bar',
  children: [
    {
      name: ELEMENTS.ROW,
      ...rowDefaultData,
      children: [
        {
          name: ELEMENTS.COLUMN,
          ...columnDefaultData,
          children: [
            {
              name: ELEMENTS.ICON_LIST,
              ...defaultNodeStructure({
                ...iconListDefault,
              }),
            },
          ],
        },
        {
          name: ELEMENTS.COLUMN,
          ...columnDefaultData,
          children: [
            {
              name: ELEMENTS.SOCIAL_ICONS,
              ...defaultNodeStructure({
                ...socialIconsDefault,
              }),
            },
          ],
        },
      ],
    },
  ],
};

export default topBar;
