import _ from '@/common/utils/lodash';

let multipleStyles = {
  methods: {
    applyMultipleStyles(style) {
      let styleCopy = _.cloneDeep(style);

      let descendants = _.get(styleCopy, 'descendants');
      if (descendants) {
        delete styleCopy.descendants;
      }

      this.setMultipleStyles(styleCopy);

      _.each(descendants, (descendantValue, descendantName) => {
        let options = {
          styledComponent: descendantName,
        };
        this.setMultipleStyles(descendantValue, options);
      });
    },
    setMultipleStyles(defaultValue, options = {}) {
      _.each(defaultValue, (value, property) => {
        this.setStyle(property, value, options);
      });
    },
  },
};

export default multipleStyles;
