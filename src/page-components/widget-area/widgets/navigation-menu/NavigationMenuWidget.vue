<script>
import styledComponents from './styled-components';
import WidgetComponent from '@/page-components/widget-area/widgets/WidgetComponent';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

const settings = {
  menuItems: [DEFAULT_MENU_ITEMS.EDIT],
  background: {
    types: [BACKGROUND_TYPES_VALUES.GRADIENT, BACKGROUND_TYPES_VALUES.IMAGE],
  },
  presets: false,
  styledComponents,
  widgetType: 'widget_nav_menu',
};

export default {
  name: 'NavigationMenuWidget',
  extends: WidgetComponent,
  settings,
};
</script>

<style scoped>
</style>
