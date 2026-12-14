<template>
  <div>
    <el-collapse
      :accordion="true"
      :value="activeName"
      @input="updateActiveName">
      <el-collapse-item
        v-if="getProp('layout')!=='iconWithLightbox'"
        title="Input style"
        name="inputStyle">


        <sidebar-layout-control>
          <select-control
            slot="control"
            :value="state"
            :items="searchConfig.stateInputStyleOptions"
            @change="state = $event"/>
        </sidebar-layout-control>

        <h-color-picker
          :value="getStyle('typography.color', '', storeOptions.input.currentStateOptions)"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event, storeOptions.input.currentStateOptions)"/>

        <h-color-picker
          :value="getStyle('background.color', '', storeOptions.input.currentStateOptions)"
          label="Background color"
          @change="setStyleFromChild('background.color', $event, storeOptions.input.currentStateOptions)"/>

        <h-color-picker
          :value="getStyle('border.left.color', '', storeOptions.input.currentStateOptions)"
          :layout-config="{useSeparator: true}"
          label="Border color"
          @change="setInputBorderColor"/>

        <border
          :value="getStyle('border', {}, storeOptions.input.normalStateOptions)"
          :show-color="false"
          @change="setStyleFromChild('border', $event, storeOptions.input.normalStateOptions)"/>

        <sidebar-layout-separator/>

        <typography-popup
          :show-line-height="false"
          :show-text-decoration="false"
          :value="getStyle('typography', {}, storeOptions.input.normalStateOptions)"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event, storeOptions.input.normalStateOptions)"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('layout') !== 'inputOnly'"
        title="Button style"
        name="buttonStyle">

        <sidebar-layout-control>
          <select-control
            slot="control"
            :value="state"
            :items="searchConfig.stateButtonStyleOptions"
            @change="state = $event"/>
        </sidebar-layout-control>

        <h-color-picker
          v-if="getProp('buttonType') === 'text'"
          :value="getStyle('typography.color', '', storeOptions.button.currentStateOptions)"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event, storeOptions.button.currentStateOptions)"/>

        <h-color-picker
          v-if="getProp('buttonType') === 'icon'"
          :value="getStyle('fill', '', storeOptions.icon.currentStateOptions)"
          label="Icon color"
          @change="setStyleFromChild('fill', $event, storeOptions.icon.currentStateOptions)"/>

        <h-color-picker
          :value="getStyle('background.color', '', storeOptions.button.currentStateOptions)"
          :layout-config="{useSeparator: true}"
          label="Background color"
          @change="setStyleFromChild('background.color', $event, storeOptions.button.currentStateOptions)"/>

        <slider-with-unit
          v-if="getProp('buttonType') === 'icon'"
          :value="getStyle('width',{},storeOptions.icon.normalStateOptions)"
          :min="searchConfig.iconSizeOptions.min"
          :max="searchConfig.iconSizeOptions.max"
          :step="searchConfig.iconSizeOptions.step"
          :unit-options="searchConfig.dimensionsUnits"
          :label="'Icon size'"
          value-can-be-empty
          @change="setStyleFromChild('width', $event, storeOptions.icon.normalStateOptions)"/>

        <slider-with-unit
          :value="getStyle('width',{}, storeOptions.button.normalStateOptions)"
          :min="searchConfig.buttonWidthOptions.min"
          :max="searchConfig.buttonWidthOptions.max"
          :step="searchConfig.buttonWidthOptions.step"
          :unit-options="searchConfig.dimensionsUnits"
          :label="'Button width'"
          :layout-config="{useSeparator:true}"
          value-can-be-empty
          @change="setStyleFromChild('width', $event, storeOptions.button.normalStateOptions)"/>

        <border
          :value="getStyle('border', {}, storeOptions.button.currentStateOptions)"
          @change="setStyleFromChild('border', $event, storeOptions.button.currentStateOptions)"/>

        <sidebar-layout-separator/>

        <typography-popup
          :show-line-height="false"
          :show-text-decoration="false"
          :layout-config="{last: {labelSpacing: 'none'}}"
          :value="getStyle('typography', {}, storeOptions.button.normalStateOptions)"
          @change="setStyleFromChild('typography', $event, storeOptions.button.normalStateOptions)"/>

      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('layout')==='iconWithLightbox'"
        title="Lightbox search"
        name="lightboxSearch">
        <h-color-picker
          :value="getStyle('background.color', '', storeOptions.lightbox.overlay.normalStateOptions)"
          label="Overlay color"
          @change="setStyleFromChild('background.color', $event, storeOptions.lightbox.overlay.normalStateOptions)"/>

        <slider-with-unit
          :value="getStyle('height', {}, storeOptions.lightbox.input.normalStateOptions)"
          :unit-options="searchConfig.lightboxButtonHeight.UNITS"
          :slider-limit-by-unit="searchConfig.lightboxButtonHeight.UNITS_SETTINGS"
          :layout-config="{useSeparator: true}"
          label="Input height"
          @change="setStyleFromChild('height', $event, storeOptions.lightbox.input.normalStateOptions)"/>

        <sidebar-layout-control>
          <select-control
            slot="control"
            :value="state"
            :items="searchConfig.stateInputStyleOptions"
            @change="state = $event"/>
        </sidebar-layout-control>
        <h-color-picker
          :value="getStyle('typography.color', '', storeOptions.lightbox.input.currentStateOptions)"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,storeOptions.lightbox.input.currentStateOptions)"/>

        <h-color-picker
          :value="getStyle('background.color', '', storeOptions.lightbox.input.currentStateOptions)"
          label="Background color"
          @change="setStyleFromChild('background.color', $event, storeOptions.lightbox.input.currentStateOptions)"/>

        <h-color-picker
          :value="getStyle('border.left.color', '', storeOptions.lightbox.input.currentStateOptions)"
          :layout-config="{useSeparator: true}"
          label="Border color"
          @change="setLightboxInputBorderColor"/>

        <border
          :value="getStyle('border', {},storeOptions.lightbox.input.normalStateOptions)"
          :show-color="false"
          @change="setStyleFromChild('border', $event, storeOptions.lightbox.input.normalStateOptions)"/>

        <sidebar-layout-separator/>
        <typography-popup
          :show-line-height="false"
          :show-text-decoration="false"
          :value="getStyle('typography', {},storeOptions.lightbox.input.currentStateOptions)"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event, storeOptions.lightbox.input.currentStateOptions)"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import searchConfig from '../index';
import HColorPicker from '@/components/controls/ColorPicker';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import TypographyPopup from '@/components/sidebar/panels/style/TypographyPopup';
import SelectControlOld from '@/components/controls/SelectOld';
import Border from '@/components/sidebar/panels/style/Border';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';

let statesValues = searchConfig.statesValues;
let storeOptions = {
  input: {
    currentStateOptions: {
      styledComponent: 'input',
    },
    normalStateOptions: {
      styledComponent: 'input',
      state: statesValues.NORMAL,
    },
  },
  button: {
    currentStateOptions: {
      styledComponent: 'button',
    },
    normalStateOptions: {
      styledComponent: 'button',
      state: statesValues.NORMAL,
    },
  },
  icon: {
    currentStateOptions: {
      styledComponent: 'icon',
    },
    normalStateOptions: {
      styledComponent: 'icon',
      state: statesValues.NORMAL,
    },
  },
  lightbox: {
    overlay: {
      normalStateOptions: {
        styledComponent: 'lightboxOverlay',
        state: statesValues.NORMAL,
      },
    },
    input: {
      currentStateOptions: {
        styledComponent: 'lightboxInput',
      },
      normalStateOptions: {
        styledComponent: 'lightboxInput',
        state: statesValues.NORMAL,
      },
    },
  },
};
export default {
  name: 'SearchBasicStyleUi',
  components: {
    SidebarLayoutSeparator,
    SliderWithUnit,
    HColorPicker,
    SidebarLayoutControl,
    TypographyPopup,
    SelectControlOld,
    Border,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      searchConfig,
      activeName_: 'inputStyle',
      storeOptions,
    };
  },
  computed: {
    defaultSettings() {
      return {
        state: this.state,
        styledComponent: this.defaultStyledComponent,
        media: this.selectedMedia,
      };
    },
  },

  methods: {
    setInputBorderColor($event) {
      let currentStateOptions = this.storeOptions.input.currentStateOptions;
      this.setStyleFromChild('border.left.color', $event, currentStateOptions);
      this.setStyleFromChild('border.right.color', $event, currentStateOptions);
      this.setStyleFromChild(
        'border.bottom.color',
        $event,
        currentStateOptions,
      );
      this.setStyleFromChild('border.top.color', $event, currentStateOptions);
    },
    setLightboxInputBorderColor($event) {
      let currentStateOptions = this.storeOptions.lightbox.input
        .currentStateOptions;
      this.setStyleFromChild('border.left.color', $event, currentStateOptions);
      this.setStyleFromChild('border.right.color', $event, currentStateOptions);
      this.setStyleFromChild(
        'border.bottom.color',
        $event,
        currentStateOptions,
      );
      this.setStyleFromChild('border.top.color', $event, currentStateOptions);
    },
    updateActiveName($event) {
      if (this.activeName !== $event) {
        this.state = statesValues.NORMAL;
      }
      this.activeName = $event;
    },
  },
};
</script>
