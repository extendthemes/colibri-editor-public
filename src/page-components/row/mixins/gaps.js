import rowConfig from '@/page-components/row/index';

const RowGapsMixin = {
  methods: {
    getHorizontalColumnGap() {
      let horizontalGapByMedia = this.getPropByMedia(`layout.horizontalGap`);

      let horizontalColumnGapClasses = rowConfig.computeHorizontalColumnsGapClasses(
        horizontalGapByMedia,
      );
      return horizontalColumnGapClasses;
    },

    getVerticalColumnGap() {
      let verticalGapByMedia = this.getPropByMedia(`layout.verticalGap`);

      let verticalColumnGapClasses = rowConfig.computeVerticalColumnsGapClasses(
        verticalGapByMedia,
      );
      return verticalColumnGapClasses;
    },

    getRowContainerHorizontalColumnGap() {
      let horizontalGapByMedia = this.getPropByMedia(`layout.horizontalGap`);

      let classes = rowConfig.computeHorizontalColumnsContainerGapClasses(
        horizontalGapByMedia,
      );

      return classes;
    },

    getRowContainerVerticalColumnGap() {
      let verticalGapByMedia = this.getPropByMedia(`layout.verticalGap`);
      return rowConfig.computeVerticalColumnsContainerGapClasses(
        verticalGapByMedia,
      );
    },
  },
};

export { RowGapsMixin };
