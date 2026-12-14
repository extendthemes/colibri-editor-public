<template>
  <div v-sortable="sortableOptions">
    <div
      v-for="(item, index) in array"
      :class="classSelected(item.id)"
      :key="item.id"
      @click="handleItemSelect(item, index)">
      <div class="container-drag">
        <i class="colibri-icon-default colibri-grab-x4"/>
      </div>
      <slot
        :item="item"
        name="prefix"/>

      <span class="list-item-text">
        <slot
          :item="item"
          :index="index"
          name="title"/>
      </span>


      <div class="d-inline-flex container-icons">
        <div class="d-flex align-items-center container-icon-duplicate">
          <svgicon
            name="font-awesome/clone"
            width="14"
            height="14"
            class="icon-duplicate"
            @click.stop="duplicateItem(item, $event)"/>
        </div>
        <div
          v-if="array.length !== 1"
          class="d-flex align-items-center container-icon-remove">
          <svgicon
            name="font-awesome/times-circle"
            width="14"
            height="14"
            class="icon-remove"
            @click.stop="removeItem(item, $event)"/>
        </div>
      </div>

    </div>
  </div>
</template>
<script>
import IconContainer from '@/page-components/common/icon/IconContainer';
import ProMixin from '@/common/mixins/pro-mixin';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import { SORT_CHILD_NODES } from '@/store/constants';
import { getNodeSiblingId } from '@/store/utils';
export default {
  name: 'ListControl',
  components: {
    IconContainer,
  },
  extends: ContentBasePanel,
  mixins: [ProMixin],
  props: {
    groupId: {
      type: String,
      default: null,
      required: true,
    },
    unlinkOnDuplicate: {
      type: Boolean,
      default: false,
    },
    selectedId: {
      type: [String, Array],
    },
    selectSiblingOnDelete: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      sortableOptions: {
        onUpdate: this.onUpdate,
        ghostClass: 'collapse-item-sortable-ghost',
        handle: '.container-drag',
      },
    };
  },
  computed: {
    groupModel() {
      return this.getNodeById(this.groupId);
    },
    array() {
      return _.get(this.groupModel, 'children', []);
    },
  },
  methods: {
    handleItemSelect(item, index) {
      this.select(item.id);
      this.$emit('selected', { item, index });
    },
    itemOptions(item) {
      return { nodeId: item.id };
    },
    removeItem(item) {
      let items = _.cloneDeep(this.array);
      if (items.length !== 1) {
        this.$store.dispatch('page/DELETE_NODE', { id: item.id });
        if (this.selectSiblingOnDelete && this.idIsSelected(item.id)) {
          let sibling = getNodeSiblingId(items, item);
          this.select(sibling);
        }
      }
    },
    idIsSelected(id) {
      if (Array.isArray(this.selectedId)) {
        return this.selectedId.includes(id);
      }
      return this.selectedId === id;
    },
    duplicateItem(item, $event) {
      this.duplicate(this.unlinkOnDuplicate, item);
    },

    onUpdate(event) {
      let array = _.cloneDeep(this.array);
      array.splice(event.newIndex, 0, array.splice(event.oldIndex, 1)[0]);
      this.updateItemsOrder(array);
    },
    updateItemsOrder(items) {
      let data = {};
      data.parentId = this.groupModel.id;
      data.children = items.map(child => {
        return child.id;
      });

      this.$store.dispatch(`page/${SORT_CHILD_NODES}`, data);
    },
    classSelected(id) {
      let classes = ['d-flex', 'align-items-center', 'list-item'];
      if (this.idIsSelected(id)) {
        classes.push('selected-button');
      }
      return classes;
    },
  },
};
</script>

<style lang="scss" scoped>
.list-item {
  height: 40px;
  margin-right: 0px;
  margin-bottom: 10px;
  border: solid 1px #dcdfe6;
  border-radius: 5px;
  cursor: pointer;
}

.container-drag {
  background-color: rgb(244, 245, 247);
  border-right: solid 1px #dcdfe6;
  cursor: move;
  height: 100%;
  width: 25px;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
  align-items: center;
  justify-content: center;
  display: flex;
  .colibri-icon-default {
    font-size: 16px;
    color: #b9c8dd;
  }
}
.container-icons {
  margin-left: auto;
  fill: rgb(187, 198, 217);
  margin-right: 10px;
}
.list-item.selected-button {
  background: #e6f1fc;
  .container-drag {
    background: $theme-controls-primary-color;
  }
  .colibri-icon-default {
    color: white;
  }
  .list-item-text {
    color: $theme-controls-primary-color;
    font-weight: 500;
  }
}
.icon-slot {
  width: 14px;
  height: 14px;
  margin-left: 5px;
}

.list-item-text {
  font-size: 14px;
  height: 40px;
  line-height: 40px;
  margin-left: 5px;
  margin-left: 12px;
  font-weight: 500;
}

.container-icon-remove {
  margin-left: 10px;
}
.container-icon-duplicate:hover .icon-duplicate {
  fill: $theme-controls-primary-color;
}
.container-icon-remove:hover .icon-remove {
  fill: #ab2222;
}


.list-item.selected-button .icon-slot {
  fill: #1989fa;
}
</style>
