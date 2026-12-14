import { defaultNodeStructure } from '@/common/node-structure/index';
import row from '@/page-components/row/index';
import { groupDefaultElement as buttonGroupDefaultElement } from '@/page-components/blog/post/read-more/defaults';
export const defaultStyle = {};
export const defaultProps = {
  ...row.defaultValue,
  media: {
    mobile: row.mobileDefaultValue,
  },
};

export const defaultLocalProps = { noPostsFoundText: 'No posts found' };

const defaultStructure = defaultNodeStructure({
  style: defaultStyle,
  localProps: defaultLocalProps,
  props: defaultProps,
});

const defaultItemSlots = {
  slots: {
    item: [
      {
        name: 'hop-loop-item',
        children: [
          {
            name: 'hop-post-thumbnail',
          },
          {
            name: 'hop-post-title',
          },
          {
            name: 'hop-post-excerpt',
          },
          buttonGroupDefaultElement,
        ],
      },
    ],
  },
};

export { defaultItemSlots, defaultStructure as loopDefaultStructure };
