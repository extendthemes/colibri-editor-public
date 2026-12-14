import { prepareContentImport } from '@/common/node-structure/import';
import { structure } from '@/common/node-structure/structure';
import { ELEMENTS } from '@/page-components/components-list';
import SECTION_HELPER from '@/page-components/section/data/section-helper';
import { REPLACE_THEME_COLORS } from '@/store/constants';
import colibriConditionals from '@/common/utils/colibri-conditionals';
import { replaceTagsWithUrls } from '@/common/utils/nodes';

const ManageSectionsMixin = {
  computed: {
    rootIdsByArea() {
      return this.$store.getters['page/rootIdsByArea'];
    },
    insertParentId() {
      if (this.initData.parentId) {
        return this.initData.parentId;
      }
      let type = this.initData.type;
      let node = _.get(this.rootIdsByArea, type);
      if (!node && type == 'content') {
        node = _.get(this.rootIdsByArea, 'main');
      }
      return node;
    },
  },
  methods: {
    removeNodes(section) {
      let ids = this.$store.getters['page/allNodesById'];
      let indexModel = '';
      _.each(ids, (model, key) => {
        let modelName = _.get(model, 'name');
        let modelId = _.get(model, 'id');
        let sectionName = _.get(section, 'component');
        let category = _.get(section, 'category');
        if (
          modelName === sectionName &&
          (category === 'hero' || category === 'navigation')
        ) {
          let parentModel = ids[model.parentId];
          parentModel.children.forEach((el, index) => {
            if (el.id === modelId) {
              indexModel = index;
            }
          });
          this.$store.dispatch('page/DELETE_NODE', {
            id: model.id,
          });
        }
      });
      return indexModel;
    },

    addSection(section) {
      if (this.proItemOnFree(section)) {
        let message = 'pro.popup.component';
        const node = _.get(this.$refs, `[${section.id}][0]`);
        this.proItemOpenPopup(node, true, { message: this.$t(message), usource : `sections/add/${section.id}` });
        return;
      }
      let value = JSON.parse(section.value);
      let localImport = section.category === 'Reusable Sections';
      if (localImport) {
        replaceTagsWithUrls(value);
      }
      let { node, rules } = prepareContentImport(value, {
        localImport,
      });

      if (node.name == ELEMENTS.HEADER) {
        let colors = _.toArray(_.get(section, 'context.theme.colors'));
        this.$store.dispatch(`site/${REPLACE_THEME_COLORS}`, colors);
      }

      if (node.name == ELEMENTS.HEADER || node.name == ELEMENTS.FOOTER) {
        this.$store.dispatch('page/UPDATE_PARTIAL', {
          data: {
            json: node,
            context: { rules },
          },
          type: node.type,
        });

        _.delay(() => {
          let mainId = this.rootIdsByArea[node.type];
          this.$iframe.scrollTo(mainId);
        }, 100);

        return;
      }

      node = Object.assign({}, node, {
        parentId: this.insertParentId,
        type: _.get(this.initData, 'type'),
      });

      let addNodes = {
        element: node,
        ...node,
        context: { rules },
      };

      let modelIndex = this.removeNodes(section);
      if (modelIndex !== '') {
        addNodes = {
          index: modelIndex,
          element: node,
          ...node,
          context: { rules },
        };
      }

      let propsPath = node.localProps ? 'localProps' : structure.propsPath;
      let props = SECTION_HELPER.getNewSectionLocalProps(section);
      let parentNode = this.$store.getters['page/allNodesById'][
        this.insertParentId
      ];
      _.set(node, propsPath, props);

      this.$store.dispatch('page/ADD_NODE', addNodes).then(addedNodes => {
        let addedNode = _.last(addedNodes);
        if (this.initData.afterAdded) {
          this.initData.afterAdded(addedNode, addedNodes, parentNode, section);
        }
        this.alternateSectionBg(addedNode);
        this.$nextTick(() => {
          this.$styleManager.updateRulesNow();
          this.$iframe.scrollTo(addedNode.id);
        });
        this.$emit('select', node);
      });
    },
  },
};

export { ManageSectionsMixin };
