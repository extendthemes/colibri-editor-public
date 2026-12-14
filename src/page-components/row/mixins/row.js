import { isNotEmptyButCanBeZero } from '@/common/utils';
import _ from '@/common/utils/lodash';

const RowMixin = {
  computed: {
    innerGapDynamicStyle() {
      let horizontalGapByMedia = this.getPropByMedia(
        'layout.custom.horizontalInnerGap',
        {},
      );
      let verticalGapByMedia = this.getPropByMedia(
        'layout.custom.verticalInnerGap',
        {},
      );
      return this.getGapByMediaDynamicStyle(
        horizontalGapByMedia,
        verticalGapByMedia,
      );
    },
    outerGapDynamicStyle() {
      let horizontalGapByMedia = this.getPropByMedia(
        'layout.custom.horizontalGap',
        {},
      );
      let verticalGapByMedia = this.getPropByMedia(
        'layout.custom.verticalGap',
        {},
      );
      return this.getGapByMediaDynamicStyle(
        horizontalGapByMedia,
        verticalGapByMedia,
      );
    },
    dynamicStyles() {
      return {
        outerGaps: this.outerGapDynamicStyle,
        innerGaps: this.innerGapDynamicStyle,
      };
    },
  },
  methods: {
    getGapByMediaDynamicStyle(horizontalGapByMedia, verticalGapByMedia) {
      let obj = {};
      _.each(horizontalGapByMedia, (horizontalGapValue, media) => {
        let verticalGapValue = _.get(verticalGapByMedia, media);
        let padding = {};

        if (isNotEmptyButCanBeZero(_.get(horizontalGapValue, 'value'))) {
          _.merge(padding, {
            left: horizontalGapValue,
            right: horizontalGapValue,
          });
        }
        if (isNotEmptyButCanBeZero(_.get(verticalGapValue, 'value'))) {
          _.merge(padding, {
            top: verticalGapValue,
            bottom: verticalGapValue,
          });
        }
        obj[media] = {
          padding,
        };
      });
      return obj;
    },
    complyStyleOnCreated() {
      if (this.isPreview) {
        return;
      }
  
      let columns = _.get(this.model, 'children', []);
      let firstColumn = columns[0];
      this.complyStyleOuterGaps(columns, firstColumn);
    },
    complyStyleOuterGaps(columns, firstColumn) {
      let outerStoreOptions = {
        nodeId: firstColumn.id,
        styledComponent: 'outer',
        media: 'desktop',
      };
      let outerPadding = this.getStyle('padding', {}, outerStoreOptions);
      if (!_.isEmpty(outerPadding)) {
        columns.forEach(column => {
          let columnStoreOption = {
            ...outerStoreOptions,
            nodeId: column.id,
            unset: true,
          };
          this.setStyle('padding', null, columnStoreOption);
        });

        if (outerPadding.left) {
          this.setProp('layout.custom.horizontalGap', outerPadding.left);
        }
        if (outerPadding.top) {
          this.setProp('layout.custom.verticalGap', outerPadding.top);
        }

        this.complyStyleInnerGap(columns, firstColumn);
      }
    },
    complyStyleInnerGap(columns, firstColumn) {
      let innerStoreOptions = {
        nodeId: firstColumn.id,
        styledComponent: '',
        media: 'desktop',
      };
      let innerPadding = this.getStyle('padding', {}, innerStoreOptions);
      if (innerPadding.left) {
        this.setProp('layout.custom.horizontalInnerGap', innerPadding.left);
      }
      if (innerPadding.top) {
        this.setProp('layout.custom.verticalInnerGap', innerPadding.top);
      }
    },
  },
};
export { RowMixin };
