import _ from '@/common/utils/lodash';
import Vue from 'vue';
import store from '@/store';

const defaultDefinition = {
  name: '',
  element: {},
  components: {},
  templates: [],
  styleNs: {},
};

const registeredComponents = {};
const registerComponents = (definitions, { pro }) => {
  _.each(definitions, definition => {
    registerComponent(definition, { pro });
  });
};

const registerComponent = (definition, { pro }) => {

  if (_.isFunction(definition)) {
    definition = definition();
  }

  let merged = _.merge(
    {},
    _.omit(defaultDefinition, 'panels'),
    _.omit(definition, 'panels'),
  );

  let { name, element, templates } = merged;

  if (_.has(registeredComponents, name)) {
    return;
  }

  let insertValue = _.get(element, 'value', { name });
  _.extend(element, {
    element: insertValue,
    id: name,
    pro,
  });

  if (element) {
    store.dispatch('content/ADD_ELEMENT', { element });
  }

  if (templates) {
    store.dispatch('content/ADD_TEMPLATES', { templates });
  }

  _.set(registeredComponents, [name], merged);
};

Object.defineProperty(Vue, '$colibriComponentsData', {
  get() {
    return registeredComponents;
  },
});

export { registerComponent, registerComponents };
