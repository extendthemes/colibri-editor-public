<script>
import styledComponents from './styled-components';
import WidgetComponent from '@/page-components/widget-area/widgets/WidgetComponent';
import { searchWidgetDefaultStructure as nodeStructure } from './defaults';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

const settings = {
  menuItems: [DEFAULT_MENU_ITEMS.EDIT],
  background: {
    types: [BACKGROUND_TYPES_VALUES.GRADIENT, BACKGROUND_TYPES_VALUES.IMAGE],
  },
  nodeStructure,
  presets: false,
  styledComponents,
  widgetType: 'widget_search',
};

export default {
  name: 'SearchWidget',
  extends: WidgetComponent,
  settings,
  methods: {
    afterUpdate() {
      let form = this.$el.querySelector('form');
      if (form) {
        form.outerHTML = this.$service.provider.data('default_search_form');
      }
    },
  },
};
</script>
