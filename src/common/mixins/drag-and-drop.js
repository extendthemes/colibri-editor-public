import { columnGroupOptions } from '@/common/sortable/index';
import { findVueParent, insertChildAtIndex } from '@/common/utils/index';
import _ from '@/common/utils/lodash';
import { parseElementForAdd, insertElement } from '@/store/utils';
import { prepareContentImport } from '@/common/node-structure/import';

let lastTo;

let decorateDragSource = node => {
  let el = node.parentElement;
  el.classList.add('h-ui-drag-source-parent');
  if (!el.childElementCount) {
    el.classList.add('h-ui-drag-source-parent-empty');
  }
};

let removeClassesFromDocument = classes => {
  _.each(classes, cls => {
    _.each(document.querySelectorAll('.' + cls), el => {
      el.classList.remove(cls);
    });
  });
};

let cleanAfterDrag = () => {
  removeClassesFromDocument([
    'h-chosen-parent',
    'h-ui-drag-source-parent',
    'h-ui-drag-source-parent-empty',
  ]);
};
let iframe_stash;
export default {
  data() {
    return {
      sortableConfig: {
        group: {
          put: {
            inheritance: {
              fromThisVNode: false,

              enabled: true,
            },
          },
        },
      },
      sortableOptions: this.disabledUi
        ? {}
        : columnGroupOptions({
            group: {
              pull: true,
              put: ['column'],
            },
            filter: '.sortable-ignore',
            preventOnFilter: false,
            canDragTarget(evt) {
              if (this.el.topSortableInstance == this) {
                return false;
              }
              return true;
            },
            onBeforechoose: evt => {
              var iframes = evt.item.querySelectorAll('iframe');
              if (iframes && iframes.length) {
                iframe_stash = document.createElement('x');
                for (var i = 0; i < iframes.length; i++) {
                  iframes[i].sortable_parentElement = iframes[i].parentElement;
                  iframes[i].sortable_nextElementSibling =
                    iframes[i].nextElementSibling;
                  iframe_stash.appendChild(iframes[i]);
                }
              }
            },
            onUnchoose: evt => {
              if (iframe_stash) {
                for (var i = 0; i < iframe_stash.children.length; i++) {
                  var iframe = iframe_stash.children[i];
                  if (iframe.sortable_nextElementSibling) {
                    iframe.sortable_parentElement.insertBefore(
                      iframe,
                      iframe.sortable_nextElementSibling,
                    );
                  } else {
                    iframe.sortable_parentElement.appendChild(iframe);
                  }
                }
                iframe_stash = null;
              }
            },

            onMove: evt => {
              if (lastTo) {
                lastTo.classList.remove('h-chosen-parent');
              }
              lastTo = evt.to;
              lastTo.classList.add('h-chosen-parent');
            },

            onClone: evt => {
              decorateDragSource(evt.from);
            },
            onStart: evt => {
              document.body.classList.add('h-ui-dragging');
              evt.item.__colibri__original__dropped = false;
              this.$store.dispatch('ui/dragging', true);
            },
            onAdd: evt => {
              if (!evt.item.__colibri__original__dropped) {
                this.handleDrop(evt);
              }
            },
            onEnd: evt => {

              if (!evt.item.__colibri__original__dropped) {
                this.handleDrop(evt);
              }
              this.$store.dispatch('ui/dragging', false);
            },
          }),
    };
  },
  computed: {
    elements() {
      return this.$mainStore.getters['content/elements'];
    },
    isEmpty() {
      return !_.get(this.model, 'children', []).length;
    },
    showEmptyElement() {
      return this.isEmpty && !this.isPreview && !this.disabledUi;
    },

    emptyStateContainerClasses() {
      let classes = [];

      if (this.isEmpty && !this.disabledUi) {
        classes.push('h-ui-empty-state-container');
      }

      return classes;
    },
  },
  created() {
    this.inheritSortableGroups();
  },
  methods: {
    inheritSortableGroups() {
      if (!_.get(this.sortableConfig, 'group.put.inheritance.enabled')) {
        return;
      }
      const groupFinder = vNode => {
        if (!vNode) {
          return [];
        }
        let groups = [];
        if (
          _.get(vNode, 'sortableConfig.group.put.inheritance.fromThisVNode')
        ) {
          groups = _.get(vNode, 'sortableOptions.group.put');
        }
        if (!_.isEmpty(groups)) {
          return groupFinder(vNode.$parent).concat(groups);
        } else {
          return groupFinder(vNode.$parent);
        }
      };
      let currentGroup = _.get(this.sortableOptions, 'group.put', []);
      let groups = _.uniq(groupFinder(this).concat(currentGroup));
      _.set(this.sortableOptions, 'group.put', groups);
    },
    handleDrop(evt) {
      evt.item.__colibri__original__dropped = true;
      _.delay(() => {
        this._handleDrop(evt);
        cleanAfterDrag();
      }, 100);
    },
    _handleDrop(evt) {
      let elementId = evt.item.getAttribute('data-id');
      let canceled =
        evt.originalEvent.type !== 'drop' &&
        _.get(evt.originalEvent, 'dataTransfer.dropEffect') == 'none';
      if (elementId !== null && canceled) {
        evt.item.parentElement.removeChild(evt.item);
        return;
      }

      let target = findVueParent(evt.to);
      let targetVNode = target.__vue__;
      let targetId = targetVNode.modelId;

      let slot = evt.to.getAttribute('data-slot');
      let movedElement = evt.item;
      let movedItem = _.get(movedElement, '__vue__.model');

      if (elementId !== null) {
        let newNode = this.elements.find(element => element.id === elementId);

        insertElement(
          newNode,
          {
            slot,
            parentId: targetId,
            index: evt.newIndex,
          },
          () => {
            evt.item.parentElement.removeChild(evt.item);
          },
        );
      } else {
        movedElement.style.visibility = 'hidden';
        movedElement.parentElement.removeChild(movedElement);
        insertChildAtIndex(evt.from, movedElement, evt.oldIndex);

        if (!canceled) {
          this.$store.dispatch('page/MOVE_NODE', {
            slot,
            element: movedItem.id,
            parentId: targetId,
            index: evt.newIndex,
          });
        }
        movedElement.style.visibility = '';

        this.$forceUpdate();
      }
    },
  },
};
