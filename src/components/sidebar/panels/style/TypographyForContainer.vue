<template>
  <div>
    <sidebar-layout-control :use-separator="true">
      <div
        slot="control"
        class="d-flex justify-content-center">
        <a
          class="sidebar-link-button"
          @click="handleEditThemeDefaults">
          Edit theme defaults
        </a>
      </div>
    </sidebar-layout-control>

    <el-popover
      ref="boxShadowHeadings"
      placement="right-start"
      popper-class="sidebar-popover-container"
      title=""
      width="300"
      trigger="click">
      <h-color-picker
        v-for="(heading) in headings"
        :key="heading.tag"
        :value="getValue(`${heading.tag}.color`)"
        :label="`${heading.label} color`"
        @change="setValue(`${heading.tag}.color`, $event)"/>
    </el-popover>

    <h-color-picker
      :value="getValue('p.color', '', storeOptions)"
      label="Text color"
      @change="setValue('p.color', $event, storeOptions)"/>

    <h-color-picker
      :value="getValue('h1.color')"
      :slot-color-picker="true"
      :custom-size="{value:'41',unit:'px'}"
      label="Heading color"
      preview-size="custom"
      @change="setAllHeadings($event)">
      <options-button
        v-popover:boxShadowHeadings
        slot="slotColorPicker"
        style="margin-left: -7px;"/>
    </h-color-picker>

    <h-color-picker
      :value="getValue('a.color', '', storeOptions)"
      label="Link color"
      @change="setValue('a.color', $event, storeOptions)"/>

    <h-color-picker
      :value="getValue('a.states.hover.color', '', storeOptions)"
      label="Hover link color"
      @change="setValue('a.states.hover.color', $event, storeOptions)"/>

    <text-align-ui-wrapper
      :layout-config="{last: { controlSpacing: 'none'}}"
      :options="storeOptions"/>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import HButton from '../../../controls/Button';
import FontControl from './font/FontControl';
import BasePanel from '@/components/sidebar/panels/BasePanel';
import ResetButton from '../../../controls/ResetButton';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import HorizontalTextAlign from '@/components/sidebar/panels/content/HorizontalTextAlign';
import { InheritableMixin } from '@/components/sidebar/panels/common/mixins/inheritable';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import OptionsButton from '@/components/controls/OptionsButton';

export default {
  name: 'TypographyForContainer',
  components: {
    OptionsButton,
    TextAlignUiWrapper,
    HButton,
    ResetButton,
    FontControl,
    SidebarLayoutControl,
    HColorPicker,
    HorizontalTextAlign,
  },
  extends: BasePanel,
  mixins: [InheritableMixin],
  props: {
    panelsData: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {};
  },
  computed: {
    headings() {
      let headings = [];
      for (let i = 1; i <= 6; i++) {
        headings.push({ tag: 'h' + i, label: `Heading ${i}` });
      }
      return headings;
    },
    typographyDefaultText() {
      return 'this container uses the default theme typography settings';
    },
    menuItems() {
      return this.$store.getters['ui/sidebarMenuItems'];
    },
  },

  methods: {
    getValue(relPath) {
      return _.get(this.inheritedStyle.typography, relPath);
    },

    setValue(relPath, value, options) {
      this.setStyleFromChild(`typography.holders.${relPath}`, value, options);
    },

    setAllHeadings($event) {
      _.each(this.headings, heading => {
        this.setValue(`${heading.tag}.color`, $event, this.storeOptions);
      });
    },

    handleEditThemeDefaults() {
      this.$store.dispatch('ui/openSidebarMenuItem', {
        name: this.menuItems.typographyMenu,
      });
    },
  },
};
</script>

<style scoped>
.typography-note {
  background-color: rgba(255, 196, 74, 0.25);
  font-size: 11px;
  font-style: italic;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  color: #7e540e;
  font-weight: 500;
  padding: 20px;
}

.typography-note-text-node {
  font-weight: bold;
}
</style>
