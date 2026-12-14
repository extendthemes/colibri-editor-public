import {
  REPLACE_THEME_COLORS,
  UPDATE_THEME_COLOR,
} from '@/store/constants';


let ColorPalettesPanel = {};

ColorPalettesPanel = {
  methods: {
    handleChangeActiveColorPalette(colorPalette) {
      let colors = colorPalette.colors.map(color => color.value);
      this.$store.dispatch(`site/${REPLACE_THEME_COLORS}`, colors);
    },
    updateThemeColor(newColor) {
      this.$store.dispatch(`site/${UPDATE_THEME_COLOR}`, newColor);
    },
    openAddColorsUpgrade($event) {
      $event.preventDefault();
      $event.stopPropagation();
      this.proItemOpenPopup($event.currentTarget, false, {
        message: this.$t('pro.colors.msg'),
        usource: 'colors/add',
      });
    },
  },
};

export { ColorPalettesPanel };
