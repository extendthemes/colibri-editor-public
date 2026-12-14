import contentComponentsLayoutConfig from '@/components/layout/config/contentComponentsLayout';
import _ from '@/common/utils/lodash';

let sidebarLayout = {
  computed: {
    layoutWithDefault() {
      return _.merge(
        {},
        contentComponentsLayoutConfig.defaultValue,
        this.layoutConfig,
      );
    },
  },
  methods: {
    getLayoutData(path) {
      return _.get(this.layoutWithDefault, path);
    },
  },
};

export default sidebarLayout;
