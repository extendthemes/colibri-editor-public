<template>
  <vue-perfect-scrollbar style="margin-left: -10px;margin-right: -20px;">
    <div class="elements-container-horizontal-padding">
      <div 
        :style="listStyle" 
        class="elements-list">
        <div
          v-for="item in items"
          :style="itemStyle"
          class="element-item"
          @click="onItemClick(item)">
          <div class="element-card d-flex align-items-center justify-content-center flex-column">
            <div class="element-card-icon">
              <img :src="item.screenshot" >
            </div>
            <div class="element-card-title">
              {{ item.name }}
            </div>
            <div/>
          </div>
        </div>
      </div>
    </div>
  </vue-perfect-scrollbar>
</template>

<script>
import VuePerfectScrollbar from 'vue-perfect-scrollbar';
export default {
  name: 'PresetsList',
  components: { VuePerfectScrollbar },
  props: {
    type: String,
    perRow: {
      type: Number,
      default: 1,
    },
    items: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {
      height: 200,
    };
  },
  computed: {
    itemStyle() {
      return {
        flexBasis: `${100 / this.perRow}%`,
      };
    },
    listStyle() {
      return {
        maxHeight: `${this.height}px`,
      };
    },
  },
  methods: {
    hidePanel() {
      this.$emit('close');
    },
    onItemClick(item) {
      this.$emit('change', item);
    },
  },
};
</script>

<style scoped>
.elements-container-horizontal-padding {
  padding-right: 10px;
}

.elements-list {
  margin-left: -5px;
  margin-right: -5px;
  margin-top: -10px;
  margin-bottom: -10px;
  display: flex;
  flex-wrap: wrap;
}

.element-item {
  position: relative;
  margin-top: 10px;
  margin-bottom: 10px;
  flex: 1 0 auto;
  padding-left: 5px;
  padding-right: 5px;
}

.element-card {
  border-radius: 3px;
  background-color: #fff;
  cursor: move;
  box-shadow: 0 1px 0 0 rgba(0, 0, 0, 0.04);
  height: 90px;
  border: 1px solid rgba(0, 0, 0, 0.04);
}

.element-card-title {
  font-size: 13px;
  color: #4a4a4a;
  text-align: center;
  padding-top: 7px;
  font-weight: 500;
  line-height: normal;
}

.element-card-icon svg {
  text-align: center;
  line-height: normal;
  display: inline-flex;
  fill: #b9c8dd;
}

.element-card:hover {
  background-color: #e6f1fc;
  border-color: #a3d0fd;
}

.element-card:hover .element-card-icon svg {
  fill: #03a9f4;
}

.element-card:hover .element-card-title {
  color: #03a9f4;
}
.elements-container-times-svg-icon >>> span {
  display: inline-flex;
}
</style>
