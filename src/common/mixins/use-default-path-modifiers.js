import _ from '@/common/utils/lodash';

let UseDefaultSettingsMixin = {
  computed: {
    defaultSettings() {
      return {
        state: '',
        styledComponent: this.defaultStyledComponent,
        media: this.selectedMedia,
      };
    },
  },
};

export { UseDefaultSettingsMixin };
