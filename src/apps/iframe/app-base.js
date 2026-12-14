import _ from '@/common/utils/lodash';
import { extractPartialFromRuleName } from '@/common/node-structure/utils/style';
import { mediasById } from '@/common/node-structure/medias';
import { removeEmpty } from '@/common/utils';
import { cleanNode, structure } from '@/common/node-structure/structure';
import store from '@/store';
import { preparePages } from '@/store/utils';
import Vue from 'vue';
import {
  applyJsonTransforms,
  replaceColibriImages,
  replaceTagsWithUrls,
} from '@/common/utils/nodes';
import { ColibriOptionsIds } from '@/apps/config';
import { prepareInitData } from '@/common/utils/init';

class ColibriAppBase extends Vue {
  constructor({ store } = {}) {
    super();
    this.store = store;
  }

  data(path, defaultValue = false) {
    return _.get(
      top,
      ['_extendBuilderWPData'].concat(path.split('.')),
      defaultValue,
    );
  }

  get renderCssOnCreated() {
    return false;
  }

  get saveRenderer() {
    return {
      html: () => {},
    };
  }

  async html(parts, clone = true) {
    let result = await this.saveRenderer.html(
      clone ? _.cloneDeep(parts) : parts,
    );
    return result;
  }

  generatePartialMeta() {}

  loadPages(data) {
    let preparedData = prepareInitData({ data });
    let { pages } = preparedData;
    let rules = store.getters['sheet.rules'];
    let preparedPages = _.cloneDeep(preparePages(pages, { rules }));
    store.dispatch('page/LOAD_PAGES', { pages: preparedPages });
  }
  load(data) {
    let themeOption = _.get(data, 'options.theme', false);
    let rules = _.get(data, `options.${ColibriOptionsIds.RULES}`, false);
    if (_.isString(rules)) {
      rules = JSON.parse(rules);
    }

    if (rules) {
      store.dispatch('sheet/INIT', {
        rules,
      });
    }

    if (data.pages) {
      data.pages = _.cloneDeep(preparePages(data.pages, { rules }));
    }

    store.dispatch('load', data);

    let partials = _.get(themeOption, 'defaults.partials', false);
    if (partials) {
      store.dispatch('partials/INIT_PARTIALS', {
        defaults: partials,
      });
    }

    store.dispatch('sheet/REFRESH');
  }

  css() {
    return this.styleManager.css();
  }

  getCssById(ids) {
    return this.styleManager.getCssById(ids);
  }

  getPartialsRoots(partials) {
    let partialsRoots = [];
    _.each(partials, partial => {
      partialsRoots.push(partial.json);
    });
    return partialsRoots;
  }

  usedRulesById(partials) {
    return [];
  }
  async export({ json = true, html = true, css = true } = {}) {
    let store = this.store;
    let partials = store.getters['page/activePagePartials'];

    if (html) {
      let partialsRoots = this.getPartialsRoots(partials);
      await replaceColibriImages({
        nodes: partialsRoots,
        rules: store.getters['sheet/byId'],
      });
    }

    partials = _.cloneDeep(partials);

    const usedRulesById = this.usedRulesById(partials);
    let nodesByArea = {};
    _.each(partials, (item, type) => {
      nodesByArea[type] = _.get(item, 'json', {});
    });

    let partialsHtml = await (html
      ? this.html(nodesByArea )
      : {});


    let partialsCss = css ? this.css() : {};

    let data = store.getters['site/export'];
    if (css) {
      let styleRefs = store.getters['page/styleRefs'];
      let { sharedRulesById: cssById, localRulesById } = this.getCssById(
        styleRefs,
      );

      store.dispatch('sheet/UPDATE_CSS', { cssById });

      let activePagePartials = _.keyBy(
        store.getters['page/activePagePartialsIds'],
        val => {
          return val;
        },
      );

      const updateCssById = savedCssById => {
        let rulesById = store.getters['sheet/exportCss'];
        savedCssById = _.omit(savedCssById, Object.keys(rulesById));

        _.each(savedCssById, (item, id) => {
          let partial = extractPartialFromRuleName(id);
          if (partial !== false && _.has(activePagePartials, partial)) {
            delete savedCssById[id];
          }
        });

        savedCssById = _.merge(savedCssById, rulesById);
        return savedCssById;
      };

      let cssByIdPath = `options.${ColibriOptionsIds.CSS_BY_RULE_ID}`;
      let newCssById = updateCssById(_.get(data, cssByIdPath, {}));
      if (usedRulesById && _.size(usedRulesById) > 0) {
        newCssById = _.pick(newCssById, Object.keys(usedRulesById));
      }
      _.set(data, cssByIdPath, newCssById);

      let cssByPartialIdPath = `options.${ColibriOptionsIds.CSS_BY_PARTIAL_ID}`;
      let savedCssByPartialId = _.get(data, cssByPartialIdPath, {});
      savedCssByPartialId = _.omit(
        savedCssByPartialId,
        Object.keys(activePagePartials),
      );
      savedCssByPartialId = _.merge(savedCssByPartialId, localRulesById);
      _.set(data, cssByPartialIdPath, savedCssByPartialId);

      _.each(newCssById, (item, id) => {
        _.each(item, (css, device) => {
          if (css && css.indexOf(id) == -1 && css.indexOf('#colibri') == -1) {
            delete item[device];
          }
        });
        if (_.isEmpty(item)) {
          delete newCssById[id];
        }
      });
    }

    let { rules: rulesList } = store.getters['sheet/export'];

    if (html) {
      let partialsRoots = this.getPartialsRoots(partials);
      await applyJsonTransforms({
        nodes: partialsRoots,
        rules: rulesList,
      });
    }

    let finalRulesList = rulesList;
    if (usedRulesById && _.size(usedRulesById) > 0) {
      finalRulesList = _.filter(finalRulesList, rule => {
      return _.has(usedRulesById, rule.id);
    });
    }
    let rules = JSON.stringify(finalRulesList);

    _.set(data, `options.${ColibriOptionsIds.RULES}`, rules);

    let medias = mediasById;
    _.merge(data, { options: { theme: { medias } } });

    _.unset(data, 'options.theme.cssByPartialId');
    _.unset(data, 'options.theme.cssById');
    _.unset(data, 'options.theme.rules');

    if (css) {
      _.set(
        data,
        `options.${ColibriOptionsIds.GLOBAL_CSS}`,
        partialsCss.global,
      );
    }

    let changedPartials = {};

    _.each(partials, (partial, name) => {
      if (
        _.get(partial, 'json.runtimeContent', null) !== null &&
        name === 'content'
      ) {
        let meta = partial.json.meta;
        if (!meta.dirty) {
          return true;
        }
      }

      if (html) {
        partial['meta'] = this.generatePartialMeta(partial);
        partial['html'] = partialsHtml[name];
      } else {
        _.unset(partial, 'html');
      }

      if (json) {
        partial['json'] = removeEmpty(cleanNode(partial['json'], false));
        if (name === 'content') {
          _.unset(partial['json'], 'runtimeContent');




        }
      } else {
        _.unset(partial, 'json');
      }

      _.unset(partial, 'css');

      changedPartials[partial.id] = partial;
    });

    let result = {
      ...data,
      partials: changedPartials,
    };

    return result;
  }
}

export { ColibriAppBase };
