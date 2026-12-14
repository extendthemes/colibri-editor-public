import { defaultNodeStructure } from '@/common/node-structure';
import { ELEMENTS } from '@/page-components/components-list';
import _ from '@/common/utils/lodash';
import Vue from 'vue';
const DEFAULT_CONTENT_SWAP = {
  name: ELEMENTS.CONTENT_SWAP,
  children: [
    {
      name: 'hop-content-swap-default',
      ...defaultNodeStructure({
        style: {
          textAlign: 'center',
        },
      }),
      children: [
        {
          name: 'hop-text',
          ...defaultNodeStructure({
            localProps: {
              content: '<p><span>State normal</span></p>',
            },
          }),
        },
      ],
    },
    {
      name: 'hop-content-swap-hover',
      ...defaultNodeStructure({
        style: {
          textAlign: 'center',
        },
      }),
      children: [
        {
          name: 'hop-text',
          ...defaultNodeStructure({
            localProps: {
              content: '<p><span>State hover</span></p>',
            },
          }),
        },
        {
          name: 'hop-icon',
        },
      ],
    },
  ],
};
const getContentSwap = () => {
  let contentDefaultPresets =
    Vue.$mainStore.getters['content/contentDefaultPresets'];
  let defaultPreset = _.get(contentDefaultPresets, ELEMENTS.CONTENT_SWAP, null);
  if (defaultPreset) {
    return _.get(defaultPreset, 'element', DEFAULT_CONTENT_SWAP);
  }
  return DEFAULT_CONTENT_SWAP;
};

export { getContentSwap };
