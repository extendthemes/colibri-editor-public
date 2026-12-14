<script>
import BaseSettingsMenu from '@/page-components/base/ui/settings-menu/BaseSettingsMenu';

export default {
  name: 'SectionMenu',
  extends: BaseSettingsMenu,
  computed: {
    classes() {
      return ['section-options'];
    },
    items() {
      return {
        main: this.mainItem,
      };
    },
    mainItem() {
      return {
        label: 'Options',
        action: this.select,
        icon: 'font-awesome/cog',
      };
    },
  },
  methods: {
    applyOffsets(rect) {
      return rect;
    },
  },
};
</script>

<style lang="scss">
.section-options {
  .h-component-menu-options > * {
    border-radius: 50px;
  }

  .h-component-menu-option--main {
    color: white;
    background-color: $layout-color;

    svg.svg-icon.svg-fill {
      width: 16px !important;
      height: 16px !important;
    }

    .svg-icon {
      fill: white;
    }

    &:hover {
      background-color: $layout-color;
    }
  }

  .h-component-menu-option {
    padding: 8px;
  }
}
</style>
