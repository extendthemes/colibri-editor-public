import _ from '@/common/utils/lodash';
import Vue from 'vue';

class InitiationComponent {
  constructor() {
    this.api = window.CP_Customizer.wpApi;
    this.settings = {
      titleId: 'blogname',
      logoImage: 'custom_logo',
    };
    this.init();
  }

  get helper() {
    return Vue.$app.sidebar;
  }

  init() {
    try {
      this.setInitialData();
      this.addWordpressListeners();
    } catch (e) {
    }
  }

  setInitialData() {
    this.setInitialTitle();
    this.setInitialLogo();
  }

  setInitialTitle() {
    let title = this.api.control('blogname').setting.get();
    this.helper.$store.dispatch('ui/updateWordpressTitle', title);
  }

  setInitialLogo() {
    let imageUrl = _.get(
      this.api.control('custom_logo'),
      'params.attachment.url',
      '',
    );
    this.helper.$store.dispatch('ui/updateWordpressLogo', imageUrl);
  }

  addWordpressListeners() {
    let self = this;
    let settingsNames = this.settings;
    let wordpressInsertListener = function (setting) {
      let settingId = setting.id;

      if (settingId === settingsNames.logoImage) {
        self.updateLogoImage(setting);
      }
      if (settingId === settingsNames.titleId) {
        self.updateLogoTitle(setting);
      }
    };
    let wordpressRemoveListener = function (setting) {
    };
    let handleWordpressMenuChanges = function (setting) {
      if (setting() === false) {
        wordpressRemoveListener(setting);
      } else {
        wordpressInsertListener(setting);
      }
    };

    this.api.bind('change', handleWordpressMenuChanges);
  }

  updateLogoImage(setting) {
    let self = this;
    let imageUrl = _.get(
      this.api.control('custom_logo'),
      'params.attachment.url',
      '',
    );
    this.helper.$store.dispatch('ui/updateWordpressLogo', imageUrl);
  }

  updateLogoTitle(setting) {
    let title = setting.get();
    this.helper.$store.dispatch('ui/updateWordpressTitle', title);
  }
}

export const logoInit = () => {
  try {
    new InitiationComponent();
  } catch (e) {
  }
};
