<script>
import TopSettingsMenu from '@/page-components/base/ui/settings-menu/TopSettingsMenu';

export default {
  name: 'BasicTopSettingsMenu',
  extends: TopSettingsMenu,
  computed: {
    extraOptionsListClasses() {
      let cls = [
        'h-component-menu-options-top-settings',
        'h-component-menu-options--basic-top-settings',
      ];
      return cls;
    },
    items() {
      return {
        before: null,
        main: {
          icon: 'font-awesome/bars',
        },
        after: null,
      };
    },
  },
};
</script>
<style lang="scss">
.h-component-menu-options--basic-top-settings.h-component-menu-options--row
  > * {
  border-radius: 0;
}
</style>
