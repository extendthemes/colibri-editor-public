<template>
  <el-collapse
    v-sortable="sortableOptions"
    v-model="activeCollapsible"
    :accordion="true"
    :class="elCollapseClass">

    <el-collapse-item
      v-for="(item,index) in elements"
      :key="item.id"
      :name="item.id"
      class="container-sortable-collapse-item"
      @click="handleItemTitleClicked(item)">

      <div
        slot="title"
        class="d-flex ">
        <div class="d-inline-flex align-items-center justify-content-center container-drag">
          <i class="icon-drag colibri-icon-default colibri-grab-x4"/>
        </div>
        <div class="d-flex container-custom">
          <div
            v-if="showIconTitle && item.icon!==''"
            class="d-inline-flex icon-slot align-self-center icon-title">
            <svg-icon
              :name="item.icon"
              type="svg"/>
          </div>
          <span class="title-text">{{ nameTitle(index,item.name) }}</span>
          <div class="d-inline-flex container-icons">
            <div
              v-if="showDuplicateButton"
              class="d-flex align-items-center container-icon-duplicate">
              <svgicon
                name="font-awesome/clone"
                width="14"
                height="14"
                class="icon-duplicate"
                @click.native.stop="duplicateList(index)"/>
            </div>
            <div
              v-if="showRemoveButton"
              class="d-flex align-items-center container-icon-remove">
              <svgicon
                name="font-awesome/times-circle"
                width="14"
                height="14"
                class="icon-remove"
                @click.native.stop="removeList(index)"/>
            </div>
            <el-switch
              v-if="showCheckboxButton"
              v-model="item.check"
              class="container-checkbox d-flex align-self-center"
              @click.native="clickOnSwitch($event, item)"
              @change="onUpdate"/>
          </div>
        </div>
      </div>
      <slot
        :item="item"
        :index="index"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import _ from 'lodash';
import SvgIcon from '@/page-components/common/icon/SvgIcon';

export default {
  name: 'SortableElements',
  components: {
    SvgIcon,
  },
  props: {
    elements: {
      type: Array,
      default() {
        return [];
      },
    },
    title: {
      type: String,
      default: 'Element',
    },

    activeItemId: {
      type: [String, Number],
      default: null,
    },
    firstItemDefaultOpened: {
      type: Boolean,
      default: true,
    },
    showIconTitle: {
      type: Boolean,
      default: false,
    },
    showDuplicateButton: {
      type: Boolean,
      default: false,
    },
    showCheckboxButton: {
      type: Boolean,
      default: false,
    },
    showRemoveButton: {
      type: Boolean,
      default: false,
    },
    showCustomTitle: {
      type: Boolean,
      default: false,
    },
    hideItems: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      activeCollapsible: '',
      collapseItemIdPrefix: 'element',
      sortableOptions: {
        onUpdate: this.onUpdate,
        ghostClass: 'collapse-item-sortable-ghost',
        handle: '.container-drag',
      },
    };
  },
  computed: {
    elCollapseClass() {
      let classes = ['container-sortable-collapse'];
      if (this.hideItems) {
        classes.push('hide-items');
      }
      return classes;
    },
  },
  watch: {
    activeItemId(newId) {
      this.activeCollapsible = this.getCollapseItemName(newId);
    },
  },
  mounted() {
    this.initialiseCollapsible();
  },

  methods: {
    clickOnSwitch(e, item) {
      if (!item.check) {
        this.closeCollapse(item.id);
      } else {
        this.openCollapse();
      }

      e.stopPropagation();
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    openCollapse(name) {
      this.activeCollapsible = this.getCollapseItemName(name);
    },
    closeCollapse() {
      this.activeCollapsible = '';
    },
    nameTitle(index, name) {
      if (this.showCustomTitle) {
        return name;
      } else {
        return `${this.title} #${index + 1}`;
      }
    },
    duplicateList(index) {
      this.$emit('duplicate', index);
    },
    removeList(index) {
      this.$emit('remove', index);
    },
    getCollapseItemName(itemId) {
      return itemId;
    },
    onUpdate(event) {
      let array = _.cloneDeep(this.elements);
      array.splice(event.newIndex, 0, array.splice(event.oldIndex, 1)[0]);
      this.$emit('reorder', array);
      this.activeCollapsible = `${this.collapseItemIdPrefix}${event.newIndex}`;
    },
    initialiseCollapsible() {
      if (this.activeItemId) {
        this.activeCollapsible = this.getCollapseItemName(this.activeItemId);
        return;
      }

      if (this.firstItemDefaultOpened) {
        let firstItemValue = _.get(this.elements, '[0].id');
        if (firstItemValue) {
          this.activeCollapsible = firstItemValue;
          return;
        }
      }
    },
    handleItemTitleClicked(item) {
      this.$emit('itemClicked', item.id);
    },
  },
};
</script>
<style scoped>
.container-sortable-collapse {
  margin: 0;
}
.container-sortable-collapse-item {
  border: solid 1px #dcdfe6;
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 10px;
}
.container-drag {
  background-color: rgb(244, 245, 247);
  cursor: move;
  width: 25px;
}
.container-sortable-collapse-item >>> div[role='tab'],
div[role='tabpanel'] {
  margin-bottom: 0px !important;
}
.container-sortable-collapse-item >>> div[role='button'] {
  padding-right: 10px !important;
}

.container-sortable-collapse-item >>> div[role='tab'][aria-expanded='true'] {
  border-bottom: 1px solid #a3d0fd;
  overflow: hidden;
}
.container-sortable-collapse-item >>> .el-collapse-item__header.is-active {
  background-color: #e6f1fc;
}
.container-sortable-collapse-item >>> .el-icon-arrow-right {
  display: none;
}
.container-sortable-collapse-item >>> .el-collapse-item__header {
  padding-left: 0;
  padding-right: 20px;
  border-left: 0px;
}

.container-sortable-collapse-item .icon-drag {
  padding-left: 5px;
  padding-right: 5px;
  box-sizing: content-box;
}

.container-sortable-collapse-item .icon-duplicate,
.container-sortable-collapse-item .icon-remove {
  fill: rgb(187, 198, 217);
  box-sizing: content-box;
  padding-left: 5px;
  padding-right: 5px;
}

.container-sortable-collapse-item .title-text,
.container-sortable-collapse-item .icon-slot,
.container-sortable-collapse-item .container-checkbox {
  margin-left: 10px;
}
.container-sortable-collapse-item .container-icons {
  margin-left: auto;
}
.container-sortable-collapse-item .container-custom {
  width: 100%;
}

.container-sortable-collapse-item >>> .is-active .icon-slot {
  fill: #008ec2;
}
.container-sortable-collapse-item >>> .is-active .title-text {
  color: #008ec2;
}
.container-sortable-collapse-item >>> .is-active .container-drag {
  background-color: #008ec2;
}
.container-sortable-collapse-item >>> .is-active .container-drag .icon-drag {
  color: white;
}
.container-sortable-collapse-item .icon-title >>> .h-svg-icon {
  display: flex;
}
.container-sortable-collapse-item .icon-title >>> svg {
  width: 15px;
  height: 15px;
}

.container-sortable-collapse-item
  .container-icon-duplicate
  .icon-duplicate:hover {
  fill: #008ec2;
}

.container-sortable-collapse-item .container-icon-remove .icon-remove:hover {
  fill: #ab2222;
}
.hide-items >>> div[role='tabpanel'] {
  display: none;
}
.container-drag .icon-drag {
  color: #b9c8dd;
  font-size: 16px;
}
</style>
