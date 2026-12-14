<script>
import RowComponent from '@/page-components/row/Row';
import { RowSettings } from '@/page-components/row/data/settings';
import TopSettingsMenu from '@/page-components/base/ui/settings-menu/TopSettingsMenu';

const settings = {
  ...RowSettings,
  ui: {
    menuComponent: TopSettingsMenu,
  },
};

export default {
  name: 'HopPostTagsContainer',
  extends: RowComponent,
  settings,
  methods: {
    bindsByComponent() {
      return {
        'outer-container': {
          props: {
            layoutWrapper: 'tags_container',
          },
        },
      };
    },
  },
};
</script>


<style scoped>
</style>
