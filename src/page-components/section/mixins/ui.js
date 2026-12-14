export default {
  computed: {
    dragging() {
      return this.$store.getters['ui/dragging'];
    },
    elements() {
      return this.$mainStore.getters['content/elements'];
    },
  },
};
