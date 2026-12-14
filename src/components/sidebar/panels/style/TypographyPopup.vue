<template>
  <div>
    <el-popover
      ref="fontPopover"
      placement="right-start"
      title=""
      width="300"
      trigger="click"
      popper-class="sidebar-popover-container"
      @show="onPopoverOpened">
      <font-control
        v-if="popoverOpened"
        :value="val"
        :show-color="false"
        :show-line-height="showLineHeight"
        :show-text-decoration="showTextDecoration"
        :show-size="showSize"
        :popover-opened="popoverOpened"
        @change="handleChange"/>
    </el-popover>
    <sidebar-layout-control
      :control-spacing="getLayoutData('last.controlSpacing')"
      :label-spacing="getLayoutData('last.labelSpacing')"
      :use-separator="getLayoutData('useSeparator')">
      <label slot="label">{{ label }}</label>
      <reset-button
        slot="labelRight1"
        @click="handleReset('')"/>
      <settings-button
        v-popover:fontPopover
        slot="labelRight2"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import HButton from '../../../controls/Button';
import FontControl from './font/FontControl';
import RootCommunication from '../../../../common/mixins/communications/root-communication';
import ResetButton from '../../../controls/ResetButton';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Typography from '@/common/node-structure/styles/typography';
import SettingsButton from '@/components/controls/SettingsButton';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import { InheritableMixin } from '@/components/sidebar/panels/common/mixins/inheritable';

export default {
  name: 'TypographyPopup',
  components: {
    HButton,
    ResetButton,
    FontControl,
    SidebarLayoutControl,
    SettingsButton,
  },
  mixins: [RootCommunication, SidebarLayoutMixin, InheritableMixin],
  props: {
    label: {
      type: String,
      default: 'Typography',
    },
    value: {
      type: Object,
      default() {
        return {};
      },
    },
    layoutConfig: {
      type: Object,
      default() {
        return {
          last: {
            labelSpacing: 'extraLarge',
          },
        };
      },
    },
    type: {
      type: String,
      default: 'paragraph',
    },

    tag: {
      type: String,
      default: 'p',
    },
    showLineHeight: {},
    showTextDecoration: {},
    showSize: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      popoverOpened: false,
    };
  },
  computed: {
    val() {
      let inherited = _.get(this.inheritedStyle, `typography.${this.tag}`, {});
      return _.merge({}, Typography.default, inherited, this.value);
    },
  },
  methods: {
    handleChange($event) {
      let value = _.get($event, 'value', false);
      let options = {};
      if (_.isString(value) && value == '') {
        options.unset = true;
      }
      this.setValue('', $event, true, { options });
    },
    onPopoverOpened() {
      this.popoverOpened = true;
    },
  },
};
</script>

<style scoped>
.typography-right-button {
  padding-right: 15px;
}
</style>
