<template>
  <span
    class="section-layout h-row no-gutters"
    @click="handleLayoutPicked">
    <span
      v-for="columnConfig in columnLayout"
      :class="getColumnClasses(columnConfig)"
      :style="getColumnStyle(columnConfig)"/>
  </span>
</template>

<script>
import { defaultNodeStructure } from '@/common/node-structure';
import {
  columnWidthConfig,
  computeColumnWidthClass,
} from '@/page-components/column/styles/column-width';
import { ELEMENTS } from '@/page-components/components-list';
import SectionHelper from '@/page-components/section/data/section-helper';

export default {
  name: 'SectionLayout',
  props: {
    columnLayout: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  methods: {
    getColumnClasses(columnConfig) {
      let classes = ['section-layout-column'];
      let widthClass = computeColumnWidthClass(columnConfig, '');
      if (widthClass) {
        classes.push(widthClass);
      }
      return classes;
    },
    getColumnStyle(columnConfig) {
      let style = columnWidthConfig.parser(columnConfig);
      return style;
    },
    getRowChildren() {
      return this.columnLayout.map(column => {
        return this.parseColumnLayout(column);
      });
    },
    handleLayoutPicked() {
      let localProps = SectionHelper.getNewSectionLocalProps();
      let data = {
        name: ELEMENTS.SECTION,
        ...defaultNodeStructure({ localProps }),
        children: [
          {
            name: ELEMENTS.ROW,
            ...this.getRowData(),
            children: this.getRowChildren(),
          },
        ],
      };
      let component = {
        element: data,
      };
      this.$emit('change', component);
    },
    getRowData() {
      let props = {
        layout: {
          equalWidth: false,
        },
      };
      return defaultNodeStructure({ props });
    },
    parseColumnLayout(columnLayout) {
      let localStyle = {
        descendants: {
          outer: {
            columnWidth: columnLayout,
          },
        },
      };
      return {
        name: 'hop-column',
        ...defaultNodeStructure({
          localStyle,
        }),
      };
    },
  },
};
</script>
<style scoped>
.section-layout {
  height: 70px;
  padding: 10px;
}

.section-layout-column {
  background-color: #d5dadf;
  cursor: pointer;
}

.section-layout:hover .section-layout-column {
  background-color: #6d7882;
}

.section-layout-column:not(:last-child) {
  border-right: 2px solid white;
}

.h-100 {
  height: 100%;
}
</style>
