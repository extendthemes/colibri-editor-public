<template>
  <div class="font-family-list-container">
    <virtual-collection
      v-show="!collectionIsEmpty"
      :collection="collection"
      :cell-size-and-position-getter="cellSizeAndPositionGetter"
      :width="fontSelectVirtualCollectionConfig.width"
      :height="fontSelectVirtualCollectionConfig.height"
      :key="resetToken">
      <div
        slot="cell"
        slot-scope="props">

        <font-family-container
          v-if="objectIsWebFont(props.data)"
          :is-web-font="true"
          :value="props.data"
          :active-font="activeFont"
          @change="handlePickFontFamily"/>
        <web-font-loader
          v-if="objectIsWebFont(props.data)"
          :web-fonts="virtualCollectionDataWebFonts"
          :index="props.data.webFontIndex"/>


        <font-family-container
          v-if="objectIsLoadedFont(props.data)"
          :is-web-font="false"
          :value="props.data"
          :active-font="activeFont"
          @change="handlePickFontFamily"/>

        <font-top-separator
          v-if="objectIsTopSeparator(props.data)"
          :separator-text="props.data.separatorText"/>
        <font-bottom-separator
          v-if="objectIsBottomSeparator(props.data)"/>
      </div>
    </virtual-collection>
    <div
      v-show="collectionIsEmpty"
      :style="noFontsComputedStyle"
      class="no-fonts-placeholder">
      No font families to display
    </div>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import FontFamilyContainer from './font-family-list/FontFamilyContainer';
import WebFontLoader from './font-family-list/WebFontLoader';
import FontTopSeparator from './font-family-list/FontTopSeparator';
import FontBottomSeparator from './font-family-list/FontBottomSeparator';
import fontSelectVirtualCollectionConfig from './font-select-virtual-collection-config';
import FontSelectVirtualCollectionWebFont from './font-select-virtual-collection-data-types/font-select-virtual-collection-web-font';
import FontSelectVirtualCollectionLoadedFont from './font-select-virtual-collection-data-types/font-select-virtual-collection-loaded-font';
import FontSelectVirtualCollectionBottomSeparator from './font-select-virtual-collection-data-types/font-select-virtual-collection-bottom-separator';
import FontSelectVirtualCollectionTopSeparator from './font-select-virtual-collection-data-types/font-select-virtual-collection-top-separator';

export default {
  name: 'FontFamilyList',
  components: {
    FontFamilyContainer,
    WebFontLoader,
    FontTopSeparator,
    FontBottomSeparator,
  },
  data() {
    return {
      fonts: [],
      fontSelectVirtualCollectionConfig,
    };
  },
  props: {
    collection: {},
    cellSizeAndPositionGetter: {
      type: Function,
    },
    resetToken: {
      type: Number,
      default: Math.random(),
    },
    virtualCollectionDataWebFonts: {
      type: Array,
    },
    sessionFonts: {},
    activeFont: {},
  },
  computed: {
    collectionIsEmpty() {
      if (Array.isArray(this.collection) && this.collection.length > 0) {
        return false;
      }

      return true;
    },
    noFontsComputedStyle() {
      return {
        width: `${fontSelectVirtualCollectionConfig.width}px`,
        height: `${fontSelectVirtualCollectionConfig.height}px`,
      };
    },
  },
  methods: {
    handlePickFontFamily(pickedFontFamily) {
      this.$emit('change', pickedFontFamily);
    },
    isEmpty(element) {
      return _.isEmpty(element);
    },
    objectIsWebFont(object) {
      return object instanceof FontSelectVirtualCollectionWebFont;
    },
    objectIsBottomSeparator(object) {
      return object instanceof FontSelectVirtualCollectionBottomSeparator;
    },
    objectIsLoadedFont(object) {
      return object instanceof FontSelectVirtualCollectionLoadedFont;
    },
    objectIsTopSeparator(object) {
      return object instanceof FontSelectVirtualCollectionTopSeparator;
    },
  },
};
</script>
<style scoped>
.no-fonts-placeholder {
  padding: 0px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 18px;
}

.font-family-list-container > .vue-virtual-collection {
  overflow-y: auto;
  overflow-x: hidden;
}
</style>
