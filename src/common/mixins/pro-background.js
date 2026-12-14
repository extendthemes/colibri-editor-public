import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

const ProLayoutElementsBackgroundMixin = {
  computed: {
    freeBackgroundTypes() {
      let types = this.getSetting('background.types');
      types = _.intersection(this.getSetting('background.types'), [
        BACKGROUND_TYPES_VALUES.NONE,
        BACKGROUND_TYPES_VALUES.IMAGE,
        BACKGROUND_TYPES_VALUES.GRADIENT,
      ]);
      return types;
    },
  },
  methods: {
    defaultBackgroundOptions(options = {}) {
      let defaultValue = {
        showOverlayOptions: true,
        types: this.getSetting('background.types'),
      };

      return _.merge(
        {},
        {
          ...defaultValue,
          freeTypes: this.freeBackgroundTypes,
          extraSettings: {
            overlay: {
              disabled: true,
            },
            image: {
              disableParallax: true,
            },
          },
        },
        options,
      );
    },
  },
};
export { ProLayoutElementsBackgroundMixin };
