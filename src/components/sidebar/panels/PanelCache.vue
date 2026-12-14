<script>
import _ from '@/common/utils/lodash';
import Vue from 'vue';
import { getComponentPanel } from '@/components/sidebar/panels/config';

export default {
  name: 'PanelCache',
  props: {
    type: {
      type: String,
      default: '',
    },
    selection: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      panels: new Map(),
      panelsCom: {},
      selectedPanel: {},
      panelNextId: 0,
    };
  },

  watch: {
    selection(newValue, oldValue) {
      if (_.get(newValue, 'id') !== _.get(oldValue, 'id')) {
        this.loadPanel({ ...newValue });
      }
    },
  },

  methods: {
    getNodeById(nodeId) {
      return _.get(this.$store.getters['page/allNodesById'], nodeId);
    },
    loadPanel(model) {

      let name = _.get(model, 'name');
      if (name) {
        let panel = getComponentPanel(name, this.type);

        if (!this.panels.has(panel)) {
          let data = {
            render: false,
            id: this.panelNextId++,
          };

          Vue.set(this.panelsCom, data.id, {
            selection: {},
            selectionParent: {},
          });

          this.panels.set(panel, data);
        }

        this.selectedPanel = panel;
      }
    },
  },

  render(h) {
    let children = [];
    let selected = this.selectedPanel;
    _.each([...this.panels.keys()], panelDef => {
      let panelDetails = this.panels.get(panelDef);
      let panelData = this.panelsCom[panelDetails.id];

      if (
        !panelDetails.render ||
        (panelDetails.render.asyncFactory &&
          !panelDetails.render.componentInstance)
      ) {
        panelDetails.render = h(panelDef, {
          props: {
            panelsData: panelData,
          },
        });
      }

      let isSelected = panelDef === selected;

      if (isSelected && this.selection && this.selection.id) {
        Vue.set(panelData, 'selection', this.selection);
        Vue.set(
          panelData,
          'selectionParent',
          this.getNodeById(this.selection.parentId),
        );
      }

      children.push(
        h(
          'div',
          {
            style: {
              display: isSelected ? '' : 'none',
            },
          },
          [panelDetails.render],
        ),
      );
    });
    return h('div', children);
  },
};
</script>

<style scoped>
</style>
