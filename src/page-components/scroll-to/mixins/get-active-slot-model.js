export default {
  methods: {
    getActiveSlotModel(model, type) {
      switch (type) {
        case 'icon':
          return _.get(model, ['slots', 'icon', 0]);

        case 'button':
          return _.get(model, ['slots', 'button', 0, 'children', 0]);
      }
    },
  },
};
