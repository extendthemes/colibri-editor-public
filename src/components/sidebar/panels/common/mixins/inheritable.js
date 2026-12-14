import typography from '@/common/node-structure/styles/typography';
import { walkNodeUp } from '@/store/utils';
import _ from '@/common/utils/lodash';
import { THEME_TYPOGRAPHY } from '@/store/constants';

const InheritableMixin = {
  props: {
    storeOptions: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  computed: {
    themeTypography() {
      return this.$store.getters[`site/${THEME_TYPOGRAPHY}`];
    },
    selectionTypography() {
      if (this.getStyle) {
        return this.getStyle('typography.holders', {}, this.storeOptions);
      }

      return {};
    },
    inheritedTypography() {
      let typo = {};
      walkNodeUp(this.selection, node => {
        let nodeTypo = this.getStyle(
          'typography.holders',
          {},
          { nodeId: node.id, styledComponent: '' },
        );
        typo = _.merge({}, nodeTypo, typo);
      });
      typo = _.merge(
        {},
        _.get(this.themeTypography, 'holders', {}),
        typo,
        this.selectionTypography,
      );
      return typo;
    },

    inheritedStyle() {
      return {
        typography: this.inheritedTypography,
      };
    },
  },
};

export { InheritableMixin };
