<template>
  <div/>
</template>

<script>
import _ from '@/common/utils/lodash';
import WebFontLoader from 'webfontloader';
import {
  CUSTOMIZER_SESSION_WEB_FONTS,
  ADD_CUSTOMIZER_SESSION_WEB_FONTS,
} from '@/store/constants';

export default {
  name: 'WebFontLoader',
  props: {
    webFonts: {
      type: Array,
      default: [],
    },
    index: {
      default: 0,
    },
    elementsToLoad: {
      default: 5,
    },
  },
  computed: {
    sessionFonts() {
      return this.$store.getters[`site/${CUSTOMIZER_SESSION_WEB_FONTS}`];
    },
  },

  mounted() {
    this.loadFonts();
  },
  methods: {
    formatForWebFontLoader(webFonts) {
      let fontFamilies = webFonts.map(webFont => {
        let webFontData = webFont.data;
        return `${webFontData.family}`;
      });
      return fontFamilies;
    },

    removeAlreadyLoadedFonts(fontToLoad) {
      let filteredFonts = [];
      let sessionFonts = this.sessionFonts;
      fontToLoad.forEach(font => {
        if (!sessionFonts[font.data.family]) {
          filteredFonts.push(font);
        }
      });
      return filteredFonts;
    },
    loadFonts() {
      if (this.index === null) {
        return;
      }

      let halfElementsToLoad = this.elementsToLoad / 2;
      let start = this.index - halfElementsToLoad;
      let end = this.index + halfElementsToLoad;

      start = _.max([0, start]);
      end = _.min([this.webFonts.length - 1, end]);

      let fontsToLoad = this.webFonts.slice(start, end);

      this.loadWebFonts(fontsToLoad);
    },
    loadWebFonts(fontsToLoad) {
      let newFontsToLoad = this.removeAlreadyLoadedFonts(fontsToLoad);

      if (newFontsToLoad.length === 0) {
        return;
      }

      let sessionWebFonts = newFontsToLoad.map(font => {
        return font.data.family;
      });

      this.$store.dispatch(`site/${ADD_CUSTOMIZER_SESSION_WEB_FONTS}`, {
        fonts: sessionWebFonts,
      });

      let fontFamilies = this.formatForWebFontLoader(newFontsToLoad);

      if (fontFamilies) {
        let index = this.index;
        WebFontLoader.load({
          google: {
            families: fontFamilies,
          },
          events: false,
          classes: false,
        });
      }
    },
    loadCurrentFont() {
      let fontsToLoad = this.webFonts[this.index];
      fontsToLoad = [fontsToLoad];
      this.loadWebFonts(fontsToLoad);
    },
  },
};
</script>
