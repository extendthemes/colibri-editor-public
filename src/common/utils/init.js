import _ from '@/common/utils/lodash';
import { defaultNodeStructure } from '@/common/node-structure';
import { maybeDecodePartialJson } from '@/apps/renderer/utils';

let rowDefaultData = defaultNodeStructure({
  props: {
    layout: {
      equalWidth: false,
    },
  },
});

const wrapWpContent = html => {
  if (!html || !html.trim()) {
    return [];
  }
  return [
    {
      name: 'hop-section',
      props: {
        anchor: false,
        name: 'Initial Content',
        attrs: { id: 'initial-content' },
        initialContentSection: true,
      },
      children: [
        {
          name: 'hop-row',
          ...rowDefaultData,
          children: [
            {
              name: 'hop-column',
              style: {
                descendants: {
                  outer: {
                    columnWidth: {
                      type: 'custom',
                      custom: { value: '100', unit: '%' },
                    },
                  },
                },
                textAlign: 'left',
              },
              type: 'content',
              children: [
                {
                  name: 'hop-external',
                  props: {
                    content: html,
                  },
                },
              ],
            },
          ],
          type: 'content',
        },
      ],
      type: 'content',
    },
  ];
};

const cleanRulesNodesRefs = data => {
  let rulesPath = 'options.theme.rules';
  let rules = _.get(data, rulesPath, '[]');
  rules = JSON.parse(rules);
  _.each(rules, rule => {
    rule.nodes = [];
  });
  _.set(data, rulesPath, JSON.stringify(rules));
  return data;
};

const prepareInitData = options => {
  let data = _.get(options, 'data', {});
  let pages = _.get(data, 'pages', []);
  let partialsById = _.get(data, 'partials', []);

  if (!pages.length) {
    pages = [];
  }

  let state = {};
  _.each(pages, page => {
    _.each(page.partials, (partialId, type) => {
      let value = partialsById[partialId];
      maybeDecodePartialJson(value);
      if (_.isEmpty(value.json)) {
        value.json = {
          name: `hop-${type}`,
          children: wrapWpContent(value.html),
          runtimeContent: true,
        };
      }

      if (_.isUndefined(value.id)) {
        value.id = 0;
      }

      if (!_.isEmpty(value.meta)) {
        state = _.merge(state, value.meta);
      }

      page.partials[type] = value;
    });
  });

  let init = {
    state,
    ...data,
  };
  return init;
};

export { wrapWpContent, prepareInitData, cleanRulesNodesRefs };
