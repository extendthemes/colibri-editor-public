import _ from '@/common/utils/lodash';
import Vue from 'vue';

const optionsTab = {
  content: {
    value: 'content',
    label: 'Content',
  },
  style: {
    value: 'style',
    label: 'Style',
  },
  advanced: {
    value: 'advanced',
    label: 'Advanced',
  },
};

import EmptyPanel from '@/components/sidebar/panels/EmptyPanel';


const EmptyContentUi = Vue.extend({
  name: 'EmptyContentUi',
  functional: true,
  render(h) {
    return h(EmptyPanel, {
      props: { message: 'There are no properties available for this element.' },
    });
  },
});

const EmptyBasicStyleUi = Vue.extend({
  name: 'EmptyBasicStyleUi',
  functional: true,
  render(h) {
    return h(EmptyPanel, {});
  },
});

const defaultPanels = {
  content: EmptyContentUi,
  basicStyle: EmptyBasicStyleUi,
};

const getComponentPanel = (name, panelName) => {
  let fullName = _.pascalCase(name + '-' + panelName);
  let panel = _.get(Vue.$registeredPanels, fullName, false);
  if (!panel) {
    return defaultPanels[panelName];
  }
  return fullName;
};
export { optionsTab, getComponentPanel };
