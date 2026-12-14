import _ from '@/common/utils/lodash';
import columnWidthConfig from '@/page-components/column/styles/column-width';
import {
  getAutoColumn,
  getPercentageColumn,
} from '@/page-components/column/utils';
import { toFixedNoRounding } from '@/common/utils/math';
import { mediasById } from '@/common/node-structure/medias';
const LayoutUtilsMixin = {
  methods: {
    convertEqualWidth(equalWidth, model) {
      let options = { nodeId: model.id };

      if (!equalWidth) {
        let { children } = model;
        _.each(mediasById, (value, media) => {
          let itemsPerRow = this.getPropInMedia('layout.itemsPerRow', null, {
            ...options,
            media,
          });

          let width = toFixedNoRounding(parseFloat(100 / itemsPerRow), 2);
          let index = 0;
          _.each(children, child => {
            index++;

            let childWidth = getPercentageColumn(width);


            this.setLocalStyle('columnWidth', childWidth, {
              nodeId: child.id,
              styledComponent: 'outer',
              media,
            });
          });
        });
      } else {
        let { children } = model;
        _.each(children, child => {
          _.each(mediasById, (value, media) => {
            this.setLocalStyle('columnWidth', null, {
              nodeId: child.id,
              styledComponent: 'outer',
              unset: true,
              media,
            });
          });
        });
      }
      this.$forceUpdate();
      this.$nextRulesChange(() => {
        this.$styleManager.updateRulesNow();
        setTimeout(() => {
          this.setProp('layout.equalWidth', equalWidth, options);
        }, 0);
      });
    },
  },
};

export { LayoutUtilsMixin };
