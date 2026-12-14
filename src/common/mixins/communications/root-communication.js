import { setValue, handleReset } from './communication-helpers';
import _ from '@/common/utils/lodash';

var RootCommunication = {
  methods: {
    setValue,
    getValue(path, obj) {
      let val = _.get(obj ? obj : this.val, path);
      return val;
    },
    handleReset,
  },
};

export default RootCommunication;
