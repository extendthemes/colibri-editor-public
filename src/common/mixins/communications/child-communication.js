import { setValue, handleReset } from './communication-helpers';
import _ from '@/common/utils/lodash';

var ChildCommunication = {
  methods: {
    setValue,
    getValue(path, defaultValue) {
      return _.get(this.value, path, defaultValue);
    },
    handleReset,
  },
};

export default ChildCommunication;
