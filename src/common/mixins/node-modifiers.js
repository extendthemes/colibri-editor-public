import _ from '@/common/utils/lodash';
import { getNodeMeta, structure } from '@/common/node-structure/structure';
import { prepareContentImport } from '@/common/node-structure/import';
import { setSelectedNode } from '@/page-components/utils';
import { clipboard } from '@/common/utils/clipboard';

let NodeMixin = {
  methods: {
    select(id = -1) {
      setSelectedNode(this.$store, { id: id == -1 ? this.modelId : id });
    },

    selectParent() {
      this.select(this.model.parentId);
    },

    delete(nodeId, options = {}) {
      if (_.isUndefined(nodeId)) {
        nodeId = this.modelId;
      }
      this.$store.dispatch('page/DELETE_NODE', { id: nodeId }, options);
    },

    removeInternalData(model) {
      _.set(model, 'props.internal', undefined);
      let nodeMeta = getNodeMeta(model);
      let path = 'meta.merge.props.local';
      _.set(nodeMeta, `${path}.internal`, undefined);
      _.set(nodeMeta, `${path}.media.mobile.internal`, undefined);
      _.set(nodeMeta, `${path}.media.tablet.internal`, undefined);
      return model;
    },

    pasteFromClipboard(where = 'inside') {
      let operation = JSON.parse(clipboard.get('copy-move') || '{}');
      let element = operation.content.original;
      let parentId = this.model.id;
      let append = {};
      if (where !== 'inside') {
        parentId = this.model.parentId;
        append[where] = this.model.id;
      }

      console.error('append', append, parentId, element);
      this.$store.dispatch('page/ADD_NODE', {
        element,
        parentId,
        ...append,
      });
    },

    sendToClipboard(type = 'copy') {
      clipboard.set(
        'copy-move',
        JSON.stringify({
          type,
          content: {
            original: this.model,
            exported: structure.exportNode(this.model),
          },
        }),
      );

      if (type == 'move') {
        this.delete(this.model.id);
      }
    },

    duplicate(
      unlink = false,
      customModel = false,
      data = {},
      customInsertPosition = false,
    ) {
      let modelInUse = customModel ? customModel : this.model;
      let model = _.cloneDeep(modelInUse);
      this.removeInternalData(model);

      let context = {};
      if (unlink) {
        let value = structure.exportNode(model);
        let { node, rules } = prepareContentImport(value, {
          parentId: model.parentId,
        });
        context = {
          rules,
        };
        model = node;
      }

      model = _.merge(model, data);

      let positionData = {
        after: modelInUse.id,
      };

      if (
        customInsertPosition ||
        (customInsertPosition === 0 || customInsertPosition === '0')
      ) {
        positionData = {
          index: customInsertPosition,
        };
      }

      this.$store.dispatch('page/ADD_NODE', {
        element: model,
        parentId: modelInUse.parentId,
        ...positionData,
        context,
      });
    },

    addChild(element, options = {}) {
      if (_.isString(element)) {
        element = {
          name: element,
        };
      }

      this.$store.dispatch(
        'page/ADD_NODE',
        {
          element,
          parentId: this.modelId,
        },
        options,
      );
    },

    empty() {
      let childrenIds = _.map(this.model.children, 'id');

      childrenIds.forEach(id => {
        this.delete(id);
      });
    },
  },
};

export default NodeMixin;
