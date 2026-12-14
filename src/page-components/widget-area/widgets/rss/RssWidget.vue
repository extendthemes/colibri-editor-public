<script>
import styledComponents from './styled-components';
import WidgetComponent from '@/page-components/widget-area/widgets/WidgetComponent';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';
import { rssWidgetDefaultStructure as nodeStructure } from './defaults';

const settings = {
  menuItems: [DEFAULT_MENU_ITEMS.EDIT],
  background: {
    types: [BACKGROUND_TYPES_VALUES.GRADIENT, BACKGROUND_TYPES_VALUES.IMAGE],
  },
  presets: false,
  nodeStructure,
  styledComponents,
  widgetType: 'widget_rss',
};

export default {
  name: 'RssWidget',
  extends: WidgetComponent,
  settings,
};
</script>

<style scoped>
</style>
