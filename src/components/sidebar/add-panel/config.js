import Vue from 'vue';

const States = {
  COMPONENTS: 'components',
  SECTIONS: 'sections',
};

const Tabs = {
  ADD_SECTIONS: 'add-sections',
  ADD_COMPONENTS: 'add-components',
};

const AddPanelConfig = {
  Tabs,
  States,
};

const AddPanelMixin = {
  computed: {
    addPanelIsOpened() {
      return Vue.$mainStore.getters['ui/showAddPanel'];
    },
  },
  methods: {
    toggleAddPanel() {
      Vue.$mainStore.dispatch('ui/showAddPanel', !this.addPanelIsOpened);
    },

    openAddPanel(settings) {
      this.$nextTick(() => {
        Vue.$mainStore.dispatch('ui/showAddPanel', settings);
      });
    },

    openAddPanelInComponentsState(settings) {
      this.openAddPanel({
        states: {
          [States.SECTIONS]: settings,
        },
        activeTab: Tabs.ADD_COMPONENTS,
      });
    },

    openAddPanelInSectionsState(settings) {
      this.openAddPanel({
        states: {
          [States.SECTIONS]: settings,
        },
        activeTab: Tabs.ADD_SECTIONS,
      });
    },
  },
};

export { AddPanelConfig, AddPanelMixin };
