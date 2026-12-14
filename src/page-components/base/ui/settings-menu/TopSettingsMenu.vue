<script>
import _ from '@/common/utils/lodash';
import BaseTopSettingsMenu from '@/page-components/base/ui/settings-menu/BaseTopSettingsMenu';

export default {
  name: 'TopSettingsMenu',
  extends: BaseTopSettingsMenu,
  computed: {
    extraOptionsListClasses() {
      let cls = ['h-component-menu-options-top-settings'];
      return cls;
    },
  },

  methods: {
    doAction(option) {
      option.action();
    },
  },
};
</script>

<style lang="scss">
.h-component-menu-options-top-settings {
  .h-component-menu-option {
    background-color: $components-ui-color !important;
  }
}
</style>
