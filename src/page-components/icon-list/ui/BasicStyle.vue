<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">

      <el-collapse-item
        title="List"
        name="list">
        <slider-with-unit
          :value="getSpace()"
          :min="offsetSizeSettings.min"
          :max="offsetSizeSettings.max"
          :step="offsetSizeSettings.step"
          :unit-options="iconList.dimensionsUnits"
          :show-slider="activeName === 'list'"
          label="Item spacing"
          value-can-be-empty
          @change="setSpace($event)"/>

        <sidebar-layout-control
          :label-spacing="labelSpacingDivider.label"
          :use-separator="labelSpacingDivider.separator">
          <label slot="label">Divider</label>
          <el-switch
            slot="labelRight"
            :value="getProp('listDivider')"
            @change="setProp('listDivider', $event)"/>
        </sidebar-layout-control>


        <sidebar-layout-control
          v-if="getProp('listDivider')===true"
          label-spacing="large">
          <label slot="label">Divider type</label>
          <select-control-old
            slot="labelRight"
            :value="getStyle('border.bottom.style', '',{styledComponent: 'divider'})"
            :items="iconListConfig.stylesBorder"
            @change="setStyle('border.bottom.style', $event,{styledComponent: 'divider'});setStyle('border.left.style', $event,{styledComponent: 'divider'})"/>
        </sidebar-layout-control>


        <h-color-picker
          v-if="getProp('listDivider')===true"
          :value="getStyle('border.bottom.color', '',{styledComponent: 'divider'})"
          label="Color"
          @change="setStyleFromChild('border.bottom.color', $event,{styledComponent: 'divider'});setStyleFromChild('border.left.color', $event,{styledComponent: 'divider'});setStyleFromChild('color', $event,{styledComponent: 'divider'})"/>

        <slider-with-unit
          v-if="getProp('listDivider')===true"
          :value="getBorder()"
          :min="iconListConfig.thicknessOptions.min"
          :max="iconListConfig.thicknessOptions.max"
          :step="iconListConfig.thicknessOptions.step"
          :unit-options="iconList.dimensionsUnits"
          :label="'Thickness'"
          :show-slider="activeName === 'list'"
          value-can-be-empty
          @change="setBorder($event)"/>

        <slider-with-unit
          v-if="getProp('listDivider')===true"
          :value="getSizeDivider()"
          :min="iconListConfig.sizeDividerOptions.min"
          :max="iconListConfig.sizeDividerOptions.max"
          :step="iconListConfig.sizeDividerOptions.step"
          :unit-options="iconListConfig.procentUnits"
          :label="nameSizeLabel"
          :show-slider="activeName === 'list'"
          value-can-be-empty
          @change="setSizeDivider($event)"/>
      </el-collapse-item>

      <el-collapse-item
        title="Icon"
        name="icon-option">
        <icon-control
          :square-item="true"
          :panel-state="{styledComponent:'icon'}"
          :show-slider="activeName === 'icon-option'"/>
      </el-collapse-item>

      <el-collapse-item
        title="Text"
        name="text-option">


        <sidebar-layout-control>
          <text-control
            slot="control"
            :show-hover="false"
            :panel-state="{styledComponent:'text'}"
            :show-slider="activeName === 'text-option'"/>
        </sidebar-layout-control>

        <h-color-picker

          :value="getStyle('typography.color', '', styledComponentOn('links','hover'))"
          :layout-config="{last:{labelSpacing:'none'}}"
          label="Link Hover Color"
          @change="setStyleFromChild('typography.color', $event,styledComponentOn('links','hover'))"/>

      </el-collapse-item>


    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import Padding from '../../../components/sidebar/panels/style/Padding';
import Border from '../../../components/sidebar/panels/style/Border';
import Margin from '../../../components/sidebar/panels/style/Margin';
import Separator from '@/components/sidebar/panels/style/Separator';
import IconControl from '@/components/sidebar/panels/style/icon-list/IconControl';
import TextControl from '@/components/sidebar/panels/style/icon-list/TextControl';
import iconList from '@/page-components/icon-list/style/icon-list';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import borderConfig from '@/common/node-structure/styles/border';
import HColorPicker from '@/components/controls/ColorPicker';
import iconListConfig from '../props/icon-list';
import _ from '@/common/utils/lodash';


export default {
  name: 'IconListStyleUi',
  components: {
    BackgroundControl,
    Padding,
    Border,
    Margin,
    Separator,
    IconControl,
    TextControl,
    SliderWithUnit,
    SidebarLayoutControl,
    SelectControlOld,
    HColorPicker,
  },
  extends: BasicStyleBasePanel,

  data() {
    return {
      iconList,
      activeName_: 'list',
      defaultValue: iconList.defaultValue,
      borderConfig,
      iconListConfig,
    };
  },
  computed: {
    isVertical() {
      return this.getPropInMedia('listLayout') !== 'horizontal';
    },

    labelSpacingDivider() {
      if (this.getProp('listDivider')) {
        return { label: 'large', separator: true };
      }
      return { label: 'none', separator: false };
    },
    nameSizeLabel() {
      if (this.isVertical) {
        return 'Width';
      } else {
        return 'Height';
      }
    },
    styledComponent() {
      return _.get(this.panelState, 'styledComponent', '');
    },
    hoverOptions() {
      return _.merge({}, this.panelState, { state: 'hover' });
    },
    offsetSizeSettings() {
      return _.get(
        this.iconList,
        `offsetSizeOptions.${this.getStyle(
          'padding.bottom.unit',
          iconList.defaultValue.text.padding.bottom.unit,
        )}`,
      );
    },
  },
  methods: {
    styledComponentOn(styledComponent, state) {
      return _.merge(
        {
          styledComponent,
        },
        this.panelState,
        {
          state,
        },
      );
    },
    getSizeDivider() {
      if (this.isVertical) {
        return this.getStyle('width', {}, { styledComponent: 'divider' });
      } else {
        return this.getStyle('height', {}, { styledComponent: 'divider' });
      }
    },
    setSizeDivider($event) {
      if (this.isVertical) {
        this.setStyleFromChild('width', $event, { styledComponent: 'divider' });
      } else {
        this.setStyleFromChild('height', $event, {
          styledComponent: 'divider',
        });
      }
    },
    isActive(name) {
      return this.activeName[name];
    },
    getSpace() {
      if (this.isVertical) {
        return this.getStyle(
          'padding.bottom',
          {},
          { styledComponent: 'containerDivider' },
        );
      } else {
        return this.getStyle(
          'padding.right',
          {},
          { styledComponent: 'containerDivider' },
        );
      }
    },
    setSpace($event) {
      let padding = {
        top: { value: 0, path: 'value' },
        bottom: { value: 0, path: 'value' },
        left: { value: 0, path: 'value' },
        right: { value: 0, path: 'value' },
      };

      if (this.isVertical) {
        padding = _.merge(padding, {
          top: $event,
          bottom: $event,
        });
      } else {
        padding = _.merge(padding, {
          left: $event,
          right: $event,
        });
      }

      this.setStyle('padding', padding, {
        styledComponent: 'containerDivider',
      });
    },
    getBorder() {
      if (this.isVertical) {
        return this.getStyle(
          'border.bottom.width',
          {},
          { styledComponent: 'divider' },
        );
      } else {
        return this.getStyle(
          'border.left.width',
          {},
          { styledComponent: 'divider' },
        );
      }
    },
    setBorder($event) {
      if (this.isVertical) {
        this.setStyleFromChild('border.bottom.width', $event, {
          styledComponent: 'divider',
        });
      } else {
        this.setStyleFromChild('border.left.width', $event, {
          styledComponent: 'divider',
        });
      }
    },
  },
};
</script>
