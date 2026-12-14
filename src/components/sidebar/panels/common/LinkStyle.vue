<template>
  <div>

    <unlink-note
      v-if="refCount > 1">
      <el-tooltip
        :content="tooltipContent"
        popper-class="link-style-tooltip"
        effect="dark"
        placement="bottom">
        <svgicon
          name="font-awesome/question-circle-solid"
          class="link-style-icon"
          width="12"
          height="12"/>
      </el-tooltip>
      <span class="link-style-text">Style used by {{ refCount }} elements</span>
      <a
        class="unlink-button"
        @click="unlink">Unlink</a>
    </unlink-note>
  </div>


</template>

<script>
import _ from '@/common/utils/lodash';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Note from '@/page-components/spacer/control/Note';
import UnlinkNote from '@/components/controls/UnlinkNote';

export default {
  name: 'LinkStyle',
  components: { SidebarLayoutControl, Note, UnlinkNote },
  props: {
    node: Object,
    refCount: {
      type: Number,
      default() {
        return 0;
      },
    },
    componentStyleRefs: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  computed: {
    tooltipContent() {
      return `This style is being used by ${
        this.refCount
      }  other elements. Changes will apply to all of them. To modify this element only click the unlink button`;
    },
    type() {
      return _.get(this.node, 'name');
    },

    rulesByType() {
      return this.$store.getters['sheet/byType'];
    },

    rules() {
      return _.get(this.rulesByType, this.type, []);
    },

    linkStyleOptions() {
      let options = [];

      _.each(this.rules, (value, index) => {
        if (value.nodeId != this.node.id) {
          options.push({ label: `${this.type} ${value.nodeId}`, value });
        }
      });

      return options;
    },
  },

  methods: {
    unlink() {
      this.componentStyleRefs.forEach(({ path, styleRef }) => {
        let modelInPath = path ? _.get(this.node, path) : this.node;
        this.$store.dispatch('page/UNLINK_STYLE', {
          id: _.get(modelInPath, 'id'),
        });
      });
    },
    linkStyle(style) {
      this.$store.dispatch('page/CHANGE_STYLE', {
        id: this.node.id,
        styleRef: style.id,
      });
    },
  },
};
</script>

<style scoped>
.link-style-text {
  flex-grow: 1;
  font-size: 12px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  color: #4a4a4a;
}
.unlink-button {
  cursor: pointer;
  font-size: 10px;
  font-weight: 500;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-decoration: underline;
  color: #1989fa;
}
.link-style-icon {
  margin-right: 5px;
}
</style>
