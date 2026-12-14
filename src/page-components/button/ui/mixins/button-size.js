import buttonConfig from '@/page-components/button/config';
import MultipleStylesMixin from '@/common/mixins/multiple-styles';

export default {
  mixins: [MultipleStylesMixin],
  methods: {
    setButtonSize(size, { smallDefault, mediumDefault, largeDefault }) {
      const BUTTON_SIZE_VALUES = buttonConfig.buttonSizeValues;
      switch (size) {
        case BUTTON_SIZE_VALUES.SMALL:
          this.applyMultipleStyles(smallDefault);
          break;
        case BUTTON_SIZE_VALUES.MEDIUM:
          this.applyMultipleStyles(mediumDefault);
          break;
        case BUTTON_SIZE_VALUES.LARGE:
          this.applyMultipleStyles(largeDefault);
          break;
        case BUTTON_SIZE_VALUES.CUSTOM:
          break;
      }
    },
  },
};
