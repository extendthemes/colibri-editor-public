import _ from '@/common/utils/lodash';
import Vue from 'vue';

const resolvedComponents = {};

const getComponentClass = name => {
  let componentName = _.upperFirst(_.camelCase(name));
  let component = _.get(Vue.$colibriResolvedComponents, [componentName], {});
  return component;
};

const resolveComponent = (name, definition) => {
  _.set(
    resolvedComponents,
    [name, 'settings'],
    _.get(definition, 'settings', {}),
  );
};

export { resolvedComponents, resolveComponent, getComponentClass };
