import { columnGroupOptions } from '@/common/sortable/index';
import { parseElementForAdd } from '@/store/utils';
import { prepareContentImport } from '@/common/node-structure/import';
import {
  applyColumnWidth,
  getPercentageColumn,
} from '@/page-components/column/utils';
import { defaultNodeStructure } from '@/common/node-structure';
import _ from '@/common/utils/lodash';
import { insertChildAtIndex } from '@/common/utils';
import { ELEMENTS } from '@/page-components/components-list';
import { getNodeSetting } from '@/common/node-structure/structure';
import { getNodeSettings } from '@/common/node-structure/settings';

let columnDefaultData = defaultNodeStructure({
  localStyle: {
    ...applyColumnWidth({}, getPercentageColumn(100)),
  },
});
let rowDefaultdata = defaultNodeStructure({
  props: {
    layout: {
      equalWidth: false,
    },
  },
});

function maybeWrapInRow(child) {
  let isRowBased = getNodeSetting(child.name, 'isRowBased');
  if (isRowBased) {
    return child;
  }

  return {
    name: 'hop-row',
    ...rowDefaultdata,
    children: [
      {
        name: 'hop-column',
        ...columnDefaultData,
        children: [child],
      },
    ],
  };
}

export default {
  data() {
    let data = {
      options: this.disabledUi
        ? {}
        : columnGroupOptions({
            handle: '.h-ui-none',
            sort: false,
            onBeforechoose: evt => {},
            group: {
              name: 'section',
              put: ['column'],
              pull: false,
            },
            onAdd: this.handleDrop,
          }),
    };
    return data;
  },

  methods: {
    handleDrop(evt) {
      evt.item.__colibri__original__dropped = true;

      let canceled =
        evt.originalEvent.type !== 'drop' &&
        _.get(evt.originalEvent, 'dataTransfer.dropEffect') == 'none';
      let elementId = evt.item.getAttribute('data-id');

      if (elementId !== null && canceled) {
        evt.item.parentElement.removeChild(evt.item);
        return;
      }

      let elements = this.$mainStore.getters['content/elements'];
      let movedElement = evt.item;
      let target = evt.to.parentElement;
      let targetVNode = target.__vue__;
      let targetId = targetVNode.modelId;

      let section;

      let prevChild = evt.item.previousElementSibling;
      let prevChildModelId = _.get(prevChild, '__vue__.model.id');
      let parentChildren = _.get(prevChild, '__vue__.parentModel.children', []);
      let prevChildIndex = prevChild
        ? _.findIndex(parentChildren, ['id', prevChildModelId])
        : -1;

      let newIndex = prevChildIndex + 1;

      if (elementId !== null) {
        let newNode = elements.find(element => element.id === elementId);

        let parentId = targetId;
        let { elementPromise, elementCallback } = parseElementForAdd(newNode, {
          parentId,
        });

        elementPromise.then(content => {
          let { node, rules } = prepareContentImport(content, { parentId });

          let element = maybeWrapInRow(node);

          this.$store.dispatch(
            'page/ADD_NODE',
            Object.assign({}, element, {
              context: { rules },
              parentId: targetId,
              index: newIndex,
            }),
          );

          evt.item.parentElement.removeChild(evt.item);

          if (typeof elementCallback === 'function') {
            elementCallback();
          }
        });
      } else {
        movedElement.parentElement.removeChild(movedElement);
        insertChildAtIndex(evt.from, movedElement, evt.oldIndex);

        if (!canceled) {
          section = evt.item.__vue__.model;

          let id = section.id;

          section = maybeWrapInRow(section);

          this.$store.dispatch(
            'page/ADD_NODE',
            Object.assign({}, section, {
              parentId: targetId,
              index: newIndex,
            }),
          );

          this.$store.dispatch('page/DELETE_NODE', {
            id,
          });
        }
      }
    },
  },
};
