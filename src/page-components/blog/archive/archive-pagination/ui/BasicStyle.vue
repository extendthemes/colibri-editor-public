<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Pagination"
      name="pagination">
      <typography
        :value="getStyle('typography', {},{styledComponent: 'paginationNumbers'})"
        :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'paginationActiveNumber'});
                 setStyleFromChild('typography', $event,{styledComponent: 'paginationNumbers'})"/>

      <sidebar-layout-control>
        <select-control
          slot="control"
          :value="getLocalProp('stateType','')"
          :items="archivePagination.stateOptions"
          @change="setLocalProp('stateType', $event)"/>
      </sidebar-layout-control>

      <h-color-picker
        :value="getStyleNumbers('background.color')"
        label="Button background"
        @change="setStyleNumbers($event,'background.color')"/>
      <h-color-picker
        :value="getStyleNumbers('typography.color')"
        :layout-config="{useSeparator:true}"
        label="Text color"
        @change="setStyleNumbers($event,'typography.color')"/>

      <slider-with-unit
        :value="getStyle('margin.right',{},{styledComponent: 'paginationNumbers'})"
        :min="archivePagination.spaceOptions.min"
        :max="archivePagination.spaceOptions.max"
        :step="archivePagination.spaceOptions.step"
        :unit-options="archivePagination.dimensionsUnits"
        :layout-config="{last:{controlSpacing:'none'}}"
        :label="'Space between buttons'"
        value-can-be-empty
        @change="setStyleFromChild('margin.right', $event,{styledComponent: 'paginationNumbers'});
                 setStyleFromChild('margin.right', $event,{styledComponent: 'paginationActiveNumber'})"/>


    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import archivePagination from '../index';

export default {
  name: 'ArchivePaginationBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    SliderWithUnit,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { archivePagination, activeName_: 'pagination' };
  },
  methods: {
    getStyleNumbers(path) {
      let state = this.getLocalProp('stateType');
      if (state !== 'active') {
        return this.getStyle(path, '', {
          styledComponent: 'paginationNumbers',
          state,
        });
      } else {
        return this.getStyle(path, '', {
          styledComponent: 'paginationActiveNumber',
        });
      }
    },
    setStyleNumbers($event, path) {
      if (this.getLocalProp('stateType') === '') {
        this.setStyleFromChild(path, $event, {
          styledComponent: 'paginationNumbers',
        });
      }
      if (this.getLocalProp('stateType') === 'hover') {
        this.setStyleFromChild(path, $event, {
          styledComponent: 'paginationActiveNumber',
          state: 'hover',
        });
        this.setStyleFromChild(path, $event, {
          styledComponent: 'paginationNumbers',
          state: 'hover',
        });
      }
      if (this.getLocalProp('stateType') === 'active') {
        this.setStyleFromChild(path, $event, {
          styledComponent: 'paginationActiveNumber',
        });
      }
    },
  },
};
</script>
