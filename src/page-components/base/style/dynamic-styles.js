import _ from '@/common/utils/lodash';
import { denormalizeProps } from '@/common/node-structure/utils/normalize';
import { getStyledComponentSelector } from '@/common/node-structure/structure';
const DynamicStylesMixin = {
  methods: {
    styleToClass(name, local = false) {
      return _.get(this.dynamicStylesClasses(local), name, '');
    },

    updateStyles(rules, local) {
      if (_.isEmpty(rules)) {
        return;
      }

      let styleType = !local ? 'dynamic' : undefined;

      if (styleType) {
        this.$styleManager.resetComponentRules({ styleType, node: this.model });
      }

      _.each(rules, (style, name) => {
        let newStyle = denormalizeProps(style);
        let styledCSelector = getStyledComponentSelector(this.model, name);
        let selector = '.' + this.componentInstanceClass(name, 'dynamic');
        if (styledCSelector) {
          selector =
            '.' + this.componentInstanceClass() + ' ' + styledCSelector;
        }


        let options = {
          selector,
          node: this.model,
          styledComponents: this.styledComponents,
        };

        if (styleType) {
          options.styleType = 'dynamic';
        }
        this.$styleManager.addComponentRules(newStyle, options);
      });
    },

    dynamicStylesClasses(local = false) {
      let selectors = {};
      let styles = local ? this.localDynamicStyles : this.dynamicStyles;
      Object.keys(styles).forEach(name => {
        selectors[name] = this.componentInstanceClass(name, 'dynamic');
      });
      return selectors;
    },
  },

  computed: {

    localDynamicStyles() {
      return {};
    },

    dynamicStyles() {
      return {};
    },
  },

  watch: {
    localDynamicStyles: {
      immediate: true,
      handler(value) {
        this.updateStyles(value, true);
      },
    },
    dynamicStyles: {
      immediate: true,
      handler(value) {
        this.updateStyles(value);
      },
    },
  },
};

export default DynamicStylesMixin;
