import {
  denormalizeComponents,
  normalizeStyle,
} from '@/common/node-structure/utils/normalize';
import { mediasById } from '@/common/node-structure/medias';
import _ from '@/common/utils/lodash';
import { structure } from '@/common/node-structure/structure';

const mergeProps = function(node) {
  let defaultProps = structure.getDefaultProps(node);
  let nodeProps = structure.getNodeProps(node);
  let result = defaultProps;

  _.each(nodeProps, (propsObj, name) => {
    let props = _.mergeNoArrays({}, defaultProps[name], propsObj);

    let medias = _.get(props, 'media', {});
    _.unset(props, 'media');

    let merged = {
      ...props,
    };

    let defaultMedia = props;

    Object.keys(mediasById).forEach(mediaName => {
      if (mediaName != 'desktop') {
        _.set(
          merged,
          ['media', mediaName],
          _.mergeNoArrays({}, defaultMedia, medias[mediaName]),
        );
      }
    });

    result[name] = merged;
  });
  return result;
};

const mergeStyle = function(node, { states, statesByComponent }) {
  let defaultStyle = structure.getDefaultStyle(node);
  let nodeStyle = structure.getNodeStyle(node);

  let result = defaultStyle;


  _.each(defaultStyle, (defaultStyleObj, name) => {
    let style = _.mergeNoArrays(
      {},
      defaultStyleObj,
      _.get(nodeStyle, name, {}),
    );

    if (_.isEmpty(style)) {
      return style;
    }

    let styledComponents = normalizeStyle(style, { skipClone: true });
    let mergeStyledComponents = mergeNormalizedComponents(styledComponents, {
      states,
      statesByComponent,
    });

    let mergedStyle = denormalizeComponents(mergeStyledComponents);
    result[name] = mergedStyle;
  });

  return result;
};

const mergeNormalizedComponents = function(
  style,
  { states, statesByComponent },
) {
  let merged = {};
  Object.keys(style).forEach(componentName => {
    let componentStates = _.get(statesByComponent, componentName, states);
    if (componentName == 'default') {
      componentStates = states;
    }


    merged[componentName] = mergeNormalizedStyle(style[componentName], {
      states: componentStates,
    });
  });
  return merged;
};

const mergeNormalizedStyle = function(style, { states }) {
  let merged = {};
  addState(style, 'normal', merged);
  _.each(states, stateId => {
    if (stateId != 'normal') {
      addState(style, stateId, merged);
    }
  });
  return merged;
};

const addState = (normalizedStyle, state, merged = {}) => {
  let isNormal = state == 'normal';
  let desktopNormalStyle = isNormal
    ? {}
    : _.get(normalizedStyle, 'desktop.normal');

  let desktopStateStyle = _.get(normalizedStyle, 'desktop.' + state);
  _.set(
    merged,
    'desktop.' + state,
    _.merge({}, desktopNormalStyle, desktopStateStyle),
  );

  Object.keys(normalizedStyle).forEach(mediaName => {
    if (mediaName == 'desktop') {
      return;
    }

    let deviceNormalMergedStyle = isNormal
      ? {}
      : _.get(merged, mediaName + '.normal');

    let statePath = mediaName + '.' + state;
    let deviceStateStyle = _.get(normalizedStyle, statePath, {});

    _.set(
      merged,
      statePath,
      _.merge(
        {},
        desktopNormalStyle,
        deviceNormalMergedStyle,
        desktopStateStyle,
        deviceStateStyle,
      ),
    );
  });
};

export {
  mergeNormalizedComponents,
  mergeNormalizedStyle,
  mergeStyle,
  mergeProps,
};
