<script>
import styledComponents from '@/page-components/button/styled-components';
import { buttonDefaultStructure as nodeStructure } from '@/page-components/button/defaults';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import Button from '@/page-components/button/Button';
import { getLinkAttributes } from '@/common/node-structure/props/link-control';

const settings = {
  styledComponents,
  background: {
    types: ['none', 'image', 'gradient'],
  },
  menuItems: [
    DEFAULT_MENU_ITEMS.EDIT,
    DEFAULT_MENU_ITEMS.COPY_STYLE,
    DEFAULT_MENU_ITEMS.PASTE_STYLE,
    DEFAULT_MENU_ITEMS.DELETE,
  ],
  presets: true,
  nodeStructure,
  overlay: { selector: '.h-button' },
};


export default {
  name: 'BlogPostReadMoreButton',
  extends: Button,
  computed: {
    linkAttributes() {
      let linkObject = this.getLocalProp('link');
      let linkAttributes = getLinkAttributes.call(this, linkObject);
      if (linkObject) {
        linkAttributes.href = '[colibri_post_link]';
      }
      return linkAttributes;
    },
  },
  settings,
};
</script>

<style scoped>
</style>
