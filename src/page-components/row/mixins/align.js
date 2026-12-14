import HorizontalAlignProp from '@/common/node-structure/props/horizontal-align';
import VerticalAlignConfig from '@/common/node-structure/props/vertical-align';

const RowAlignMixin = {
  methods: {
    getHorizontalAlignClasses() {
      let alignByMedia = this.getPropByMedia(`layout.horizontalAlign`);

      let alignClasses = HorizontalAlignProp.computeHorizontalAlignClasses(
        alignByMedia,
      );

      return alignClasses;
    },

    getVerticalAlignClasses() {
      let stretchByMedia = this.getPropByMedia(`layout.equalHeight`);

      let alignByMedia = this.getPropByMedia(`layout.verticalAlign`);

      _.each(stretchByMedia, (stretch, media) => {
        if (stretch) {
          alignByMedia[media] = 'stretch';
        }
      });

      let alignClasses = VerticalAlignConfig.computeVerticalAlignClasses(
        alignByMedia,
      );

      return alignClasses;
    },
  },
};

export { RowAlignMixin };
