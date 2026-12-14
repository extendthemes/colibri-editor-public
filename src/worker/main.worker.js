import { applyChangesToOption } from '@/worker/option';
import { ColibriHistory } from '@/worker/history';

let stack = new ColibriHistory();

let groups = {
  stack,
  utils: {
    exportToOption: options => {
      return applyChangesToOption(options);
    },
  },
};

self.addEventListener('message', event => {
  let data = event.data;
  let id = data.id;
  let result = {};
  if (data.action) {
    let group = data.action.split('.')[0];
    let fct = _.get(groups, data.action, null);
    if (fct) {
      result = fct.apply(groups[group], data.args);
    }
    self.postMessage({
      id,
      result,
    });
  }
});
