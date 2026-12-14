<template>
  <div class="web-gradient-picker-container">
    <sidebar-layout-control class="web-gradient-picker-search-container">
      <label slot="label">Select gradient</label>
      <el-input
        slot="control"
        v-model="searchString"
        placeholder="Search gradient..."/>
    </sidebar-layout-control>
    <VuePerfectScrollbar>
      <div class="web-gradient-container">
        <web-gradient-element
          v-for="(item, index) in searchResults"
          v-if="!noElementsToShow"
          :key="index"
          :gradient-name="item.label"
          :gradient-config="item.gradientConfig"
          @change="$emit('change',$event)"/>
        <div
          v-if="noElementsToShow"
          class="web-gradient-picker-placeholder d-flex align-items-center justify-content-center">
          <p>No gradients to show</p>
          <pro-more-options
            :block="true"
            usource="gradient-picker"/>
        </div>
        <pro-more-options
          v-if="!noElementsToShow"
          :short="true"
          class="web-gradient-element-container web-gradient-pro-more"
          usource="gradient-picker"/>
      </div>
    </VuePerfectScrollbar>
  </div>
</template>

<script>
import webGradientList from '@/assets/gradient/web-gradient-list';
import WebGradientElement from './web-gradient-picker/WebGradientElement';
import changeCase from 'change-case';
import _ from '@/common/utils/lodash';
import Fuse from 'fuse.js';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import VuePerfectScrollbar from 'vue-perfect-scrollbar';
import ProMoreOptions from '@/components/controls/free/ProMoreOptions';

const fuseOptions = {
  shouldSort: false,
  threshold: 0.3,
  location: 0,
  distance: 100,
  maxPatternLength: 32,
  minMatchCharLength: 1,
  keys: ['label'],
};

export default {
  name: 'WebGradientPicker',
  components: {
    ProMoreOptions,
    WebGradientElement,
    SidebarLayoutControl,
    VuePerfectScrollbar,
  },
  data() {
    return {
      webGradientList,
      fuseOptions,
      searchString: '',
      searchResults: [],
    };
  },
  computed: {
    formattedWebGradientList() {
      let list = [];
      _.each(webGradientList, (gradientConfig, gradientName) => {
        list.push({
          label: changeCase.titleCase(gradientName),
          gradientConfig,
        });
      });
      return list;
    },
    noElementsToShow() {
      if (this.searchResults.length === 0) {
        return true;
      }

      return false;
    },
  },
  watch: {
    searchString(newValue, oldValue) {
      this.updateSearchResults(newValue);
    },
  },
  mounted() {
    this.searchResults = this.formattedWebGradientList;
    this.fuse = new Fuse(this.formattedWebGradientList, this.fuseOptions);
  },
  methods: {
    updateSearchResults(newValue) {
      if (newValue === '') {
        this.searchResults = this.formattedWebGradientList;
      } else {
        this.searchResults = this.fuse.search(newValue);
      }
    },
  },
};
</script>
<style scoped>
.web-gradient-picker-container {
  width: 612px;
}

.web-gradient-picker-search-container {
  margin-right: 20px;
}

.web-gradient-picker-placeholder {
  width: 100%;
  height: 300px;
  font-size: 30px;
}

.web-gradient-container {
  width: 100%;
  height: 481px;
  margin-left: -5px;
  margin-right: -5px;
  position: relative;
}

.web-gradient-element-container.web-gradient-pro-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 0 12px;
  border: 1px solid #dcdfe6;
  background-color: #fff;
  line-height: 1.4;
  text-align: center;
  vertical-align: bottom;
}

.web-gradient-picker-placeholder {
  flex-direction: column;
}
</style>
