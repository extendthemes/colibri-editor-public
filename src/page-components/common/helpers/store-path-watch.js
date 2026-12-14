import store from '@/store';

let storePathWatch = ({ path = '', child_path = '', watcher = null }) => {
  if (!window.wp.customize) {
    console.log('upsi');
  }

  if (!path) {
    return;
  }

  store.watch(
    () => {
      return _.get(store.getters, path);
    },
    (value, oldValue) => {
      if (child_path) {
        value = _.get(value, child_path);
        oldValue = _.get(oldValue, child_path);
      }

      if (value !== oldValue) {
        if (_.isFunction(watcher)) {
          watcher(value, oldValue);
        }
      }
    },
  );
};

export { storePathWatch };
