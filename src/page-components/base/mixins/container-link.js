export default {
  computed: {
    openLinkInLightbox() {
      return this.getLocalProp('link.typeOpenLink') === 'lightbox';
    },
    containerLinkData() {
      if (this.openLinkInLightbox) {
        return this.linkAttributes;
      }
      return {
        'data-colibri-component': 'link',
        'data-href': this.isPreview ? this.linkAttributes.href : '',
        'data-target': this.linkAttributes.target,
      };
    },
  },
};
