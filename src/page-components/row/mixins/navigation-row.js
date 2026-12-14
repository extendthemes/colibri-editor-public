import { ELEMENTS } from '@/page-components/components-list';

const NavigationRowMixin = {
  computed: {
    isNavigationRow() {
      return this.parentModel.name === ELEMENTS.NAVIGATION;
    },
    isTopBarRow() {
      return this.parentModel.name === 'hop-top-bar';
    },

    parentWidth() {
      return this.getProp('width', null, {
        nodeId: this.parentModel.id,
      });
    },
  },
};

export { NavigationRowMixin };
