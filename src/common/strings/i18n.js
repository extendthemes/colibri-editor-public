import Vue from 'vue';
import VueI18n from 'vue-i18n';
Vue.use(VueI18n);

let messages = {
  en: {
    pro: {
      link: top._extendBuilderWPData.upgrade_url,
      typography: 'available only in the PRO version',
      upgrade: {
        label: 'Upgrade to PRO',
      },
      try: {
        label: 'Try PRO Online',
        msg: 'Get unlimited customization with Colibri PRO',
        link: top._extendBuilderWPData.try_url,
      },
      popup: {
        option: 'This option is available only in the PRO version.',
        innerpage:
          'Adding predefined blocks to inner pages is available only in the PRO version.',
        component: 'This component is available only in the PRO version.',
        gradient:
          'Customizing gradient settings is available only in the PRO version.',
      },
      infobox: {
        text:
          'Text customization options (font, color, etc) are only available in the PRO version.',
        default: 'More customization options available in the PRO version.',
        icon: 'More color options are available in the PRO version.',
        button: 'More customization options available in the PRO version.',
        menu: 'More menu design options are available in the PRO version.',
      },
      advanced: 'More advanced options are available in Colibri PRO',
      globalTypography: 'Global typography options are available in Colibri PRO',
      partials: {
        msg: 'Creating, deleting and setting the default header or footer are available in Colibri PRO.',
        headerPerPageType: 'Choosing the default header for each type of page is available in Colibri PRO',
        footerPerPageType: 'Choosing the default footer for each type of page is available in Colibri PRO',
      },
      multilanguage: 'Language switcher options are available in Colibri PRO',
      colors: {
        msg: 'Adding and deleting colors of the color scheme are available in Colibri PRO.',
      },
      footerCopyright: 'More options are available in the separate Colibri PRO plugin.',
      footer: {
        msg:
          'Footer text and customization options are available in the PRO version',
      },
      copyright: {
        msg: 'More options are available in the separate Colibri PRO plugin.',
      },
      more: {
        label: 'More options in Colibri PRO \u2192',
        msg: 'More options are available in the separate Colibri PRO plugin.',
        segment: 'More in PRO →',
        segmentShort: 'PRO →',
        short: 'More in PRO →',
        title: 'More options in Colibri PRO',
        background: 'More background options in PRO →',
      },
    },
  },
};

const i18n = new VueI18n({
  locale: 'en',
  messages,
});

export { i18n };
