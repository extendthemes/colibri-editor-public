<script>
import styledComponents from './styled-components';
import WidgetComponent from '@/page-components/widget-area/widgets/WidgetComponent';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';

const settings = {
  menuItems: [DEFAULT_MENU_ITEMS.EDIT],
  presets: false,
  styledComponents,
  widgetType: 'widget_media_image',
};

export default {
  name: 'ImageWidget',
  extends: WidgetComponent,
  settings,
};
</script>

<style scoped>
</style>
