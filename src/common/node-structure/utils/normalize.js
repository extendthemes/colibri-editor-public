import _ from '@/common/utils/lodash';
import walkStyle from '@/common/node-structure/utils/walk-style';
import { mediasById } from '@/common/node-structure/medias';
import { statesById } from '@/common/node-structure/states';
import { structure } from '@/common/node-structure/structure';

const normalizedStyle = () => {
  return {};
};

const normalizedStates = () => {
  let normalized = {};
  Object.keys(statesById).forEach(stateId => {
    normalized[stateId] = normalizedStyle();
  });
  return normalized;
};

const normalizeMedias = () => {
  let normalized = {};
  _.each(mediasById, (media, mediaId) => {
    normalized[mediaId] = {};
  });
  return normalized;
};

const normalizedDefault = () => {
  let normalized = {};
  Object.keys(mediasById).forEach(mediaId => {
    normalized[mediaId] = normalizedStates();
  });
  return normalized;
};

const extractProperty = function(style, property, newName, defaultValue = {}) {
  let descendents = _.get(style, property, defaultValue);
  let defaultDesc = _.clone(style);
  _.unset(defaultDesc, property);
  _.set(descendents, newName, defaultDesc);
  return descendents;
};

const getComponents = function(style) {
  let comp = extractProperty(style, 'descendants', 'default');
  return comp;
};

const getStates = function(style) {
  let states = extractProperty(style, 'states', 'normal');
  return states;
};

const getMedias = function(style) {
  let medias = extractProperty(style, 'media', 'desktop');
  return medias;
};

const normalizeProps = function(props) {
  return getMedias(props);
};

const denormalizeProps = function(props) {
  let medias = _.cloneDeep(props);
  _.unset(medias, 'desktop');
  return {
    media: {
      ...medias,
    },
    ...props.desktop,
  };
};


let normalizeStyle = function(
  style,
  {
    comply,
    allowedComponents = false,
    skipEmpty = false,
    skipClone = false,
  } = {},
) {
  if (!skipClone) {
    style = _.cloneDeep(style);
  }

  if (comply) {
    style = comply(style);
  }

  let components = getComponents(style);

  if (allowedComponents) {
    components = _.pick(components, allowedComponents);
  }

  let normalizedComponents = {};
  Object.keys(components).forEach(componentName => {
    let component = components[componentName];
    let normalized = skipEmpty ? {} : normalizedDefault();

    let states = getStates(component);

    Object.keys(states).forEach(stateName => {
      let medias = getMedias(states[stateName]);

      Object.keys(medias).forEach(mediaName => {
        _.set(normalized, mediaName + '.' + stateName, medias[mediaName]);
      });
    });

    normalizedComponents[componentName] = normalized;
  });


  return normalizedComponents;
};

let denormalizeComponents = function(normalizedComponents) {
  let componentStates = {};
  walkStyle(normalizedComponents, ({ component, media, state, style }) => {
    let path = [component, 'states', state, 'media', media];

    if (media == 'desktop') {
      if (state == 'normal') {
        path = [component];
      } else {
        path = [component, 'states', state];
      }
    } else {
      if (state == 'normal') {
        path = [component, 'media', media];
      }
    }

    let oldVal = _.get(componentStates, path);
    _.set(componentStates, path, _.merge({}, oldVal, style));
  });


  return {
    ...componentStates.default,
    descendants: {
      ..._.omit(componentStates, 'default'),
    },
  };
};

export {
  normalizeStyle,
  normalizeProps,
  denormalizeProps,
  denormalizeComponents,
  normalizedDefault,
};
