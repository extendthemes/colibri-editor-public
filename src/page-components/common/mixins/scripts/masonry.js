export default {
  data() {
    return {
      script: {
        name: 'masonry',
      },
    };
  },
  computed: {
    showMasonry() {
      return this.getProp('showMasonry');
    },
    runtimeComponents() {
      let data = {};
      if (!this.showMasonry) {
        data = { remove: true };
      } else {
        data = {
          data: {
            targetSelector: this.masonryTargetSelector,
          },
        };
      }
      return { [this.script.name]: data };
    },
    masonryTargetSelector() {
      return null;
    },
  },
  created() {
    this.restartMasonryScript = _.debounce(this._restartMasonryScript, 100);
  },
  methods: {
    _restartMasonryScript() {
      if (this.isPreview) {
        return;
      }
      this.$nextTick(() => {
        if (this.showMasonry) {
          this.$styleManager.forceUpdate();
          this.resetComponent(this.script.name, this.runtimeComponents);
        }
      });
    },
  },
};
