import _ from '@/common/utils/lodash';
import Vue from 'vue';
import store from '@/store/index';

const ModuleName = 'attachments';

const StoreModuleAttachments = {
  NAME: ModuleName,
  Actions: {
    ADD: `${ModuleName}/ADD`,
  },
  Getters: {
    attachments: `${ModuleName}/attachments`,
  },
};

let attachments = {};
let attachmentsQueue = [];

const enqueueImage = id => {
  if (parseInt(id) >= 0 && !attachments[id]) {
    attachmentsQueue = _.union(attachmentsQueue, [id]);
    loadImageDetails();
  }
};

const loadImageDetails = _.debounce(() => {
  if (attachmentsQueue.length) {
    attachmentsQueue = _.uniq(attachmentsQueue);
    Vue.$service.rest
      .get(`/wp/v2/media`, { include: attachmentsQueue.join(',') })
      .done(data => {
        let loaded = [];
        _.each(data, media => {
          attachments[media.id] = media.media_details;
          loaded.push(media.id);
        });

        store.dispatch(StoreModuleAttachments.Actions.ADD, { attachments });
        attachmentsQueue = _.difference(attachmentsQueue, loaded);
      })
      .fail(e => {
        console.error(e);
      });
  }
}, 1000);

store.registerModule(StoreModuleAttachments.NAME, {
  namespaced: true,
  state: {
    attachments: {},
  },
  actions: {
    ADD: ({ commit, dispatch, getters }, { attachments }) => {
      commit('ADD', attachments);
    },
  },
  mutations: {
    ADD(state, attachments) {
      state.attachments = attachments;
    },
  },
  getters: {
    attachments(state) {
      return state.attachments;
    },
  },
});

export { enqueueImage, StoreModuleAttachments };
