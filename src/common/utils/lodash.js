import cleanDeep from 'clean-deep';
import lodash from 'lodash';
import deepdash from 'deepdash-es';

const checkIfPathValueIsArrayElement = function(value, path) {
  let match1 = null;
  let match2 = null;
  let pathValueIsArrayElement = false;
  match1 = /(.*)(\[(\d+)\]$)/g.exec(path);

  match2 = /(.*)(\.(\d+)$)/g.exec(path);

  let elementParentPath = null;
  let index = null;
  let elementParent = null;
  if (match1) {
    elementParentPath = match1[1];
    index = match1[3];
    elementParent = _.get(value, elementParentPath);
    if (Array.isArray(elementParent)) {
      pathValueIsArrayElement = true;
    }
  }
  if (match2) {
    elementParentPath = match2[1];
    index = match2[3];
    elementParent = _.get(value, elementParentPath);
    if (Array.isArray(elementParent)) {
      pathValueIsArrayElement = true;
    }
  }
  return {
    pathValueIsArrayElement,
    index,
    elementParent,
  };
};
let _ = lodash;

_.pascalCase = _.flow(
  _.camelCase,
  _.upperFirst,
);

const unsetArraySafe = (value, path) => {
  const {
    pathValueIsArrayElement,
    index,
    elementParent,
  } = checkIfPathValueIsArrayElement(value, path);

  if (pathValueIsArrayElement) {
    elementParent.splice(index, 1);
  } else {
    _.unset(value, path);
  }
};

const mergeNoArrays = (...args) => {
  return _.mergeWith.apply(null, [
    ...args,
    function(dest, src) {
      if (_.isArray(src)) {
        return src;
      }

      if (_.isArray(dest)) {
        return dest;
      }

      return;
    },
  ]);
};

_.unsetArraySafe = unsetArraySafe;
_.mergeNoArrays = mergeNoArrays;
_.cleanDeep = (obj, options = {}) => {
  return cleanDeep(
    obj,
    _.merge(
      {
        emptyArrays: true,
        emptyObjects: false,
        emptyStrings: false,
        nullValues: false,
        undefinedValues: false,
      },
      options,
    ),
  );
};

_.differenceObj = (object, base) => {
  function changes(object, base) {
    return _.transform(object, function(result, value, key) {
      if (!_.isEqual(value, base[key])) {
        result[key] =
          _.isObject(value) && _.isObject(base[key])
            ? changes(value, base[key])
            : value;
      }
    });
  }
  return changes(object, base);
};

_.freeze = value => {
  if (!top.skip) {
    Object.freeze(value);
  }
  return value;
};

_ = deepdash(_);
export default _;
export { _ };
