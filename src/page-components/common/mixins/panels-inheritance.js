import _ from '@/common/utils/lodash';

export default {
  computed: {
    panelLabels() {
      return this.getSetting('panelLabels');
    },
    hideControls() {
      return this.getSetting('hideControls');
    },
    controlOptions() {
      return this.getSetting('controlOptions');
    },
  },
  methods: {
    controlIsHidden(path) {
      return _.get(this.hideControls, path, false);
    },
    getPanelLabel(path, defaultValue) {
      return _.get(this.panelLabels, path, defaultValue);
    },
    getControlOptions(path, defaultValue = null) {
      return _.get(this.controlOptions, path, defaultValue);
    },
  },
};
