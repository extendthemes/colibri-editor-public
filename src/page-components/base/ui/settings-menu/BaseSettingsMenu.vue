<template>
  <span
    :class="menuClasses"
    :style="menuStyle"
    @click="menuClick">
    <span
      ref="optionsList"
      :class="optionsListClasses"
      :style="optionsListStyle">
      <settings-dropdown
        :node="component"
        :items="config.items"/>
    </span>
  </span>
</template>


<script>
import UiOptionsMenu from './ui-options-menu';
import SettingsDropdown from '@/page-components/base/ui/settings-menu/SettingsDropdown';

export default {
  name: 'BaseSettingsMenu',
  components: { SettingsDropdown },
  extends: UiOptionsMenu,
  computed: {
    config() {
      return {
        items: _.merge({}, this.defaultItems, this.items),
      };
    },
    items() {
      return {};
    },
    defaultItems() {
      return {
        before: null,
        after: null,
        main: {
          label: 'Select',
          action: this.select,
          icon: 'font-awesome/pencil-alt',
        },
      };
    },
    extraOptionsListClasses() {
      return [];
    },
    baseOptionsListClasses() {
      return ['h-component-menu-options'];
    },
    optionsListClasses() {
      return this.baseOptionsListClasses.concat(this.extraOptionsListClasses);
    },
    classes() {
      return [];
    },
    menuClasses() {
      return ['h-component-menu'].concat(this.classes);
    },
    menuStyle() {
      return {};
    },
    optionsListStyle() {
      return [this.optionsStyle];
    },
  },
  methods: {
    applyOffsets(rect, { overlayRect }) {
      rect.top += overlayRect.height;
      rect.bottom = rect.top + overlayRect.height;
      rect.left = rect.right - overlayRect.width;
      rect.x = rect.left;
      return rect;
    },
  },
};
</script>

<style lang="scss">
</style>
