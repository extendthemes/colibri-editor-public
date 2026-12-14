import _ from '@/common/utils/lodash';

const maybeDecodePartialJson = partial => {
  partial.json = _.isString(partial.json)
    ? JSON.parse(partial.json)
    : partial.json;
  return partial;
};

const normalizeInput = data => {
  let { partials, options } = data;
  let pages = [];
  let pagePartials = {};
  let partialsById = {};
  _.each(partials, partial => {
    _.set(pagePartials, partial.type + '/:' + partial.id, partial.id);
    partialsById[partial.id] = partial.data;
  });

  pages.push({
    id: -1,
    partials: pagePartials,
  });

  let init = {
    data: {
      options,
      pages,
      partials: partialsById,
    },
  };
  return init;
};

export { normalizeInput, maybeDecodePartialJson };
