import {
  getStyledComponent,
  getStyledComponentWithBgWrapper,
} from '@/common/node-structure/structure';
import _ from '@/common/utils/lodash';
import ComponentOverlay from '@/page-components/common/ComponentOverlay';
import { getPreviewElementByModelId } from '@/common/utils/dom';
import { getDomNodeUniqueId } from '@/page-components/utils';
import { Shortcode } from '@/common/utils/shortcodes';
import {
  getAppearanceEffectAttributes,
  setAppearanceEffectAttributes,
} from '@/components/sidebar/panels/style/appearance-effect-control';
import Vue from "vue";

function extend(to, _from) {
  for (var key in _from) {
    to[key] = _from[key];
  }
  return to;
}

function toObject(arr) {
  var res = {};
  for (var i = 0; i < arr.length; i++) {
    if (arr[i]) {
      extend(res, arr[i]);
    }
  }
  return res;
}

function combineStyle(style) {
  let combinedStyle = {};

  if (Array.isArray(style)) {
    style.forEach(styleElement => {
      combinedStyle = _.extend(combinedStyle, styleElement);
    });
  }

  if (Array.isArray(style)) {
    style = toObject(style);
  }

  return style;
}

const getStyledComponentForHComponent = (node, name) => {
  let lookFor;
  if (!name) {
    lookFor = { value: '' };
  } else {
    lookFor = { name };
  }

  let styledComponent = getStyledComponent(node, lookFor);

  if (!styledComponent) {
    styledComponent = getStyledComponent(node, { value: '' });
  }

  if (!styledComponent) {
    styledComponent = {};
  }

  return styledComponent;
};

const COMPONENT_TAGS = ['div', 'a', 'span', 'figure', 'img', 'ul', 'li'];

const createAction = ({ name }) => {
  let shortcode = new Shortcode({
    tag: 'colibri_wp_action',
    attrs: {
      named: {
        name,
      },
    },
  }).toString();
  return { start: shortcode, end: '[/colibri_wp_action]' };
};

const createShortcode = ({ name, tag }) => {
  let shortcode = new Shortcode({
    tag,
    attrs: {
      named: {
        name,
      },
    },
  }).toString();
  return { start: shortcode, end: `[/${tag}]` };
};

export default {
  functional: true,
  name: 'h-component',
  props: {
    name: {
      type: [String, Boolean],
      default() {
        return false;
      },
    },
    backgroundWrapper: {
      type: Boolean,
      default: false,
    },
    relative: {
      type: Boolean,
      default: true,
    },
    addClasses: {
      type: Boolean,
      default: true,
    },
    addVisibilityClass: {
      type: Boolean,
      default: false,
    },
    root: {
      type: [String, Boolean, Object],
      default() {
        return null;
      },
    },
    runtimeComponents: {
      type: Array,
      default() {
        return [];
      },
    },
    wpActionName: {
      type: String,
      default() {
        return '';
      },
    },
    layoutWrapper: {
      type: String,
      default: '',
    },
    container: {
      type: Boolean,
      default: undefined,
    },
  },
  render(createElement, context) {
    let { data, children, parent, props } = context;
    let name = _.get(props, 'name', false);
    let root = _.get(props, 'root');

    let addVisibilityClass = _.get(props, 'addVisibilityClass', false);
    let bindsByComponentFct = _.get(parent, 'bindsByComponent', false);
    let bindsByComponent = bindsByComponentFct ? bindsByComponentFct() : {};


    let binded = _.get(bindsByComponent, name, { props: {} });
    if (binded.props) {
      props = { ...props, ...binded.props };
    }

    if (!name && root == null) {
      root = true;
    }
    let isContainer = _.get(props, 'container', !!root);

    let addClasses = _.get(props, 'addClasses', true);

    let runtimeComponents = _.get(props, 'runtimeComponents', []);
    if (runtimeComponents.length) {
      let exportedComponents = [];
      _.each(runtimeComponents, runtimeComponent => {
        let config = _.get(parent.runtimeComponents, runtimeComponent, false);
        if ((config && config.data && !data.remove) || !config) {
          exportedComponents.push(runtimeComponent);
        }
      });
      _.set(data, 'attrs.data-colibri-component', exportedComponents.join(','));
    }

    let styledComponent = getStyledComponentForHComponent(
      parent.model,
      root && name ? '' : name,
    );
    let generatedClasses,
      nodeClasses = [];

    if (!name || root) {
      if (styledComponent && !styledComponent.value) {
        generatedClasses = parent.instanceClasses;
      }
    } else {
      generatedClasses = parent.styledComponentGeneratedClasses(name);
    }

    if (root) {
      nodeClasses = parent.classes;
    }

    if (addClasses) {
      data['class'] = [[data['class']], [nodeClasses, generatedClasses]];
    } else {
      data['class'] = [[data['class']]];
    }

    let style = _.cloneDeep(data['style']);
    style = combineStyle(style);

    data.style = [style];

    _.set(data, 'attrs.v-previewId', parent.modelId);

    if (root) {
      _.set(data, 'attrs.data-colibri-id', parent.modelId);
    }

    let uiNodes = [],
      componentNodes = [];

    let states = _.get(parent.$options, 'settings.states', ['hover']);
    let backgroundWrapper = getStyledComponentWithBgWrapper(parent.model);
    if (
      (backgroundWrapper && backgroundWrapper.name == styledComponent.name) ||
      (!backgroundWrapper && !styledComponent.value)
    ) {
      let backgroundTypes = _.get(
        parent.$options,
        'settings.background.types',
        [],
      );

      componentNodes.push(
        createElement('BackgroundWrapper', {
          props: {
            isPreview: parent.isPreview,
            styleOptionsByMedia: parent.getStyleByMedia() || {},
            modelId: parent.modelId,
            types: backgroundTypes,
            states,
          },
        }),
      );
    }

    if (isContainer) {
      setAppearanceEffectAttributes({
        data,
        isPreview: parent.isPreview,
        vNode: parent,
      });
    }
    if (root || addVisibilityClass) {
      let hide = parent.getProp('hide');
      if (hide) {
        let classHide = [];
        if (hide.desktop) {
          classHide.push('h-hide-lg');
        }
        if (hide.tablet) {
          classHide.push('h-hide-md');
        }
        if (hide.mobile) {
          classHide.push('h-hide-sm');
        }
        data['class'] = data['class'].concat(classHide);
      }
    }

    let disabledUi = _.get(parent, 'disabledUi', false);
    if (root) {
      if (parent.componentRoot == parent && !disabledUi) {
        _.set(data, 'on.contextmenu', function(event) {
          event.preventDefault();
          event.stopImmediatePropagation();
          parent.$store.dispatch('ui/showContextMenu', {
            event,
            id: parent.model.id,
            name: parent.model.name,
            domuuid: getDomNodeUniqueId(parent.$el),
          });
        });
      }

      let nodeAttrs = parent.getProp('attrs');
      if (nodeAttrs) {
        if (
          nodeAttrs.overflowOption &&
          nodeAttrs.overflowOption !== 'visible'
        ) {
          data['class'] = data['class'].concat('h-overflow-hidden');
        }

        if (nodeAttrs.class) {
          data['class'] = data['class'].concat(nodeAttrs.class.split(' '));
        }
      }

      let attrs = parent.getLocalProp('attrs');
      _.each(attrs, (attrValue, attrName) => {
        if (attrName != 'class') {
          _.set(data, ['attrs', attrName], attrValue);
        }
      });

      if (props.relative) {
        data['class'] = data['class'].concat(['position-relative']);
      }
    }

    let overlayComponentName = _.get(
      parent.$options,
      'settings.overlay.component',
      false,
    );

    let addOverlay = overlayComponentName ? name == overlayComponentName : root;

    if (addOverlay) {
      let isPreview = parent && parent.isPreview;

      if (!isPreview) {
        uiNodes.push(createElement(ComponentOverlay));
      }
    }

    if (disabledUi) {
      uiNodes = [];
    }
    let tag = _.get(data, 'attrs.tag', 'div');
    if (COMPONENT_TAGS.indexOf(tag) === -1) {
      tag = 'div';
    }
    _.unset(data, 'attrs.tag');
    _.unset(data, 'attrs.name');
    _.unset(data, 'attrs.root');
    _.unset(data, 'attrs.runtime-components');

    if (!children) {
      children = [];
    }

    let toPrepend = [];
    let toAppend = [];

    let actionName = _.get(props, 'wpActionName', false);
    if (actionName) {
      let actionBefore = createAction(
        { name: 'before_' + actionName },
        context,
      );
      let actionAfter = createAction({ name: 'after_' + actionName }, context);
      toPrepend.push(actionBefore.start);
      toAppend.push(actionAfter.start);
    }

    let layoutWrapper = _.get(props, 'layoutWrapper', false);
    if (layoutWrapper) {
      let shortcode = createShortcode(
        { name: layoutWrapper, tag: 'colibri_layout_wrapper' },
        context,
      );
      toPrepend.push(shortcode.start);
      toAppend.push(shortcode.end);
    }

    if (toPrepend.length) {
      _.set(data, 'attrs.data-colibri-prepend', toPrepend.join(' '));
    }

    if (toAppend.length) {
      _.set(data, 'attrs.data-colibri-append', toAppend.join(' '));
    }

    let vNode = createElement(tag, data, [
      ...uiNodes,
      ...componentNodes,
      ...children,
    ]);
    return vNode;
  },
};
