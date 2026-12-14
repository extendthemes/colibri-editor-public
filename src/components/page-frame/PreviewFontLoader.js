import WebFontLoader from 'webfontloader';

import {
  FONTS_IN_USE,
  PREVIEW_SESSION_WEB_FONTS,
  ADD_PREVIEW_SESSION_WEB_FONTS,
} from '@/store/constants';

let previewFontLoader = {
  computed: {
    fontsInUse() {
      return this.$store.getters[`site/${FONTS_IN_USE}`];
    },
    previewSessionFonts() {
      return this.$store.getters[`site/${PREVIEW_SESSION_WEB_FONTS}`];
    },
  },
  methods: {
    getGoogleWebFonts(fonts) {
      let googleFonts = [];
      fonts.forEach(fontPackage => {
        if (fontPackage.type === 'google') {
          googleFonts = googleFonts.concat(fontPackage.fonts);
        }
      });

      return googleFonts;
    },

    formatFontFamiliesForWebFontLoader(fonts) {
      let fontsParameters = [];
      fonts.forEach(font => {
        let parameter = '';
        let variantsAsString = '';
        let subsetsAsString = '';

        if (Array.isArray(font.weights)) {
          variantsAsString = font.weights.join();
        }

        if (Array.isArray(font.subsets)) {
          subsetsAsString = font.subsets.join();
        }

        if (variantsAsString) {
          parameter = `${font.family}:${variantsAsString}`;
        } else {
          parameter = `${font.family}`;
        }

        if (subsetsAsString) {
          parameter = `${parameter}:${subsetsAsString}`;
        }

        fontsParameters.push(parameter);
      });

      return fontsParameters;
    },
    loadFonts() {
      let googleFonts = this.getGoogleWebFonts(this.fontsInUse);

      let googleFontsWithoutDuplicates = this.removeAlreadyLoadedFonts(
        googleFonts,
      );

      if (googleFontsWithoutDuplicates.length === 0) {
        return;
      }

      this.$store.dispatch(`site/${ADD_PREVIEW_SESSION_WEB_FONTS}`, {
        fontFamilyNames: googleFontsWithoutDuplicates.map(font => font.family),
      });

      let formattedFontFamiliesForWebFontLoader = this.formatFontFamiliesForWebFontLoader(
        googleFontsWithoutDuplicates,
      );

      WebFontLoader.load({
        google: {
          families: formattedFontFamiliesForWebFontLoader,
        },
        classes: false,
        events: false,
      });
    },
    removeAlreadyLoadedFonts(fontToLoad) {
      let filteredFonts = [];
      let sessionFonts = this.previewSessionFonts;
      fontToLoad.forEach(font => {
        if (!sessionFonts[font.family]) {
          filteredFonts.push(font);
        }
      });
      return filteredFonts;
    },
  },

  watch: {
    fontsInUse: {
      handler(newValue, oldValue) {
        this.loadFonts();
      },
      immediate: true,
    },
  },
};

export default previewFontLoader;
