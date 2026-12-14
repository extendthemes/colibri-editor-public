import logoConfig from '../config';

const LogoCommonMixin = {
  methods: {
    handleResetStyleSpaceText() {
      this.setStyle('margin', '', {
        styledComponent: 'logo-text',
        unset: true,
      });
    },

    setStyleSpaceText(layout, space) {
      this.handleResetStyleSpaceText();
      switch (layout) {
        case logoConfig.layoutTypes.IMAGE_TEXT_V:
          this.setStyle('margin.top', space, {
            styledComponent: 'logo-text',
          });
          break;
        case logoConfig.layoutTypes.IMAGE_TEXT_H:
          this.setStyle('margin.left', space, {
            styledComponent: 'logo-text',
          });
          break;
        case logoConfig.layoutTypes.TEXT_IMAGE_V:
          this.setStyle('margin.bottom', space, {
            styledComponent: 'logo-text',
          });
          break;
        case logoConfig.layoutTypes.TEXT_IMAGE_H:
          this.setStyle('margin.right', space, {
            styledComponent: 'logo-text',
          });
          break;
      }
    },
  },
};
export {LogoCommonMixin};
