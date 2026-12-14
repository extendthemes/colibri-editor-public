import axios from 'axios';
import _ from '@/common/utils/lodash';
import store from '@/store/index';
import Vue from 'vue';
import { sanitizeContentCollection } from '@/common/utils/remote-content';

let publicUrl = collectionId => {
  return Vue.$wp.data('content.url') + `${collectionId}.json`;
};

let publicTemplateUrl = templateId => {
  return Vue.$wp.data('content.url') + `templates/${templateId}.json`;
};

let publicQuery = collectionId => {
  return { v: Vue.$wp.data('version') };
};


let loaded = false;
function loadPublicData(types = ['content']) {
  if (loaded) {
    return;
  }
  _.each(types, async key => {
    let response = await axios.get(publicUrl(key), {
      headers: {
        'Content-Encoding': 'gzip',
        'Access-Control-Allow-Origin': '*',
      },
      params: publicQuery(key),
    });

    let value = sanitizeContentCollection(_.get(response, 'data', false));
    if (value) {
      store.dispatch('content/LOAD_COLLECTION', {
        name: key,
        value,
      });
    }
  });

  loaded = true;
}

export { loadPublicData };
