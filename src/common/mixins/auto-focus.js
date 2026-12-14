import _ from '@/common/utils/lodash';
import { ELEMENTS } from '@/page-components/components-list';
import { menuItems } from '@/store/constants';
export default {
  methods: {
    checkForAutoFocus() {
      const url = new URL(location.href);
      const autofocus = url.searchParams.get('colibri_autofocus');
      switch (autofocus) {
        case 'logo':
          this.selectFirstElementByName(ELEMENTS.LOGO);
          break;
        case 'hero_background':
          this.selectHeroBackground();
          break;
        case 'navigation':
          this.selectFirstElementByName(ELEMENTS.NAVIGATION);
          break;
        case 'hero_layout':
          this.selectFirstElementByName(ELEMENTS.HERO);
          break;
        case 'footer':
          this.selectFirstElementByName(ELEMENTS.FOOTER);
          break;
        case 'color_scheme':
          this.selectSectionBeforeGlobalPanel(() => {
            this.$store.dispatch('ui/showColorPalettePanel');
          });

          break;
        case 'general_typography':

          this.selectSectionBeforeGlobalPanel(() => {
            this.$store.dispatch('ui/showTypographyPanel');
          });
          break;
        case 'menu':
          this.selectFirstMenu();
          break;
      }
    },
    getFirstElementByName(name) {
      let allById = this.$store.getters['page/allNodesById'];
      return _.find(allById, model => {
        return model.name === name;
      });
    },
    selectSectionBeforeGlobalPanel(onAfterSelection) {
      let iframe = document.querySelector('iframe');
      if (iframe) {
        let iframeDocument = iframe.contentDocument;
        if (iframeDocument) {
          let section = iframeDocument.querySelector(
            '[data-colibri-component="section"]',
          );
          if (section) {
            section.click();
            setTimeout(() => {
              onAfterSelection();
            }, 100);
          }
        }
      }
    },
    selectFirstElementByName(name) {
      console.log('select');
      let model = this.getFirstElementByName(name);
      if (!model) {
        return;
      }
      let modelId = _.get(model, 'id');
      this.select(modelId);
      return true;
    },
    select(modelId) {
      this.$store.dispatch('page/SET_SELECTED_NODE', {
        id: modelId,
      });
    },
    selectHeroBackground() {
      console.log('select hero background');
      let model = this.getFirstElementByName(ELEMENTS.HERO);
      let modelId = _.get(model, 'id');
      if (!modelId) {
        return;
      }
      this.select(modelId);
      let options = {
        tab: 'style',
        section: 'background',
        modelId,
      };

      let optionsMenu = menuItems.optionsMenu;
      this.$store.dispatch('ui/openSidebarMenuItem', {
        name: optionsMenu,
        options,
      });
    },
    selectFirstMenu() {
      const menus = [
        ELEMENTS.HORIZONTAL_MENU,
        ELEMENTS.VERTICAL_MENU,
        ELEMENTS.ACCORDION_MENU,
      ];
      let found = false;
      menus.forEach(menuName => {
        if (found) {
          return;
        }
        if (this.selectFirstElementByName(menuName)) {
          found = true;
        }
      });
    },
  },
};
