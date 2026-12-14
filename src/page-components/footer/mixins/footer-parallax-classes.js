import _ from '@/common/utils/lodash';
export default {
  data() {
    return {
      footerParallaxClasses: {
        header: 'h-footer-parallax-header-class',
        content: 'h-footer-parallax-content-class',
        footer: 'h-footer-parallax',
      },
    };
  },
  computed: {
    footerModel() {
      let footerNodes = _.get(
        this.$store.getters['page/nodesByArea'],
        'footer',
      );
      return footerNodes;
    },

    footerUseFooterParallax() {
      let footerId = _.get(this.footerModel, 'id');

      return (
        this.selectedMedia === 'desktop' &&
        this.getProp('useFooterParallax', false, { nodeId: footerId })
      );
    },
  },
};
