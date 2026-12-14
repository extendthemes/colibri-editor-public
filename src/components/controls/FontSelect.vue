<template>
  <div class="font-select-container">
    <el-popover
      ref="selectPopover"
      :width="fontSelectVirtualCollectionConfig.popoverWidth"
      trigger="click"
      placement="bottom-start"
      popper-class="sidebar-popover-container font-select-popover-container font-select-popover-container-spacing"
      @show="showSelectPopover"
      @hide="hideSelectPopover">
      <div class="d-flex flex-column popover-container">

        <input-with-delay
          v-model="searchString"
          delay="300"
          clearable
          class="font-select-popover-search"
          suffix-icon="el-icon-search"
          placeholder="Search font family..."/>

        <font-family-list
          :collection="virtualCollectionData"
          :virtual-collection-data-web-fonts="virtualCollectionDataWebFonts"
          :cell-size-and-position-getter="cellSizeAndPositionGetter"
          :reset-token="resetToken"
          :active-font="value"
          @change="handleFontFamilyPicked"/>

      </div>
    </el-popover>
    <div
      v-popover:selectPopover
      ref="selectPopoverTriggerObject"
      class="el-select">
      <div class="el-input el-input--suffix">
        <input
          :value="value"
          class="el-input__inner"
          readonly="readonly">
        <span class="el-input__suffix">
          <span class="el-input__suffix-inner">
            <i :class="['el-select__caret', 'el-input__icon', 'el-icon-arrow-down', selectArrowReverseClass]"/>
          </span>
        </span>
      </div>
    </div>

  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import SelectControl from './Select';
import FontFamilyList from './font-select/FontFamilyList';
import InputWithDelay from './InputWithDelay';
import Fuse from 'fuse.js';
import fontSelectVirtualCollectionConfig from './font-select/font-select-virtual-collection-config';
import FontSelectVirtualCollectionLoadedFont from './font-select/font-select-virtual-collection-data-types/font-select-virtual-collection-loaded-font';
import FontSelectVirtualCollectionTopSeparator from './font-select/font-select-virtual-collection-data-types/font-select-virtual-collection-top-separator';
import FontSelectVirtualCollectionBottomSeparator from './font-select/font-select-virtual-collection-data-types/font-select-virtual-collection-bottom-separator';
import FontSelectVirtualCollectionWebFont from './font-select/font-select-virtual-collection-data-types/font-select-virtual-collection-web-font';
import FontSelectVirtualCollectionData from './font-select/font-select-virtual-collection-data';

import { ADD_FONT, FONTS_IN_USE } from '@/store/constants';

const fuseOptions = {
  shouldSort: false,
  threshold: 0.3,
  location: 0,
  distance: 100,
  maxPatternLength: 32,
  minMatchCharLength: 1,
  keys: ['family'],
};

export default {
  name: 'FontSelect',
  components: {
    SelectControl,
    FontFamilyList,
    InputWithDelay,
  },
  props: {
    value: {
      type: String,
    },
  },
  data() {
    return {
      virtualCollectionWebFont: null,
      fontSelectVirtualCollectionConfig,
      showPopover: false,
      searchString: '',
      fuseObjects: {
        loadedFonts: null,
        googleWebFontsWithoutLoaded: null,
      },

      computedFontsByPackage: {
        loadedFonts: [],

        googleWebFontsWithoutLoaded: [],
      },

      virtualCollectionData: [],

      virtualCollectionDataWebFonts: [],

      resetToken: Math.random(),
    };
  },
  computed: {
    fontsInUse() {
      return this.$store.getters[`site/${FONTS_IN_USE}`];
    },

    selectArrowReverseClass() {
      if (!this.showPopover) {
        return 'is-reverse';
      }

      return '';
    },
  },
  watch: {
    searchString(newValue, oldValue) {
      this.updateSearchResults(newValue);
    },
    fontsInUse(newValue, oldValue) {
      this.reloadFonts();
    },
  },
  mounted() {
    this.reloadFonts();
  },

  created() {
    this.webFonts = {
      google: _.get(this.$service.getValue('webFonts'), 'items', []),
    };
  },
  methods: {
    computeVirtualCollectionData() {
      let fontConfig = fontSelectVirtualCollectionConfig.font;
      let topFontSeparatorConfig =
        fontSelectVirtualCollectionConfig.fontSeparator.top;
      let bottomFontSeparatorConfig =
        fontSelectVirtualCollectionConfig.fontSeparator.bottom;
      let virtualCollectionData = [];

      let y = 0;

      let virtualCollectionDataForLoadedFonts = [];

      this.computedFontsByPackage.loadedFonts.forEach(
        (familyObject, index, fontsArray) => {
          let familyName = familyObject.family;
          let weights = familyObject.weights;
          let category = familyObject.category;
          let fontIsFirstInPackage = index === 0;


          virtualCollectionData.push(
            new FontSelectVirtualCollectionData(
              new FontSelectVirtualCollectionLoadedFont({
                family: familyName,
                weights,
                category,
                width: fontConfig.width,
                height: fontConfig.height,
                x: 0,
                y,
              }),
            ),
          );
          y += fontConfig.yOffset;

          virtualCollectionDataForLoadedFonts.push();

          let fontIsLastInPackage = index === fontsArray.length - 1;

          if (fontIsLastInPackage) {
            virtualCollectionData.push(
              new FontSelectVirtualCollectionData(
                new FontSelectVirtualCollectionBottomSeparator({
                  width: topFontSeparatorConfig.width,
                  height: topFontSeparatorConfig.height,
                  x: 0,
                  y,
                }),
              ),
            );
            y += bottomFontSeparatorConfig.yOffset;
          }
        },
      );

      let virtualCollectionDataForWebFonts = [];

      this.computedFontsByPackage.googleWebFontsWithoutLoaded.forEach(
        (webFontData, index) => {
          let fontIsFirstInPackage = index === 0;


          let fontSelectVirtualCollectionData = new FontSelectVirtualCollectionData(
            new FontSelectVirtualCollectionWebFont({
              ...webFontData,
              webFontIndex: index,
              type: 'google',
              width: fontConfig.width,
              height: fontConfig.height,
              x: 0,
              y,
            }),
          );

          virtualCollectionData.push(fontSelectVirtualCollectionData);
          virtualCollectionDataForWebFonts.push(
            fontSelectVirtualCollectionData,
          );

          y += fontConfig.yOffset;
        },
      );

      this.virtualCollectionDataWebFonts = virtualCollectionDataForWebFonts;
      this.virtualCollectionData = virtualCollectionData;
    },
    computeLoadedFonts() {
      let loadedFonts = [];
      this.fontsInUse.forEach(loadedFont => {
        let fonts = loadedFont.fonts;
        loadedFonts = loadedFonts.concat(fonts);
      });
      this.computedFontsByPackage.loadedFonts = loadedFonts;
    },
    computeGoogleWebFontsWithoutLoaded() {
      let loadedGoogleWeFonts = [];
      this.fontsInUse.forEach(loadedFont => {
        if (loadedFont.type === 'google') {
          loadedGoogleWeFonts = loadedFont.fonts.map(
            fontObject => fontObject.family,
          );
        }
      });

      let googleWebFonts = this.webFonts.google;

      let googleWebFontsWithoutLoaded = [];
      if (loadedGoogleWeFonts.length > 0) {
        googleWebFonts.forEach(googleWebFont => {
          if (!loadedGoogleWeFonts.includes(googleWebFont.family)) {
            googleWebFontsWithoutLoaded.push(googleWebFont);
          }
        });
      } else {
        googleWebFontsWithoutLoaded = googleWebFonts;
      }
      this.computedFontsByPackage.googleWebFontsWithoutLoaded = googleWebFontsWithoutLoaded;
    },
    onChange(newValue) {
      this.$emit('change', newValue);
    },
    cellSizeAndPositionGetter(item, index) {
      return {
        width: item.data.width,
        height: item.data.height,
        x: item.data.x,
        y: item.data.y,
      };
    },
    showSelectPopover() {
      this.generateNewResetToken();
      this.showPopover = true;
      this.searchString = '';
    },
    hideSelectPopover() {
      this.showPopover = false;
    },
    handleFontFamilyPicked(newFontFamily) {
      let { family, category, variants, subsets, type } = newFontFamily;

      let weights = [];
      if (newFontFamily instanceof FontSelectVirtualCollectionWebFont) {
        weights = this.changeVariantsValues(variants);

        this.$store.dispatch(`site/${ADD_FONT}`, {
          fontType: type,
          font: {
            family,
            weights: this.changeVariantsValues(variants),
            category,
            subsets,
          },
        });
      } else {
        weights = newFontFamily.weights;
      }

      this.$refs.selectPopoverTriggerObject.click();
      this.$emit('change', {
        family,
        weights,
      });
    },
    changeVariantsValues(variants) {
      return variants.map(variant => {
        if (variant === 'regular') {
          return '400';
        }
        if (variant === 'italic') {
          return '400italic';
        }

        return variant;
      });
    },
    updateSearchResults(newValue) {
      if (newValue !== '') {
        this.computedFontsByPackage.loadedFonts = this.fuseObjects.loadedFonts.search(
          newValue,
        );
        this.computedFontsByPackage.googleWebFontsWithoutLoaded = this.fuseObjects.googleWebFontsWithoutLoaded.search(
          newValue,
        );
      } else {
        this.computeLoadedFonts();
        this.computeGoogleWebFontsWithoutLoaded();
      }
      this.computeVirtualCollectionData();
      this.generateNewResetToken();
    },
    generateNewResetToken() {
      let resetToken = Math.random();
      while (resetToken === this.resetToken) {
        resetToken = Math.random();
      }
      this.resetToken = resetToken;
    },
    updateFuseComponent() {
      this.fuseObjects.loadedFonts = new Fuse(
        this.computedFontsByPackage.loadedFonts,
        fuseOptions,
      );
      this.fuseObjects.googleWebFontsWithoutLoaded = new Fuse(
        this.computedFontsByPackage.googleWebFontsWithoutLoaded,
        fuseOptions,
      );
    },
    reloadFonts() {
      this.computeLoadedFonts();
      this.computeGoogleWebFontsWithoutLoaded();
      this.computeVirtualCollectionData();
      this.updateFuseComponent();
    },
  },
};
</script>

<style scoped>
.font-select-container {
  width: 100%;
  display: inline-block;
}
</style>
