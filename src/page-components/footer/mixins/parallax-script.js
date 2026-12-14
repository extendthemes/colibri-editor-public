export default {
  data() {
    return {
      script: {
        name: 'footer-parallax',
      },
    };
  },
  computed: {
    runtimeComponents() {
      let data = {};
      if (!this.useFooterParallax) {
        data = { remove: true };
      } else {
        data = {
          data: {},
        };
      }
      return { [this.script.name]: data };
    },
    useFooterParallax() {
      return this.getProp('useFooterParallax', false);
    },
  },
};
