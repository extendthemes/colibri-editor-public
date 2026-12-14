import { colibriCompressValues } from '@/common/utils/compress';

const applyChangesToOption = ({
  value = {},
  pageID = -1,
  newValue = {},
} = {}) => {

  if (_.isArray(value) && _.isEmpty(value)) {
    value = {};
  }

  return {
    options: colibriCompressValues(newValue.options),
    partials: {
      ...value.partials,
      ...colibriCompressValues(newValue.partials),
    },
  };
};

export { applyChangesToOption };
