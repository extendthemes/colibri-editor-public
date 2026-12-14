import { getPercentageColumn } from '@/page-components/column/utils';
import _ from '@/common/utils/lodash';

export default {
  data() {
    return {
      whileResizing: false,
      resizeTooltip: '',
    };
  },
  computed: {
    showResizeHandler() {
      if (!this.isPreview && !this.equalWidth) {
        return true;
      }
      return false;
    },
  },
  methods: {
    resizableDirectiveOptions() {
      if (this.isPreview) {
        return null;
      }
      return {
        on: {
          resizestart: event => {
            this.whileResizing = true;
            this.setCanSelect(false);
            this.setCanHover(false);
          },

          resizemove: (event, width, nextWidth) => {
            this.$store._vm.$emit('updateOverlays');
            this.resizeTooltip = _.filter([width, nextWidth], el => {
              return el;
            }).join(' | ');
          },

          resizeend: (event, width, nextWidth, nexSibling, callback) => {
            this.whileResizing = false;


            this.setStyle('columnWidth', getPercentageColumn(width), {
              nodeId: this.modelId,
              local: true,
              styledComponent: 'outer',
            });

            let nextSiblingId = _.get(
              nexSibling || {},
              '__vue__.model.id',
              false,
            );

            if (nextSiblingId !== false && nextWidth !== false) {
              this.setStyle('columnWidth', getPercentageColumn(nextWidth), {
                nodeId: nextSiblingId,
                local: true,
                styledComponent: 'outer',
              });
            }
            this.$forceUpdate();
            this.$nextRulesChange(() => {
              this.$styleManager.updateRulesNow();
              callback();
              this.setCanSelect(true);
              this.setCanHover(true);
            });
          },
        },
        options: {
          allowFrom: '.resize-handle',
          enabled: !this.equalWidth,
        },
        isInSidebar: false,
        nodeId: this.model.id,
      };
    },
  },
};
