<template>
  <hop-root-element :nodes="renderedNodes"/>
</template>

<script>
import _ from '@/common/utils/lodash';
export default {
  name: 'PartialRenderer',

  props: {
    type: {
      type: String,
      default: 'content',
    },
    nodes: {
      type: Object,
      default() {
        return null;
      },
    },
  },
  data() {
    return {
      changed: 0,
      renderedNodes: {},
    };
  },

  computed: {
    modifiedById() {
      return this.$store.getters['page/modifiedById'];
    },
    nodesUpdatedTrigger() {
      return this.$store.getters['page/nodesUpdatedTrigger'];
    },
  },

  watch: {
    nodesUpdatedTrigger: {
      handler(val, oldVal) {
          this.updateNodes({});
      },
      immediate: true,
    },
    modifiedById: {
      handler(val, oldVal) {
          this.updateNodes(val, oldVal);
      },
      immediate: true,
    },
  },
  methods: {
    updateNodes(val, oldVal) {
        let nodes = this.getNodes();
        let canCheck = !_.isEmpty(val);
        let modifiedDiff = this.getModifiedDiff(val, oldVal);
        if (canCheck && _.isEmpty(modifiedDiff)) {
          return;
        }

        let children = _.get(nodes, 'children', []);
        let newChildren = [];
        let oldById = _.keyBy(_.get(this.renderedNodes, 'children', []), 'id');
        _.each(children, child => {
          let newChild;
        if (!canCheck || modifiedDiff[child.id] || !_.has(oldById, child.id)) {
            newChild = _.cloneDeep(child);
          } else {
            newChild = oldById[child.id];
          }
          Object.freeze(newChild);
          newChildren.push(newChild);
        });

        let obj = _.cloneDeep(_.omit(nodes, ['children']));

        this.renderedNodes = Object.freeze({ ...obj, children: newChildren });
        this.changed++;
      },

    getNodes() {
      let nodes = this.nodes
        ? this.nodes
        : _.get(this.$store.getters['page/nodesByArea'], this.type);
      return nodes;
    },
    getModifiedDiff(val, oldVal) {
      let modifiedDiff = {};
      _.each(val, (modified, name) => {
        if (!oldVal || modified !== oldVal[name]) {
          modifiedDiff[name] = true;
        }
      });
      return modifiedDiff || {};
    },
  },
};
</script>
