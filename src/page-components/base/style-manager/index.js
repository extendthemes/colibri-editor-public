import styleGroups from '@/common/node-structure/styles';
import { states, statesById } from '@/common/node-structure/states';
import { evaluate } from '@/common/string-variables';
import { normalizeStyle, walkStyle } from '@/common/node-structure/utils';
import cssobj_core from 'cssobj-core';
import cssobj_plugin_post_cssom from 'cssobj-plugin-cssom';

import pluginGenCSS from '@/common/libraries/cssobj/cssobj-plugin-gencss';
import { cleanCss } from '@/common/node-structure/utils/style';
import { mediasById } from '@/common/node-structure/medias';
import { evaluateStringTemplate } from 'string-template-parser';
import _ from '@/common/utils/lodash';

function cssobj(obj, config, state) {
  config = config || {};

  var local = config.local;
  config.local = !local
    ? { space: '' }
    : local && typeof local === 'object'
      ? local
      : {};

  if (config.cssom) {
    config.plugins = [].concat(
      config.plugins || [],
      cssobj_plugin_post_cssom(config.cssom),
    );
  }

  return cssobj_core(config)(obj, state);
}

let localPrefixSelectorsByType = {
  local: '#colibri',
  dynamic: '.site',
};

class StyleParser {
  constructor() {
    this.groups = {};

    for (let name in styleGroups) {
      let group = styleGroups[name];
      this.addGroup(group.name, group.parser);
    }
  }

  addGroup(name, transformFct) {
    this.groups[name] = transformFct;
  }

  evaluate(value) {
    if (_.isString(value)) {
      return evaluate(value);
    }

    _.each(value, (val, name) => {
      value[name] = this.evaluate(val);
    });

    return value;
  }

  transform(obj, options, skipNormal = false) {
    if (!obj) {
      return;
    }
    let css = {};

    for (let prop in obj) {
      if (this.groups[prop]) {
        if (_.isString(obj[prop])) {
          css = _.merge(css, this.evaluate({ [prop]: obj[prop] }));
        } else {
          let newProps = _.bind(this.groups[prop], this)(obj[prop], options);
          newProps = this.evaluate(newProps);
          css = _.merge(css, newProps);
        }
      } else {
        if (!skipNormal) {
          css[prop] = this.evaluate(obj[prop]);
        }
      }
    }
    return css;
  }
}

let componentSheet = cssobj(
  {},
  {
    local: false,
    plugins: [pluginGenCSS()],
  },
);

class StyleManager {
  constructor(options) {
    let sheets = {};
    let medias = _.get(options, 'medias', {});
    let render = _.get(options, 'render', true);

    let insertAfter = document.getElementById('dev-css');

    let globalStyle = _.merge({}, options.globalStyles);

    let rulesBySheet = {};

    let parts = ['global', 'content', 'dynamic'];

    Object.keys(medias).forEach(media => {
      rulesBySheet[media] = {};

      sheets[media] = {};

      parts.forEach(part => {
        rulesBySheet[media][part] = {};

        let query = medias[media].query;
        let cssObjOptions = {
          local: false,
          plugins: [pluginGenCSS()],
        };

        if (render) {
          let styleId = media + '-' + part;
          let style = document.createElement('style');
          style.setAttribute('id', styleId);

          if (insertAfter) {
            insertAfter.parentNode.insertBefore(style, insertAfter);
          } else {
            document.head.appendChild(style);
          }

          cssObjOptions.cssom = { id: styleId, append: true };
        }

        let obj = cssobj({}, cssObjOptions);

        if (query && render) {
          obj.cssdom.setAttribute('media', query.replace('@media ', ''));
        }

        sheets[media][part] = obj;
      });
    });

    _.set(rulesBySheet, ['desktop', 'global', 'ref-components'], globalStyle);

    sheets['desktop']['global'].update(globalStyle);

    this.sheets = sheets;
    this.rulesBySheet = rulesBySheet;
    this.medias = medias;
    this.parser = new StyleParser(options.styleGroups);

    this.changedRules = {};
    this.updateRulesNow = this.updateRules;
    this.updateRules = _.debounce(this.updateRules, 10);
    this.updateRulesLong = _.debounce(this.updateRules, 500);
  }

  get sheets() {
    return this._sheets;
  }

  set sheets(value) {
    this._sheets = value;
  }

  getStateSelector(state, { forceStateSelector, statesOverrides }) {
    let selector = _.get(
      statesById,
      state + (forceStateSelector ? '.previewSelector' : '.selector'),
      '',
    );

    if (statesOverrides && !_.isUndefined(statesOverrides[state])) {
      selector = _.get(
        statesOverrides,
        state + (forceStateSelector ? '.previewSelector' : '.selector'),
        '',
      );
    }

    return selector;
  }

  getComponentData(component, { styledComponents }) {
    let searchFor = {
      name: component,
    };

    if (component === 'default' || !component) {
      searchFor = {
        value: '',
      };
    }
    return _.find(styledComponents, searchFor);
  }

  getComponentSelector(component, { styledComponents }) {
    let descendantData = this.getComponentData(component, { styledComponents });
    if (descendantData && descendantData.selector) {
      return descendantData.selector;
    } else {
      if (component == 'default') {
        return '';
      }
      return false;
    }
  }

  setStateJss(
    jss,
    style,
    {
      componentSelector,
      state,
      forceStateSelector,
      media,
      selectorComposer,
      statesOverrides,
    },
  ) {
    let { newSelector, stateSelector } = this.getSelectors({
      componentSelector,
      state,
      forceStateSelector,
      statesOverrides,
    });

    let path = _.reject(
      [media].concat(selectorComposer({ stateSelector, newSelector })),
      _.isEmpty,
    );

    let old = _.get(jss, path);
    _.set(jss, path, _.merge(old, style));

    return jss;
  }

  getSelectors({
    componentSelector,
    state,
    forceStateSelector,
    media,
    statesOverrides,
  }) {
    let stateSelector = this.getStateSelector(state, {
      forceStateSelector,
      statesOverrides,
    });
    var newSelector = componentSelector;

    if (_.isFunction(componentSelector)) {
      newSelector = evaluateStringTemplate(componentSelector(state), {
        state: stateSelector,
      });
      stateSelector = '';
    }

    if (newSelector) {
      newSelector = '& ' + newSelector;
    }

    if (stateSelector) {
      stateSelector = '&' + stateSelector;
    }

    return { stateSelector, newSelector };
  }

  getComponentJss(
    userStyle,
    {
      styledComponents,
      node,
      forceStateSelector = true,
      htmlSupport,
      stateHolder = false,
      selectorFct = false,
      selector,
    },
  ) {
    let allowedComponents = ['default'].concat(
      _.map(styledComponents, 'value'),
    );
    let normalized = normalizeStyle(userStyle, {
      allowedComponents,
    });
    let jss = {};
    let normalTransformedStyle = {};

    walkStyle(normalized, ({ component, media, state, style }) => {
      if (_.isEmpty(style)) {
        return;
      }

      let componentSelector = this.getComponentSelector(component, {
        styledComponents,
      });


      if (componentSelector === false) {
        return;
      }

      let statePrefix = [];

      let styledComponent = this.getComponentData(stateHolder, {
        styledComponents,
      });

      if (stateHolder && selectorFct && state !== 'normal') {
        statePrefix = statePrefix.concat(
          selectorFct({ descendantName: _.get(styledComponent, 'value', '') }),
        );
      }

      let transformedStyle = this.parser.transform(_.omit(style, 'ancestor'), {
        styledComponent: component,
        node,
        htmlSupport,
      });

      if (state === 'normal') {
        normalTransformedStyle = transformedStyle;
      } else {
        if (state === 'hover' || state === 'focus') {
          transformedStyle = _.differenceObj(
            transformedStyle,
            normalTransformedStyle,
          );
        }
      }

      let selectorComposer = ({ stateSelector, newSelector }) => {
        if (statePrefix.length) {
          return statePrefix
            .concat([newSelector, stateSelector])
            .concat(selector);
        } else {
          return [selector].concat([newSelector, stateSelector]);
        }
      };

      let statesOverrides = _.get(styledComponent, 'statesOverrides');

      this.setStateJss(jss, transformedStyle, {
        media,
        state,
        componentSelector,
        forceStateSelector,
        selectorComposer,
        statesOverrides,
      });

      if (state === 'hover' || state === 'focus') {
        this.setStateJss(jss, transformedStyle, {
          media,
          state,
          componentSelector,
          forceStateSelector: false,
          selectorComposer,
          statesOverrides,
        });
      }
    });

    return jss;
  }

  resetComponentRules(options) {
    let selector = options.selector;
    let { node = { type: 'content' } } = options;
    let styleRef = 'ref-' + (node.styleRef || selector);
    let styleType = _.get(
      options,
      'styleType',
      node.type != 'global' ? 'content' : 'global',
    );

    for (let media in mediasById) {
      let path = _.filter([media, styleType, styleRef, selector], _.identity);
      _.unset(this.rulesBySheet, path);
      _.set(this.changedRules, [media, styleType], true);
    }
  }

  addComponentRules(style, options, long = false) {
    let selector = options.selector;
    let { node = { type: 'content' } } = options;

    let styleType = _.get(
      options,
      'styleType',
      node.type != 'global' ? 'content' : 'global',
    );

    let styleRef =
      'ref-' +
      (node.styleRef || selector) ;

    let rulesByMedia = this.getComponentJss(style, options);


    for (let media in mediasById) {
      let selectors = rulesByMedia[media];
      for (let selector in selectors) {
        let path = [media, styleType, styleRef, selector];
        if (selectors[selector]) {
          let val = _.get(this.rulesBySheet, path, {});
          _.merge(val, selectors[selector] || {});
          _.set(this.rulesBySheet, path, val);
        }
      }
      _.set(this.changedRules, [media, styleType], true);
    }

    if (long) {
      this.updateRulesLong();
    } else {
      this.updateRules();
    }
  }

  parseRule({
    rule,
    sharedRulesById,
    localRulesById,
    device,
    id,
    prefix = '#colibri',
  }) {
    if (rule) {
      let newRule = _.cloneDeep(rule);
      let localRules = {};
      let localId = '';
      let localRuleType = 'local';
      let localIdPartialId = '';
      _.each(newRule, (states, ruleName) => {
        newRule[ruleName] = _.transform(
          states,
          (result, state, stateName) => {
            if (!stateName.match(/_h_state_hover/)) {
              result[stateName] = state;
            } else {
              let parts = stateName.split(',');
              parts = _.reject(parts, part => {
                return part.match(/_h_state_hover/);
              });
              if (parts.length) {
                result[parts.join(',')] = state;
              }
            }
          },
          {},
        );

        let match = ruleName.match(/(local|dynamic)-(\d+)-([^-]+|$)/);

        if (match) {
          localRuleType = match[1];
          localIdPartialId = match[2];
          localId = match[1] + '-' + match[2] + '-' + match[3];
          _.set(
            localRules,
            [localIdPartialId, localId, localRuleType, ruleName],
            newRule[ruleName],
          );
          delete newRule[ruleName];
        }
      });

      _.each(localRules, (partialLocalRules, partialId) => {
        _.each(partialLocalRules, (localRules, localId) => {
          _.each(localRules, (localRulesByType, localRuleType) => {
            let localCss;
            localCss = componentSheet.update({
              [localPrefixSelectorsByType[localRuleType]]: localRulesByType,
            });
            _.set(
              localRulesById,
              [partialId + '', localId + '', device],
              cleanCss(localCss.css),
            );
            componentSheet.update({});
          });
        });
      });

      let finalRule = {};
      if (prefix) {
        finalRule[prefix] = newRule;
      } else {
        finalRule = newRule;
      }
      let css = componentSheet.update(finalRule);
      let existingCss = _.get(sharedRulesById, [id + '', device], '');
      _.set(
        sharedRulesById,
        [id + '', device],
        existingCss + cleanCss(css.css),
      );
      componentSheet.update({});
    }
  }

  getDeviceDiff(desktop, current) {
    return _.differenceObj(desktop, current);
  }

  getCssById(ids) {
    let sharedRulesById = {};
    let localRulesById = {};
    _.each(ids, id => {
      let desktopRules = {};
      Object.keys(this.medias).forEach(device => {
        _.each(['dynamic', 'content'], type => {
          let rule = _.get(this.rulesBySheet, [device, type, 'ref-' + id], {});


          if (device == 'desktop') {
            _.set(desktopRules, [type], rule);
          } else {
            rule = this.getDeviceDiff(rule, desktopRules[type]);
          }

          let prefix = type == 'dynamic' ? null : '#colibri';
          this.parseRule({
            sharedRulesById,
            localRulesById,
            device,
            rule,
            id,
            prefix,
          });
        });
      });
    });

    return { sharedRulesById, localRulesById };
  }

  disableTransitions(callback) {
    try {
      document.body.classList.add('h-ui-disable-transitions');
    } catch (e) {}
    try {
      callback(() => {
        try {
          document.body.classList.remove('h-ui-disable-transitions');
        } catch (e) {}
      });
    } catch (e) {
      try {
        document.body.classList.remove('h-ui-disable-transitions');
      } catch (e) {}
    }
  }

  forceUpdate() {
    this.disableTransitions(resolve => {
      this.updateRules();
      if (this.updateRules && this.updateRules.flush) {
        this.updateRules.flush();
      }
      _.delay(resolve, 100);
    });
  }

  updateRules() {
    this.disableTransitions(resolve => {
      _.forEach(this.changedRules, (types, media) => {
        _.forEach(types, (val, typeName) => {
          let sheet = this.sheets[media][typeName];
          let rules = {};

          _.forEach(this.rulesBySheet[media][typeName], (val, styleRef) => {
            if (typeName != 'global' && typeName != 'dynamic') {
              _.merge(rules, { '#colibri': val });
            } else {
              _.merge(rules, val);
            }
          });

          sheet.update(rules);
        });
      });
      _.delay(resolve, 100);
    });
    this.changedRules = {};
  }

  css() {
    let sheets = this.sheets;
    let areas = ['global'];

    var cssByArea = {};
    areas.forEach(areaName => {
      cssByArea[areaName] = '';

      Object.keys(this.medias).forEach(device => {
        let sheet = sheets[device][areaName];
        let media = this.medias[device];
        let css = '';

        if (sheet.css) {
          if (media.query) {
            css += media.query + '{\r\n';
            css += '' + sheet.css + '\r\n';
            css += '}\n';
          } else {
            css += '' + sheet.css + '\r\n';
          }
        }

        css = cleanCss(css);

        cssByArea[areaName] += '\r\n' + css;
      });
    });

    return cssByArea;
  }
}

let Manager = {};

Manager.install = function(Vue, options) {
  let manager = new StyleManager(options);

  Object.defineProperty(Vue, '$styleManager', {
    get() {
      return manager;
    },
  });

  Object.defineProperty(Vue.prototype, '$styleManager', {
    get() {
      return manager;
    },
  });
};

export default Manager;
