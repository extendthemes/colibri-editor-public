import _ from '@/common/utils/lodash';
import store from '@/store/index';

const storeMutationTriggers = [
  {
    store: 'page',
    skipValues: [
      'INIT_CONTENT',
      'RESERVE_ID',
      'SET_SELECTED_NODE',
      'SET_HOVERED_NODE',
      'SET_CONTENT_NODES',
      'ACTIVE_OVERLAYS',
      'BACK_TO_GENERAL_SETTINGS_PANEL',
      'MARK_NODES',
      'LOAD_PAGES',
      'invalidateNodesList',
      'updateMeta',
    ],
  },


  {
    store: 'sheet',
    skipValues: [
      'REFRESH',
      'LOAD',
      'REMOVE_PARTIALS',
      'UPDATE_CSS',
      'RESERVE_ID',
    ],
  },

  {
    store: 'site',
    values: [
      'REPLACE_THEME_COLORS',
      'UPDATE_THEME_COLOR',
      'SET_THEME_GLOBAL',
      'ADD_DUMMY_CHANGE',
      'CREATE_THEME_LOCATION',
    ],
  },
];

const subscribeToStore = callback => {
  store.subscribe((mutation, state) => {
    if (_.get(mutation, 'options.silent')) {
      return;
    }
    _.each(storeMutationTriggers, mutationTrigger => {
      if (!mutationTrigger.storeRegex) {
        mutationTrigger.storeRegex = new RegExp(`${mutationTrigger.store}\\/`);
      }

      if (!mutationTrigger.valuesRegex && mutationTrigger.values) {
        mutationTrigger.valuesRegex = new RegExp(
          `${mutationTrigger.values.join('|')}`,
        );
      }

      if (!mutationTrigger.skippedValuesRegex && mutationTrigger.skipValues) {
        mutationTrigger.skippedValuesRegex = new RegExp(
          `${mutationTrigger.skipValues.join('|')}`,
        );
      }

      if (mutation.type.match(mutationTrigger.storeRegex)) {
        if (
          mutationTrigger.skippedValuesRegex &&
          mutation.type.match(mutationTrigger.skippedValuesRegex)
        ) {
          return;
        }

        if (
          mutationTrigger.valuesRegex &&
          !mutation.type.match(mutationTrigger.valuesRegex)
        ) {
          return;
        }
        callback(mutation, state);
      }
    });
  });
};

export { subscribeToStore };
