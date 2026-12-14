import _ from '@/common/utils/lodash';

let wpRequestChangesetUpdate = callback => {
  let parentApi = parent.wp.customize;
  let reqPromise = parentApi.requestChangesetUpdate.apply(parentApi);
  reqPromise.done(() => {
    if (_.isFunction(callback)) {
      callback(parentApi);
    }
  });

  reqPromise.fail(() => {
    if (_.isFunction(callback)) {
      callback(parentApi);
    }
  });
};

export default wpRequestChangesetUpdate;
