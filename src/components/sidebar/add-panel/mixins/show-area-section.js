import { DataModifiersMethods } from '@/common/mixins/data-modifiers';
import getSlug from 'speakingurl';
import _ from '@/common/utils/lodash';

export default {
  mixins: [DataModifiersMethods],
  computed: {
    rootIdsByArea() {
      return this.$store.getters['page/rootIdsByArea'];
    },
  },
  methods: {
    areaRootId(name) {
      return _.get(this.rootIdsByArea, name, -1);
    },
    showAreaSections(type) {
      this.openAddPanelInSectionsState({
        type,
        parentId: this.areaRootId(type),
        selectionId: this.selection ? this.selection.id : -1,
        filter: item => {
          return (
            _.indexOf(
              this.$store.getters['content/sectionComponentsNames'],
              item.component,
            ) != -1
          );
        },

        afterAdded: (node, nodesList, parent, section) => {
          let sectionCategory = getSlug(section.category);
          let parentType = parent.name;
          if (
            parentType === 'hop-content' &&
            sectionCategory === 'overlappable'
          ) {
            this.$store.dispatch('page/REORDER_NODE', {
              element: node.id,
              newIndex: 0,
              oldIndex: parent.children.length - 1,
            });
          }
        },

        isCategoryOpened: item => {
          if (getSlug(item.name) === 'overlappable') {
            let parentId = this.areaRootId(type);
            let parentModel = this.$store.getters['page/allNodesById'][
              parentId
            ];
            let firstSectionID = _.get(parentModel, 'children.0.id', false);

            if (!firstSectionID) {
              return true;
            }

            let sectionInnerMarginTopValue = this.getStyle(
              'margin.top.value',
              0,
              {
                nodeId: firstSectionID,
                styledComponent: 'inner',
              },
            );

            return sectionInnerMarginTopValue >= 0;
          }

          return true;
        },
      });
    },
  },
};
