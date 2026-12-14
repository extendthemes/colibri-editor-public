import GapCustomStyleHelper from '@/page-components/row/components/column-spacing/gap-custom-style-helper';
import _ from '@/common/utils/lodash';

const ColumnSpacingForRowMixin = {
  computed: {
    gapStoreHelperOptions() {
      let outerStyledComponent = 'outer';
      let innerStyledComponent = '';
      return {
        columnsIds: this.columnsIds,
        outerStyledComponent,
        innerStyledComponent,
      };
    },
    columnSpacingPropData() {
      let {
        horizontalGap,
        verticalGap,
        horizontalInnerGap,
        verticalInnerGap,
      } = this.getPropInMedia('layout', {});
      return {
        horizontalGap,
        verticalGap,
        horizontalInnerGap,
        verticalInnerGap,
      };
    },
    columnSpacingData() {
      let normalData = this.columnSpacingPropData;
      let storeHelper = new GapCustomStyleHelper(
        this.gapStoreHelperOptions,
        this,
      );
      let data = storeHelper.getControlData(normalData);

      return data;
    },

    columns() {
      return _.get(this.model, 'children', []);
    },
    columnsIds() {
      return this.columns.map(column => column.id);
    },
  },
  methods: {
    onColumnSpacingChange($event) {
      let storeHelper = new GapCustomStyleHelper(
        this.gapStoreHelperOptions,
        this,
      );
      storeHelper.updateStyleDataInStore($event);

      let propValues = storeHelper.getNormalValue();

      if (propValues) {
        this.setPropInMedia('layout', propValues);
      }
    },
  },
};

export { ColumnSpacingForRowMixin };
