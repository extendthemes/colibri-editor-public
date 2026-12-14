import _ from '@/common/utils/lodash';
import { dataURLToBlob } from 'blob-util';
import store from '@/store';
import Vue from 'vue';
import getSlug from 'speakingurl';
import { getPreviewDocument } from '@/common/utils/dom';

const registerVueProperty = (name, { get }) => {
  Object.defineProperty(Vue, '$' + name, {
    get() {
      return get();
    },
  });

  Object.defineProperty(Vue.prototype, '$' + name, {
    get() {
      return _.bind(get, this)();
    },
  });
};

export { registerVueProperty };

export function removeEmpty(obj) {
  _.each(obj, (value, key) => {
    if (_.isObject(value)) {
      removeEmpty(value);

      if (!_.isArray(obj) && _.isEmpty(value)) {
        delete obj[key];
      }
    }
  });

  return obj;
}

export function urlExtension(url, defaultExtension = '') {
  var file = url.split('/').pop();
  var extension =
    file.indexOf('.') != -1 ? url.split('.').pop() : defaultExtension;
  return extension.split('?')[0];
}

function getDataUri(url, callback) {
  var extension = urlExtension(url, 'png');
  var image = new Image();

  image.onload = function() {
    var canvas = document.createElement('canvas');
    canvas.width = this.naturalWidth;
    canvas.height = this.naturalHeight;

    canvas.getContext('2d').drawImage(this, 0, 0);

    let value = false;

    try {
      value = canvas.toDataURL('image/' + extension, 1);
    } catch (e) {
      canvas = document.createElement('canvas');
      value = canvas.toDataURL('image/' + extension, 1);
    }

    callback(value, extension);
  };

  image.onerror = function() {
    var canvas = document.createElement('canvas');
    callback(canvas.toDataURL('image/' + extension, 1), extension);
  };
  image.src = url;
}

export function imageToDataUrl(url, callback) {
  getDataUri(url, function(dataUrl, extension) {
    let blob = dataURLToBlob(dataUrl);
    callback(blob, extension);
  });
}

function findVueParent(parent) {
  let node = parent;
  while (node && (!node.__vue__ || !node.__vue__.model)) {
    node = node.parentElement;
  }
  return node;
}

function getNodeById(nodeId) {
  return _.get(store.getters['page/allNodesById'], nodeId);
}

export { getNodeById };

export function difference(object, base) {
  function changes(object, base) {
    return _.transform(object, function(result, value, key) {
      if (!_.isEqual(value, base[key])) {
        result[key] =
          _.isObject(value) && _.isObject(base[key])
            ? changes(value, base[key])
            : value;
      }
    });
  }
  return changes(object, base);
}
export function findNodeSection(node) {
  if (!node) {
    return;
  }

  let section = node;
  while (section.name != 'hop-section' && section.parentId) {
    section = getNodeById(section.parentId);
  }

  return section;
}

export function findNodeGrid(node, collect) {
  if (!node) {
    return;
  }

  if (node.__vue__ && node.__vue__.isGridLayout) {
    collect.push(node.__vue__.model);
  } else {
    if (node.__vue__ && node.__vue__.ignoreChildrenGrids) {
      return;
    }
    if (node.children) {
      for (const child of node.children) {
        findNodeGrid(child, collect);
      }
    }
  }
}

export function triggerEvent(el, type) {
  var e = el.ownerDocument.createEvent('MouseEvents');
  e.initEvent(type, true, true);
  el.dispatchEvent(e);
}

export function closePopovers(clickHandler = top.document.body) {
  triggerEvent(clickHandler, 'mousedown');
  triggerEvent(clickHandler, 'mouseup');
  triggerEvent(clickHandler, 'click');
}
export function generateRandomToken(existingTokens) {
  if (Array.isArray(existingTokens)) {
    return generateUniqueTokenUsingArray(existingTokens);
  }

  return generateUniqueToken(existingTokens);

  function generateUniqueToken(existingToken) {
    let randomToken = Math.random();
    while (randomToken === existingToken) {
      randomToken = Math.random();
    }

    return randomToken;
  }

  function generateUniqueTokenUsingArray(existingTokens) {
    let randomToken = Math.random();
    while (!checkIdIsUnique(randomToken, existingTokens)) {
      randomToken = Math.random();
    }

    return randomToken;
  }

  function checkIdIsUnique(newId, elements) {
    let idIsUnique = true;
    elements.forEach(element => {
      if (element === newId) {
        idIsUnique = false;
      }
    });

    return idIsUnique;
  }
}

export function isNotEmptyButCanBeZero(value) {
  return (
    value !== '' && value !== null && value !== undefined && value !== false
  );
}
export function extendAndInjectProps({ baseClass, props }) {
  let propsInjector = {
    functional: true,
    render(createElement, { data = {}, children }) {
      let newProps = { props };
      let newData = _.merge(data, newProps);
      return createElement(baseClass, newData, children);
    },
  };
  let newBasicStyle = Vue.extend({ extends: propsInjector });

  return newBasicStyle;
}

export function getValueWithUnitAsString(valueWithUnit) {
  let value = _.get(valueWithUnit, 'value');
  let unit = _.get(valueWithUnit, 'unit');
  if (isNotEmptyButCanBeZero(value) && isNotEmptyButCanBeZero(unit)) {
    return `${value}${unit}`;
  }

  return '';
}
export function insertChildAtIndex(parent, child, index) {
  if (!index) {
    index = 0;
  }
  if (index >= parent.children.length) {
    parent.appendChild(child);
  } else {
    parent.insertBefore(child, parent.children[index]);
  }
}
export { findVueParent };

export const PRO_MORE_OPTIONS_VALUE = 'colibri-pro-more-options';
export const PRO_MORE_OPTIONS_LABEL = 'More options in Colibri PRO \u2192';

export function proMoreOptionsItem() {
  return {
    label: PRO_MORE_OPTIONS_LABEL,
    value: PRO_MORE_OPTIONS_VALUE,
    pro: true,
    proMoreOptions: true,
  };
}

export function isProMoreOptionsItem(item) {
  return !!_.get(item, 'proMoreOptions');
}

export function withoutProMoreOptions(items) {
  return _.filter(items, item => !isProMoreOptionsItem(item));
}

export function withProMoreOptions(items) {
  return withoutProMoreOptions(items).concat([proMoreOptionsItem()]);
}

export function addProTagToItems(items, freeValues = []) {
  const isFree = (item, key) => {
    if (_.isFunction(freeValues)) {
      return !!freeValues(item, key);
    }
    return _.isArray(freeValues) && freeValues.includes(_.get(item, 'value'));
  };
  if (_.isArray(items)) {
    const values = withoutProMoreOptions(items);
    const freeItems = _.cloneDeep(
      _.filter(values, (item, index) => isFree(item, index)),
    );
    if (freeItems.length < values.length) {
      freeItems.push(proMoreOptionsItem());
    }
    return freeItems;
  }
  const itemsCopy = _.cloneDeep(items);
  _.each(itemsCopy, (item, key) => {
    if (_.isFunction(freeValues)) {
      if (!freeValues(item, key)) {
        item.pro = true;
      }
    }
    if (_.isArray(freeValues)) {
      if (!freeValues.includes(_.get(item, 'value'))) {
        item.pro = true;
      }
    }
  });
  items = itemsCopy;
  return items;
}

export function preserveTextWhiteSpace(text = '') {
  if (!_.isString(text)) {
    text = '';
  }
  return text.replace(/\s/gi, '&nbsp;');
}
export function getGeneratedSlug(id) {
  let slug = getSlug(id);
  return getUniqueSlug(slug);
}
export function getUniqueSlug(slug) {
  let doc = getPreviewDocument();
  let found = false;
  let index = 1;
  let newSlug = slug;
  while (!found) {
    if (index === 1) {
      if (doc.getElementById(slug) === null) {
        found = true;
      } else {
        index++;
      }
    } else {
      if (doc.getElementById(slug + '-' + index) === null) {
        newSlug += '-' + index;
        found = true;
      } else {
        index++;
      }
    }
  }
  return newSlug;
}
