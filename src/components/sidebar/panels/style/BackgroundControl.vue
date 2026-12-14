<template>
  <div>
    <h-color-picker
      :value="getValue('color')"
      :layout-config="{useSeparator:true}"
      :label="labelColor"
      @change="setValue('color', $event,true)"/>

    <sidebar-layout-control
      :use-separator="separatorOptionTypeSeparator"
      :control-spacing="controlSpacingOptionsTypeSeparator">
      <label slot="label">Background type</label>
      <a
        slot="labelRight"
        class="sidebar-link-button"
        @click="handleChangeType('none')">
        NONE
      </a>
      <select-control
        slot="control"
        :disabled="backgroundTypeIsDisabled"
        :items="typeItems"
        :value="getValue('type')"
        class="background-types-select"
        @change="handleChangeType($event)"/>
    </sidebar-layout-control>

    <sidebar-layout-control
      :use-separator="separatorOptionIfOverlay"
      :control-spacing="controlSpacingOptionIfOverlay">
      <component
        v-if="backgroundTypeControlsArguments"
        slot="control"
        :disabled="backgroundTypeIsDisabled"
        :is="backgroundTypeControlsArguments.componentName"
        :value="backgroundTypeControlsArguments.value"
        :is-background="true"
        :background-settings="backgroundSettings"
        @change="setValue(backgroundTypeControlsArguments.path, $event, true)"/>
      <pro-more-options
        v-if="showProMoreOptionsLine"
        slot="control"
        :block="true"
        :label="$t('pro.more.background')"
        usource="background/more-options-settings"/>
    </sidebar-layout-control>

    <el-popover
      v-if="showOverlayOptions && isNormalState"
      ref="overlayPopover"
      :disabled="!(showOverlayOptions && getValue('overlay.enabled'))"
      placement="right-start"
      popper-class="sidebar-popover-container"
      title=""
      trigger="click"
      width="300"
      @show="onOverlayPopoverOpened">
      <background-overlay-control
        v-if="getValue('overlay.enabled', false)"
        :value="getValue('overlay')"
        :popover-opened="overlayPopoverOpened"
        @change="setValue('overlay', $event, true)"/>
    </el-popover>

    <div v-if="showOverlayOptions && isNormalState">
      <template v-if="!disabledOverlay">
      <sidebar-layout-control label-spacing="none">
        <label slot="label">Background overlay</label>
        <el-switch
          slot="labelRight0"
          ref="overlaySwitch"
          :disabled="backgroundTypeIsDisabled"
          :value="getValue('overlay.enabled')"
          @change="handleOverlayToggle"/>
        <settings-button
          v-popover:overlayPopover
          slot="labelRight1"
          :disabled="disabledSettingsButton"/>
        <reset-button
          slot="labelRight2"
          @click="setValue('overlay', {}, true, {options: {unset: true}})"/>
      </sidebar-layout-control>
      </template>
    </div>


    <slot/>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import SelectControl from '../../../controls/Select';
import HColorPicker from '../../../controls/ColorPicker';
import BackgroundImageControl from './background-control/BackgroundImageControl';
import BackgroundGradientControl from './background-control/BackgroundGradientControl';
import BackgroundVideoControl from './background-control/BackgroundVideoControl';
import BackgroundOverlayControl from './background-control/BackgroundOverlayControl';
import BackgroundSlideshowControl from './background-control/BackgroundSlideshowControl';
import HButton from './../../../controls/Button';
import Background, {
  BackgroundTypes,
  BACKGROUND_TYPES_VALUES,
} from '@/common/node-structure/styles/background/background';
import RootCommunication from '../../../../common/mixins/communications/root-communication';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SettingsButton from '@/components/controls/SettingsButton';
import { getSlidesDefault } from '@/common/node-structure/styles/background/slideshow';
import BasePanel from '@/components/sidebar/panels/BasePanel';
import AvailableInPro from '@/components/controls/free/AvailableInPro';
import ProMoreOptions from '@/components/controls/free/ProMoreOptions';
import {
  addProTagToItems,
  isProMoreOptionsItem,
  proMoreOptionsItem,
  withoutProMoreOptions,
} from '@/common/utils';
import ResetButton from '@/components/controls/ResetButton';

let background = Background.default;

export default {
  name: 'BackgroundControl',
  components: {
    ProMoreOptions,
    ResetButton,
    AvailableInPro,
    HColorPicker,
    SelectControl,
    BackgroundImageControl,
    BackgroundGradientControl,
    BackgroundVideoControl,
    BackgroundOverlayControl,
    BackgroundSlideshowControl,
    HButton,
    SidebarLayoutControl,
    SettingsButton,
  },
  extends: BasePanel,
  mixins: [RootCommunication],
  props: {
    value: {
      type: Object,
      default() {
        return {};
      },
    },
    labelColor: {
      type: String,
      default: 'Color',
    },
    types: {
      type: Array,
      default() {
        return _.map(BackgroundTypes, 'value');
      },
    },
    freeTypes: {
      type: Array,
      default() {
        return _.map(BackgroundTypes, 'value');
      },
    },
    showOverlayOptions: {
      type: Boolean,
      default: false,
    },
    extraSettings: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      overlayPopoverOpened: false,
      typesOption: ['image', 'gradient'],
    };
  },
  computed: {
    disabledSettingsButton() {
      return (
        !(this.showOverlayOptions && this.getValue('overlay.enabled')) ||
        this.backgroundTypeIsDisabled ||
        this.disabledOverlay
      );
    },
    disabledOverlay() {
      return _.get(this.backgroundSettings, 'overlay.disabled', false);
    },
    backgroundSettings() {
      let background = _.merge(
        {},
        this.getSetting('background'),
        this.extraSettings,
      );
      return background;
    },
    getState() {
      return this.state;
    },

    val() {
      let val = _.merge({}, background, this.value);
      return val;
    },

    type() {
      return this.val.type;
    },

    enabledTypes() {
      if (!this.types) {
        return [];
      }

      let enabledTypes = _.filter(BackgroundTypes, type => {
        return this.types.indexOf(type.value) != -1 && type.value !== 'none';
      });

      let backgroundWrapperTypes = [
        BACKGROUND_TYPES_VALUES.SLIDESHOW,
        BACKGROUND_TYPES_VALUES.VIDEO,
      ];

      if (!this.isNormalState) {
        let activeType = this.getValue('type');
        if (!backgroundWrapperTypes.includes(activeType)) {
          enabledTypes = _.filter(enabledTypes, type => {
            return !backgroundWrapperTypes.includes(type.value);
          });
        }
      }

      enabledTypes = addProTagToItems(enabledTypes, this.freeTypes);

      return enabledTypes;
    },

    typeItems() {
      let items = this.enabledTypes;
      items = withoutProMoreOptions(items);
      if (this.showProMoreOptionsSegment) {
        items = items.concat([
          { ...proMoreOptionsItem(), usource: 'background/more-options' },
        ]);
      }
      return items;
    },

    showProMoreOptionsSegment() {
      return _.some(this.enabledTypes, isProMoreOptionsItem);
    },
    showProMoreOptionsLine() {
      if (this.showProMoreOptionsSegment) {
        return false;
      }
      if (this.showOverlayOptions && this.isNormalState && this.disabledOverlay) {
        return true;
      }
      if (this.type === BACKGROUND_TYPES_VALUES.GRADIENT) {
        return true;
      }
      if (this.type === BACKGROUND_TYPES_VALUES.IMAGE) {
        const image = _.get(this.backgroundSettings, 'image', {});
        if (_.get(image, 'showParallax') && _.get(image, 'disableParallax')) {
          return true;
        }
      }
      return false;
    },

    backgroundTypeControlsArguments() {
      let type = this.type;
      if (!type || type == 'none') {
        return null;
      }

      let componentName = `background-${type}-control`;
      let path = null;
      switch (type) {
        case 'image':
        case 'gradient':
          path = 'image[0]';
          break;
        case 'video':
          path = 'video';
          break;
        case 'slideshow':
          path = 'slideshow';
          break;
      }

      return {
        componentName,
        value: _.get(this.val, path),
        path,
      };
    },
    controlSpacingOptionsTypeSeparator() {
      let controlSpacing = 'large';
      if (this.type === 'none' && this.showOverlayOptions === true) {
        controlSpacing = 'none';
      }
      return controlSpacing;
    },
    separatorOptionTypeSeparator() {
      return this.type !== 'none';
    },
    separatorOptionIfOverlay() {
      return this.showOverlayOptions && this.isNormalState;
    },
    controlSpacingOptionIfOverlay() {
      if (!this.separatorOptionIfOverlay) {
        return 'none';
      }
      return 'extraLarge';
    },
    isNormalState() {
      return this.state === '';
    },

    backgroundTypeIsDisabled() {
      let type = this.getValue('type');
      if (
        !this.isNormalState &&
        (type === BACKGROUND_TYPES_VALUES.SLIDESHOW ||
          type === BACKGROUND_TYPES_VALUES.VIDEO)
      ) {
        return true;
      }

      return false;
    },
    globalData() {
      let globalData = this.getStyle('background', {}, { media: 'desktop' });
      let mergedGlobalData = _.merge({}, background, globalData);
      return mergedGlobalData;
    },
  },
  methods: {
    handleOverlayToggle($event) {
      this.setValue('overlay.enabled', $event);
    },
    getGlobalValue(path, defaultValue) {
      return _.get(this.globalData, path, defaultValue);
    },
    handleChangeType(newValue) {
      if (this.backgroundTypeIsDisabled) {
        return;
      }
      this.setValue('type', newValue);

      if (this.isNormalState) {
        let backgroundWrapperTypes = [
          BACKGROUND_TYPES_VALUES.SLIDESHOW,
          BACKGROUND_TYPES_VALUES.VIDEO,
        ];
        if (backgroundWrapperTypes.includes(newValue)) {
          this.setValue('type', null, false, {
            options: {
              unset: true,
              state: 'hover',
            },
          });
        }
      }

      if (newValue === 'image') {
        this.setValue('image[0].source.url', '', false, {
          options: {
            unset: true,
          },
        });
      }

      switch (newValue) {
        case 'image':
        case 'gradient':
          this.setValue('image[0].source.type', newValue);
          break;
        case 'slideshow':
          this.checkIfDefaultStateIsSet();
          break;
      }
    },
    onOverlayPopoverOpened() {
      this.overlayPopoverOpened = true;
    },
    checkIfDefaultStateIsSet() {
      let slides = _.get(this.value, 'slideshow.slides');
      if (slides === undefined) {
        let slidesDefaultValue = getSlidesDefault();
        this.setValue('slideshow.slides', slidesDefaultValue);
      }
    },
  },
};
</script>

<style lang="scss">
.background-types-select .colibri-pro-item .colibri-pro-item__badge {
  margin-top: -10px;
  margin-right: -10px;
  z-index: 999;
}
</style>
