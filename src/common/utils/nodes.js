import _ from '@/common/utils/lodash';
import { getNodeById } from '@/common/utils/index';
import escapeStringRegexp from 'escape-string-regexp';
import Vue from 'vue';
import store, { staticStore } from '@/store';
import { structure } from '@/common/node-structure/structure';
import walkNode from '@/common/node-structure/utils/walk-nodes';
import { colibriDecompress } from '@/common/utils/compress';

function getNodeSibling(node, relativeIndex = -1) {
  let parent = getNodeById(node.parentId);
  let indexOf = _.indexOf(parent.children, node);
  let prev = _.nth(parent.children, indexOf + relativeIndex);
  return prev;
}

const replaceUrls = async (nodesAndRules, filter = _.identity) => {
  let { urls, nodes } = findUrls(nodesAndRules, filter);
  if (_.isEmpty(urls)) {
    return;
  }
  let uniqUrls = _.uniq(_.map(urls, 'url'));
  let localImages = await getLocalImages(uniqUrls);
  let localImagesByColibriUrl = _.mapKeys(localImages, 'colibri-url');
  _.each(urls, urlObj => {
    if (localImagesByColibriUrl[urlObj.url]) {
      _.set(
        urlObj.parent,
        urlObj.key,
        localImagesByColibriUrl[urlObj.url]['url'],
      );
    }
  });

  Vue.$app.store.dispatch('sheet/RELOAD', {
    rules: Vue.$app.store.state.sheet.rules,
  });

  _.each(nodes, node => {
    Vue.$app.store.dispatch('page/MARK_PARENTS', node);
  });

  structure.updateMetas(nodes);
};

const urlShortcodesToUrl = (reverse = false) => {
  let shortcodes = [
    {
      find: '[colibri_uploads_url]',
      replace: Vue.$app.data('uploads_url'),
    },
    {
      find: '[colibri_home_url]',
      replace: Vue.$app.data('home_page_url'),
    },
  ];
  if (reverse) {
    _.each(shortcodes, item => {
      let find = item.find;
      item.find = item.replace;
      item.replace = find;
    });
  }
  return shortcodes;
};

const replaceTagsWithUrls = (
  nodesAndRules,
  filter = _.identity,
  reverse = false,
) => {
  return;

  let urlTags = urlShortcodesToUrl(reverse);

  let { urls } = findUrls(nodesAndRules, value => {
    let matches = false;
    _.each(urlTags, ({ find }) => {
      if (value.indexOf(find) != -1) {
        matches = true;
        return false;
      }
    });
    return matches;
  });


  _.each(urls, urlObj => {
    let url = urlObj.url;
    _.each(urlTags, tag => {
      if (tag.find) {
        url = url.replace(
          new RegExp(escapeStringRegexp(tag.find), 'g'),
          tag.replace,
        );
      }
    });
    urlObj.parent[urlObj.key] = url;
  });
};

const replaceUrlsWithTags = (nodesAndRules, filter = _.identity) => {
  replaceTagsWithUrls(nodesAndRules, filter, true);
};

const replaceColibriImages = async (nodesAndRules = {}) => {
  await replaceUrls(nodesAndRules, url => {
    return url.indexOf('https://content.colibriwp.com/images/colibri-') === 0;
  });
};

const applyJsonTransforms = async nodesAndRules => {
  replaceUrlsWithTags(nodesAndRules);
};

const collectUrls = (node, filter) => {
  let urls = [];
  _.eachDeep(node, (value, key, parent, ctx) => {
    if (_.isString(value) && value.match(/(\/\/)|\[/) && filter(value)) {
      urls.push({ url: value, parent, key, ctx });
    }
  });
  return urls;
};

const findUrls = ({ nodes, rules }, filter = _.identity) => {
  let urls = [];

  let changedNodes = [];
  _.each(nodes, node => {
    walkNode(node, currentNode => {
      let newUrls = collectUrls(
        _.pick(currentNode, ['style', 'props']),
        filter,
      );
      if (newUrls.length) {
        changedNodes.push(currentNode);
        urls = urls.concat(newUrls);
      }
    });
  });

  _.each(rules, rule => {
    let newUrls = collectUrls(rule, filter);
    if (newUrls.length) {
      urls = urls.concat(newUrls);
      changedNodes = changedNodes.concat(
        structure.getNodesWithSameStyle({ styleRef: rule.id }),
      );
    }
  });


  return {
    urls,
    nodes: changedNodes,
  };
};

const getLocalImagesFromStore = urls => {
  let localImages = [];
  _.each(urls, url => {
    localImages.push(staticStore.colibriImages[url]);
  });
  return localImages;
};
const getLocalImages = async urls => {
  let requestedImages = [];
  _.each(urls, url => {
    const cached = staticStore.colibriImages[url];
    if (!cached || cached.url === cached['colibri-url']) {
      requestedImages.push(url);
    }
  });


  return new Promise((resolve, reject) => {
    if (!requestedImages.length) {
      let localImages = getLocalImagesFromStore(urls);
      resolve(localImages);
      return;
    }
    Vue.$service.api.call(
      'partials/import_images',
      { urls: requestedImages },
      result => {
        let mappedUrls = typeof result === 'string' ? JSON.parse(result) : result;
        _.each(mappedUrls, urlObj => {
          staticStore.colibriImages[urlObj['colibri-url']] = urlObj;
        });
        let localImages = getLocalImagesFromStore(urls);
        resolve(localImages);
      },
      error => {
        _.each(requestedImages, url => {
          staticStore.colibriImages[url] = {
            'colibri-url': url,
            url,
          };
        });
        let localImages = getLocalImagesFromStore(urls);
        console.error('error', error);
        resolve(localImages);
      },
    );
  });
};

const getAllDraftPartials = () => {
  let savedData = top.wp.customize('page_content').get();
  return savedData.partials;
};

const collectStyleRefs = (partial, collector) => {
  walkNode(partial, node => {
    collector[node.styleRef] = node;
  });
  return collector;
};

const getAllDraftPartialsStyleRefs = () => {
  const partials = getAllDraftPartials();
  const allStyleRefs = {};
  _.each(partials, partialCompressed => {
    const partial = colibriDecompress(partialCompressed);
    collectStyleRefs(partial.json, allStyleRefs);
  });
  return allStyleRefs;
};

const getAllUsedStyleRefs = partials => {
  let draftRules = getAllDraftPartialsStyleRefs();
  _.each(partials, partial => {
    collectStyleRefs(partial.json, draftRules);
  });
  return draftRules;
};

export {
  getNodeSibling,
  getLocalImages,
  findUrls,
  replaceUrls,
  applyJsonTransforms,
  replaceColibriImages,
  replaceTagsWithUrls,
  getAllDraftPartialsStyleRefs,
  getAllUsedStyleRefs,
};
