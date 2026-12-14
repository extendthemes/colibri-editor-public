import { staticStore } from '@/store';

let ProMixin = {};

ProMixin = {
  data() {
    return {
      proBadgeClasses: {
        proItem: 'colibri-pro-item',
        badgeClass: 'colibri-pro-item__badge',
      },
    };
  },
  methods: {
    proItemOpenPopup(element, findProBannerNode = true, options = {}) {
      let popupElement = element;
      if (findProBannerNode) {
        popupElement = this.getProBannerNode(element);
      }
      staticStore.proBadgeSelectedElement = popupElement;
      this.$store.dispatch('ui/proItemClicked', options);
    },
    getProBannerNode(node) {
      return node.querySelector(`.${this.proBadgeClasses.badgeClass}`);
    },
    proItemOnFree(item) {
      let onFree = false;
      onFree = item.pro;
      return onFree;
    },
    proItemOnFreeClass(item) {
      let classes = [];
      if (this.proItemOnFree(item)) {
        classes.push(this.proBadgeClasses.proItem);
      }

      return classes;
    },
  },
};

export default ProMixin;

export { ProMixin };
