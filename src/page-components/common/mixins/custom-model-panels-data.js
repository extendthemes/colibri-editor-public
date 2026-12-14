export default {
  methods: {
    getCustomModelPanelsData(modelId) {
      return {
        selection: this.getNodeById(modelId),
        selectionParent: this.model,
      };
    },
  },
};
