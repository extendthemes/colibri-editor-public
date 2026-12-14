<template>
  <div 
    v-show="resizeTooltipOptions" 
    class="resize-tooltip section-options el-tooltip__popper is-dark">
    <span>
      {{ tooltip }}
    </span>
  </div>
</template>

<script>
import Popper from 'popper.js';
import _ from '@/common/utils/lodash';
import DataModifiers from '@/common/mixins/data-modifiers';
import NodeMixin from '@/common/mixins/node-modifiers';

export default {
  name: 'ResizeTooltip',
  mixins: [DataModifiers, NodeMixin],
  data() {
    return {
      popper: false,
    };
  },

  computed: {
    tooltip() {
      return _.get(this.resizeTooltipOptions, 'tooltip', '');
    },
    modelId() {
      return this.resizeTooltipOptions.sectionId;
    },

    model() {
      return this.section;
    },

    resizeTooltipOptions() {
      let options = this.$store.getters['ui/resizeTooltip'];
      return options;
    },

    section() {
      return _.get(
        this.$store.getters['page/allNodesById'],
        this.resizeTooltipOptions.sectionId,
        null,
      );
    },
  },

  watch: {
    resizeTooltipOptions(value) {
      this.changeTarget();
    },
  },

  mounted() {
    const reference = {
      getBoundingClientRect: () => {
        var rect = this.boundingClientRect();
        return rect;
      },
      clientWidth: 0,
      clientHeight: 0,
    };

    this.popper = new Popper(reference, this.$el, {
      placement: 'top',
    });

    this.popper.disableEventListeners();
  },

  beforeDestroy() {
    try {
      this.popper.destroy();
    } catch (e) {}
  },

  methods: {
    targetElement() {
      let sectionId = _.get(this.resizeTooltipOptions, 'sectionId');
      let el = document.querySelector(`[v-previewId="${sectionId}"]`);
      return el;
    },
    setSidebarState({ menu, options }) {
      this.$nextTick(() => {
        this.$store.dispatch('ui/openSidebarMenuItem', {
          name: menu,
          options,
        });
      });
    },
    cloneRect(rect) {
      let { width, height, top, bottom, left, right, x, y } = rect;
      return { width, height, top, bottom, left, right, x, y };
    },

    boundingClientRect() {
      let el = this.targetElement();
      if (!el) {
        return this.cloneRect({});
      }
      let rect = el.getBoundingClientRect();
      let newR = this.cloneRect(rect);

      newR.left = newR.right;
      newR.width = 1;
      newR.x = newR.y;

      return newR;
    },

    changeTarget() {
      if (this.popper) {
        this.popper.enableEventListeners();
        this.popper.scheduleUpdate();
      }
    },
  },
};
</script>

<style scoped="scoped" lang="scss">
.resize-tooltip {
  bottom: 100;
  right: 100;
}

.section-dropdown,
.section-options {
  z-index: 19999 !important;
}

.section-split-buttons {
  position: relative;
  z-index: 9999999;
  display: inline-flex;
  margin-top: 10px;
}

.options-button {
  width: 40px;
  height: 40px;
  display: inline-flex;
  justify-content: center;
}

.section-button {
  display: inline-flex;
  justify-content: center;

  background-color: #03a9f4;

  padding: 10px;
  color: white;

  vertical-align: center;

  .svg-icon {
    fill: white;
  }

  &:first-child {
    border-top-left-radius: 100%;
    border-bottom-left-radius: 100%;
  }

  &:last-child {
    border-top-right-radius: 100%;
    border-bottom-right-radius: 100%;
  }
}
</style>
