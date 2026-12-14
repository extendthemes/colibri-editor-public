import { sectionConfig } from '@/page-components/section/data/config';

const RowClassesMixin = {
  computed: {
    shouldRenderCenteredContainer() {
      return !this.isPreview || this.maxWidthIsInsideRow;
    },

    maxWidthIsInsideRow() {
      return (
        (this.isNavigationRow && this.useFullBackground) || this.isTopBarRow
      );
    },
    centeredWidthContainerClasses() {
      let classes = [];
      if (this.maxWidthIsInsideRow) {
        classes = classes.concat(this.getRowContainerWidthClasses());
        classes = classes.concat(
          this.getRowContainerHorizontalColumnGap(),
          this.getRowContainerVerticalColumnGap(),
        );
      }
      return classes;
    },

    rowClasses() {
      let classes = ['h-row'];

      classes = classes.concat(
        this.getHorizontalAlignClasses(),
        this.getVerticalAlignClasses(),

        this.getHorizontalColumnGap(),
        this.getVerticalColumnGap(),
      );

      return classes;
    },

    useFullBackground() {
      return this.getProp('fullBackground');
    },
    rowContainerClasses() {
      let classes = ['h-row-container'];
      if (this.isNavigationRow && !this.useFullBackground) {
        classes = classes.concat(this.getRowContainerWidthClasses());
      }

      if (!this.maxWidthIsInsideRow) {
        classes = classes.concat(
          this.getRowContainerHorizontalColumnGap(),
          this.getRowContainerVerticalColumnGap(),
        );
      }

      classes = classes.concat(this.featuredImgBgClasses);

      return classes;
    },
    isGridLayout() {
      return this.getProp('layout.equalWidth');
    },
  },

  methods: {
    getRowContainerWidthClasses() {
      let classes = [];

      const parentWidth = this.parentWidth;
      if (parentWidth === sectionConfig.WidthTypesEnum.BOXED) {
        classes.push('h-section-boxed-container');
      }

      return classes;
    },
  },
};

export { RowClassesMixin };
