<script>
import { ButtonSettings } from '@/page-components/button/settings';
import Button from '@/page-components/button/Button';
import { getLinkAttributes } from '@/common/node-structure/props/link-control';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';

const settings = {
  ...ButtonSettings,
  ...{
    menuItems: [
      DEFAULT_MENU_ITEMS.EDIT,
      DEFAULT_MENU_ITEMS.COPY_STYLE,
      DEFAULT_MENU_ITEMS.PASTE_STYLE,
      DEFAULT_MENU_ITEMS.DELETE,
    ],
  },
};

export default {
  name: 'HomeURLButton',
  extends: Button,
  computed: {
    linkAttributes() {
      let linkObject = this.getLocalProp('link');
      let linkAttributes = getLinkAttributes.call(this, linkObject);
      if (linkObject) {
        linkAttributes.href = '[colibri_home_url]';
      }
      return linkAttributes;
    },
  },
  settings,
};
</script>

<style scoped>
</style>
