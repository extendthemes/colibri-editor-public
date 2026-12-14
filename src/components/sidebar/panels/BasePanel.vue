<script>
import _ from '@/common/utils/lodash';
import DataModifiers from '@/common/mixins/data-modifiers';
import NodeMixin from '@/common/mixins/node-modifiers';
import { walkNodeUp } from '@/store/utils';
import { getNodeSettings } from '@/common/node-structure/settings';
import ProMixin from '@/common/mixins/pro-mixin';

export default {
  name: 'BasePanel',
  mixins: [DataModifiers, NodeMixin, ProMixin],
  props: {
    panelState: Object,
    panelsData: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  inject: { rootPanelsData: { default: null } },
  provide() {
    return { rootPanelsData: this.panelsData };
  },
  computed: {
    presetNode() {

      let presetNodePath = this.getSetting('presetNodePath', {
        defaultValue: null,
      });
      if (!presetNodePath) {
        return this.selection;
      }
      let pathArray = [];
      if (Array.isArray(presetNodePath)) {
        pathArray = presetNodePath;
      }
      if (typeof presetNodePath === 'string') {
        pathArray = presetNodePath.split('.');
      }
      let selection = _.cloneDeep(this.selection);
      pathArray.forEach(path => {
        if (path === 'parent') {
          selection = this.getNodeById(selection.parentId);
        } else {
          selection = _.get(selection, path);
        }
      });
      return selection;
    },
    defaultPathNode() {
      return this.modelId;
    },

    selection() {
      return this.model;
    },

    model() {
      let selection = _.get(this.panelsData, 'selection', false);
      if (selection) {
        return selection;
      } else {
        if (this.rootPanelsData) {
          selection = _.get(this.rootPanelsData, 'selection', false);
        }
      }
      return selection;
    },

    parentModel() {
      let selection = _.get(this.panelsData, 'selectionParent', false);
      if (selection) {
        return selection;
      } else {
        if (this.rootPanelsData) {
          selection = _.get(this.rootPanelsData, 'selectionParent', false);
        }
      }
      return selection;
    },

    modelId() {
      return _.get(this.model, 'id');
    },

    selectionId() {
      return _.get(this.selection, 'id');
    },

    selectionStyles() {
      let styledComponents = [];
      _.each(this.settings['styledComponents'], item => {
        if (!item.internal) {
          let label = _.get(
            item,
            'label',
            _.kebabCase(item.name).replace(
              /-/g,
              ' ',
            ) ,
          );
          styledComponents.push(_.merge(item, { label: _.toLower(label) }));
        }
      });
      return styledComponents;
    },

    isInsideSticky() {
      return _.find(this.prefixParents, 'sticky') != undefined ? true : false;
    },

    prefixParents() {
      let allPrefixes = [];
      walkNodeUp(this.selection, node => {
        let prefixes = _.get(getNodeSettings(node), 'prefixes', false);
        if (prefixes) {
          allPrefixes = allPrefixes.concat(prefixes);
        }
      });
      return _.uniq(allPrefixes);
    },

    ancestor() {
      let selectedAncestors = this.$store.getters['ui/selectedAncestors'];
      if (this.selection && this.selection.id) {
        let ancestor = _.get(selectedAncestors, this.selection.id, false);
        if (!ancestor) {
          walkNodeUp(this.selection, node => {
            let nodeAncestor = _.get(selectedAncestors, node.id, false);
            if (nodeAncestor) {
              ancestor = nodeAncestor;
              return true;
            }
          });
        }
        return ancestor;
      }
    },
  },

  methods: {
    getNodeById(nodeId) {
      return _.get(this.$store.getters['page/allNodesById'], nodeId);
    },

    getSetting(path, { defaultValue } = {}) {
      return _.get(this.settings, path, defaultValue);
    },
  },

  render(createElement) {
    return createElement('div', this.data, this.$slots.default);
  },
};
</script>

<style scoped>
</style>
