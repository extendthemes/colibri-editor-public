import GapCustomStyleHelper from '@/page-components/row/components/column-spacing/gap-custom-style-helper';

const ColumnSpacingForColumnMixin = {
  computed: {
    gapStoreHelperOptions() {
      let outerStyledComponent = 'outer';
      let innerStyledComponent = '';
      return {
        columnsIds: [this.model.id],
        outerStyledComponent,
        innerStyledComponent,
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
    rowOptions() {
      if (this.model) {
        return {
          nodeId: this.model.parentId,
        };
      }
    },
    columnSpacingPropData() {
      let { horizontalGap, verticalGap } = this.getPropInMedia(
        'layout',
        {},
        this.rowOptions,
      );
      let { horizontalInnerGap, verticalInnerGap } = this.getPropInMedia(
        'layout',
        {},
      );
      return {
        horizontalGap,
        verticalGap,
        horizontalInnerGap,
        verticalInnerGap,
      };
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
        let rowKeys = ['horizontalGap', 'verticalGap'];
        let columnKeys = ['horizontalInnerGap', 'verticalInnerGap'];
        let propKeys = Object.keys(propValues);
        const rowChanges = propKeys.find(propKey => {
          return rowKeys.includes(propKey);
        });
        const columnChanges = propKeys.find(propKey => {
          return columnKeys.includes(propKey);
        });

        if (rowChanges) {
          this.setPropInMedia('layout', propValues, this.rowOptions);
        }
        if (columnChanges) {
          this.setPropInMedia('layout', propValues);
        }
      }
    },
  },
};

export { ColumnSpacingForColumnMixin };
