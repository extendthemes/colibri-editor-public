<template>
  <span class="template-section-picker-container">
    <span class="h-row no-gutters">
      <span
        v-for="(layout, index) in LAYOUTS"
        :key="index"
        class="h-col-4 h-col-md-2">
        <section-layout
          :column-layout="layout"
          @change="$emit('change', $event)"/>
      </span>
    </span>
  </span>
</template>

<script>
import SectionLayout from '@/components/controls/template-section-picker/SectionLayout';
import {
  getPercentageColumn,
  getOnlyAutoColumns,
  AUTO_COLUMN,
} from '@/page-components/column/utils';

const LAYOUTS = [
  [getPercentageColumn(100)],
  [getPercentageColumn(50), getPercentageColumn(50)],
  [
    getPercentageColumn(33.33),
    getPercentageColumn(33.33),
    getPercentageColumn(33.33),
  ],
  [
    getPercentageColumn(25),
    getPercentageColumn(25),
    getPercentageColumn(25),
    getPercentageColumn(25),
  ],
  [getPercentageColumn(33.33), getPercentageColumn(66.66)],
  [getPercentageColumn(66.66), getPercentageColumn(33.33)],

  [getPercentageColumn(25), getPercentageColumn(25), getPercentageColumn(50)],
  [getPercentageColumn(50), getPercentageColumn(25), getPercentageColumn(25)],
  [getPercentageColumn(25), getPercentageColumn(50), getPercentageColumn(25)],
  [
    getPercentageColumn(20),
    getPercentageColumn(20),
    getPercentageColumn(20),
    getPercentageColumn(20),
    getPercentageColumn(20),
  ],
  [
    getPercentageColumn(16.66),
    getPercentageColumn(16.66),
    getPercentageColumn(16.66),
    getPercentageColumn(16.66),
    getPercentageColumn(16.66),
    getPercentageColumn(16.66),
  ],
  [
    getPercentageColumn(16.5),
    getPercentageColumn(67),
    getPercentageColumn(16.5),
  ],
];

export default {
  name: 'TemplateSectionPicker',
  components: { SectionLayout },
  data() {
    return {
      LAYOUTS,
    };
  },
};
</script>
<style scoped>
.template-section-picker-container {
  width: 700px;
}
@media only screen and (max-width: 1023px) {
  .template-section-picker-container {
    width: 100%;
  }
}
</style>
