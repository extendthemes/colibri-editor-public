<template>
  <div>
    <column-spacing
      :show-inherit-inner-gap="true"
      :hide-outer="true"
      :value="columnSpacingData"
      @change="onColumnSpacingChange"/>
    <slider-with-unit
      :value="vSpace"
      :value-can-be-empty="true"
      :use-reset-button="true"
      :layout-config="{last: {controlSpacing: 'none'}}"
      label="Content elements vertical spacing"
      @change="setPropInMediaFromChild('layout.vSpace', $event)"
      @reset="setPropInMediaFromChild('layout.vSpace', '', {unset : true})"/>
  </div>
</template>

<script>
import { ColumnSpacingForColumnMixin } from '@/page-components/column/ui/mixins/columns-spacing';
import ColumnSpacing from '@/page-components/row/components/ColumnSpacing';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
export default {
  name: 'PostSpacing',
  components: { SliderWithUnit, ColumnSpacing },
  extends: ContentBasePanel,
  mixins: [ColumnSpacingForColumnMixin],
  computed: {
    vSpace() {
      let value = this.getPropInMedia('layout.vSpace');
      return _.merge({}, this.getSiteGlobal('vSpace'), value);
    },
  },
};
</script>
