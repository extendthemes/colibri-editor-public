<script>
import MENU_CONFIG from '@/page-components/menu/index';
import Component from '@/page-components/menu/Menu';
const LAYOUT_VALUES = MENU_CONFIG.PROPERTIES.PROPS.layout.VALUES;
import { horizontalMenuSettings } from '@/page-components/menu/data/defaults';

export default {
  extends: Component,
  menuType: LAYOUT_VALUES.HORIZONTAL,
  settings: horizontalMenuSettings,
};
</script>

<style scoped>
</style>
