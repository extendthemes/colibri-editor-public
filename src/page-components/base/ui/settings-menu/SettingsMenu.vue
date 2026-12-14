<script>
import BaseSettingsMenu from '@/page-components/base/ui/settings-menu/BaseSettingsMenu';

export default {
  name: 'SettingsMenu',
  extends: BaseSettingsMenu,
  computed: {
    mainItem() {
      return {
        label: 'Options',
        action: this.select,
        icon: 'font-awesome/pencil-alt',
      };
    },
  },
};
</script>

<style lang="scss">
</style>
