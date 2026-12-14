
<script>
import { accordionMenuSettings } from '@/page-components/menu/data/defaults';
import Component from '@/page-components/menu/Menu';
import MENU_CONFIG from '@/page-components/menu/index';
const LAYOUT_VALUES = MENU_CONFIG.PROPERTIES.PROPS.layout.VALUES;
export default {
  extends: Component,
  menuType: LAYOUT_VALUES.ACCORDION,
  settings: accordionMenuSettings,
};
</script>

<style scoped>
</style>
