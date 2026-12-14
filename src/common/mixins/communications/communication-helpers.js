import _ from '@/common/utils/lodash';

export const getCombinedPaths = function() {
  return _.compact(arguments, _.identity).join('.');
};


export const getCombinedPathsAndValue = function(
  path,
  value,
  childValueHasPath = false,
) {
  let actualPath = path;
  let actualValue = value;
  if (childValueHasPath) {
    actualPath = getCombinedPaths(path, value.path);
    actualValue = value.value;
  }
  return {
    value: actualValue,
    path: actualPath,
  };
};

const defaultConfig = {
  emitEventName: 'change',
};

export const setValue = function(
  path,
  value,
  childValueHasPath = false,
  config = {},
) {


  let currentConfig = _.merge({}, defaultConfig, config);

  let combinedPathsAndValue = getCombinedPathsAndValue(
    path,
    value,
    childValueHasPath,
  );

  let actualPath = combinedPathsAndValue.path;
  let actualValue = combinedPathsAndValue.value;

  let emitConfig = {
    path: actualPath,
    value: actualValue,
  };

  emitConfig = getCombinedOptions(value, currentConfig, emitConfig);

  this.$emit(currentConfig.emitEventName, emitConfig);
};

const getCombinedOptions = function(childValue, currentConfig, emitConfig) {
  let childOptions = _.get(childValue, 'options', {});

  let emitOptions = _.merge({}, childOptions, currentConfig.options);

  if (!_.isEmpty(emitOptions)) {
    emitConfig.options = emitOptions;
  }

  return emitConfig;
};

export const handleReset = function(path, config = {}) {
  let resetConfig = {
    options: {
      unset: true,
    },
  };
  let combinedConfig = _.merge({}, resetConfig, config);
  this.setValue(path, null, false, combinedConfig);
};
