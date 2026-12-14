let currentLayoutHas = {
  methods: {
    currentLayoutHas(toCheck) {
      return (this.getProp('layoutType') || toCheck).indexOf(toCheck) !== -1;
    },
  },
};

export { currentLayoutHas };
