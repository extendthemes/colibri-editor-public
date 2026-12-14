<template>
  <div v-sortable="sortableOptions">
    <div
      v-for="(item,index) in array"
      :key="item.name"
      class="d-flex align-items-center list-item">
      <div class="container-drag">
        <svgicon
          name="font-awesome/grip-vertical"
          width="14"
          height="14"/>
      </div>
      <div
        class="d-flex">
        <icon-container
          :name="iconList(item.name)"
          type="svg"
          class="icon-slot align-items-center"/>
      </div>
      <span class="list-item-text"> {{ item.value }} </span>
      <el-switch
        v-model="item.check"
        class="container-icons"
        @change="onUpdate"/>
    </div>
  </div>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import IconContainer from '@/page-components/common/icon/IconContainer';

export default {
  name: 'ListControlBlogPost',
  components: { IconContainer },
  extends: ContentBasePanel,
  props: {
    value: {
      type: Array,
      defaults: [],
      required: true,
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
    array() {
      let array = this.value;
      return array;
    },
  },
  methods: {
    onUpdate(event) {
      let array = this.value;
      array.splice(event.newIndex, 0, array.splice(event.oldIndex, 1)[0]);
      this.$emit('change', array);
    },
    iconList(name) {
      switch (name) {
        case 'author':
          return 'font-awesome/user';
        case 'date':
          return 'font-awesome/calendar';
        case 'time':
          return 'font-awesome/clock-o';
        case 'comments':
          return 'font-awesome/comment';
        case 'readButton':
          return 'font-awesome/circle';
        case 'spacer':
          return 'font-awesome/circle';
      }
    },
  },
};
</script>
<style scoped>
.list-item {
  height: 40px;
  margin-right: 0px;
  margin-bottom: 10px;
  border: solid 1px #dcdfe6;
  border-radius: 5px;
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
}

.container-icons {
  margin-left: auto;
  margin-right: 10px;
}

.list-item-text {
  font-size: 14px;
  font-weight: 500;
  height: 40px;
  line-height: 40px;
  margin-left: 5px;
}
.icon-slot {
  width: 16px;
  height: 16px;
  margin-left: 5px;
}
</style>
