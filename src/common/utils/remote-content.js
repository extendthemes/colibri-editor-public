
const ALLOWED_TAGS = [
  'p',
  'br',
  'span',
  'em',
  'strong',
  'u',
  'a',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
  'li',
  'blockquote',
  'sub',
  'sup',
];

const REMOVED_WITH_CONTENT = [
  'script',
  'style',
  'template',
  'iframe',
  'frame',
  'frameset',
  'object',
  'embed',
  'applet',
  'noscript',
  'noembed',
  'noframes',
  'xmp',
  'plaintext',
  'title',
  'textarea',
  'select',
  'option',
  'form',
  'base',
  'link',
  'meta',
];

const ALLOWED_ATTRIBUTES = {
  '*': ['class', 'style'],
  a: ['href', 'target', 'rel'],
};

const LINK_SCHEMES = ['http', 'https', 'mailto', 'tel'];

const UNSAFE_STYLE = /url\s*\(|image-set\s*\(|expression\s*\(|javascript:|vbscript:|@import|behavior\s*:|-moz-binding|\\/i;

const UNSAFE_URL_VALUE = /^(javascript|vbscript|livescript):|^data:(?!image\/(png|gif|jpe?g|webp|svg\+xml)[;,])[a-z]+\/[^,;]*[;,]/i;

const ALLOWED_NODE_ATTRS = [
  'id',
  'name',
  'class',
  'overflowOption',
  'data-placeholder-provider',
];

const ID_KEYS = ['id', 'nodeId', 'parentId', 'partialId', 'styleRef'];
const UNSAFE_KEY = /^(__proto__|constructor|prototype)$/;
const UNSAFE_PATH = /(^|[.[\]'"])(__proto__|constructor|prototype)([.[\]'"]|$)/;

let inertDocument = null;
const getInertDocument = () => {
  if (!inertDocument) {
    inertDocument = document.implementation.createHTMLDocument('');
  }
  return inertDocument;
};

const withoutControlChars = value =>
  String(value).replace(/[\u0000- \u007f-\u009f]+/g, '');

const isUnsafeUrlValue = value => UNSAFE_URL_VALUE.test(withoutControlChars(value));

const isAllowedLink = value => {
  let match = /^([a-z][a-z0-9+.-]*):/i.exec(withoutControlChars(value));
  return !match || LINK_SCHEMES.indexOf(match[1].toLowerCase()) !== -1;
};

const isAllowedAttribute = (tag, attribute) => {
  let name = attribute.name.toLowerCase();
  let allowed = ALLOWED_ATTRIBUTES['*'].concat(ALLOWED_ATTRIBUTES[tag] || []);
  if (allowed.indexOf(name) === -1) {
    return false;
  }
  if (name === 'href') {
    return isAllowedLink(attribute.value);
  }
  if (name === 'style') {
    return !UNSAFE_STYLE.test(attribute.value);
  }
  return true;
};

const HTML_NAMESPACE = 'http://www.w3.org/1999/xhtml';

const cleanChildren = parent => {
  let changed = false;
  let child = parent.firstChild;
  while (child) {
    let next = child.nextSibling;
    if (child.nodeType === 1) {
      let tag = child.localName;
      let isHtml = child.namespaceURI === HTML_NAMESPACE;
      if (!isHtml || ALLOWED_TAGS.indexOf(tag) === -1) {
        changed = true;
        if (isHtml && REMOVED_WITH_CONTENT.indexOf(tag) === -1) {
          next = child.firstChild || next;
          while (child.firstChild) {
            parent.insertBefore(child.firstChild, child);
          }
        }
        parent.removeChild(child);
      } else {
        for (let i = child.attributes.length - 1; i >= 0; i--) {
          let attribute = child.attributes[i];
          if (!isAllowedAttribute(tag, attribute)) {
            child.removeAttribute(attribute.name);
            changed = true;
          }
        }
        changed = cleanChildren(child) || changed;
      }
    } else if (child.nodeType !== 3 && child.nodeType !== 8) {
      parent.removeChild(child);
      changed = true;
    }
    child = next;
  }
  return changed;
};

const TAG_TOKEN = /<\/?([a-z][^\s/>]*)/gi;
const hasDisallowedTag = html => {
  let match;
  TAG_TOKEN.lastIndex = 0;
  while ((match = TAG_TOKEN.exec(html))) {
    if (ALLOWED_TAGS.indexOf(match[1].toLowerCase()) === -1) {
      return true;
    }
  }
  return false;
};

const cleanOnce = html => {
  let container = getInertDocument().createElement('div');
  container.innerHTML = html;
  let changed = cleanChildren(container);
  changed = hasDisallowedTag(html) || changed;
  return { changed, html: container.innerHTML, text: container.textContent };
};

const escapeText = text =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const sanitizeHtml = html => {
  if (typeof html !== 'string' || html.indexOf('<') === -1) {
    return html;
  }
  let first = cleanOnce(html);
  if (!first.changed) {
    return html;
  }
  let second = cleanOnce(first.html);
  return second.changed ? escapeText(second.text) : first.html;
};

const sanitizeString = value => {
  if (isUnsafeUrlValue(value)) {
    return '';
  }
  return sanitizeHtml(value);
};

const isPlainObject = value =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const cleanNodeAttrs = (attrs, state) => {
  Object.keys(attrs).forEach(key => {
    if (ALLOWED_NODE_ATTRS.indexOf(key) === -1) {
      delete attrs[key];
      state.changed = true;
    }
  });
};

const cleanValue = (value, state) => {
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      if (typeof value[i] === 'string') {
        let cleaned = sanitizeString(value[i]);
        if (cleaned !== value[i]) {
          value[i] = cleaned;
          state.changed = true;
        }
      } else {
        cleanValue(value[i], state);
      }
    }
    return;
  }
  if (!isPlainObject(value)) {
    return;
  }
  Object.keys(value).forEach(key => {
    let item = value[key];
    if (UNSAFE_KEY.test(key)) {
      delete value[key];
      state.changed = true;
      return;
    }
    let isIdKey = ID_KEYS.indexOf(key) !== -1;
    if (isIdKey && typeof item === 'string' && UNSAFE_PATH.test(item)) {
      delete value[key];
      state.changed = true;
      return;
    }
    if (key === 'attrs' && isPlainObject(item)) {
      cleanNodeAttrs(item, state);
    }
    if (typeof item === 'string') {
      let cleaned = sanitizeString(item);
      if (cleaned !== item) {
        value[key] = cleaned;
        state.changed = true;
      }
    } else {
      cleanValue(item, state);
    }
  });
};

const sanitizeBuilderData = data => {
  let state = { changed: false };
  cleanValue(data, state);
  return state.changed;
};

const sanitizeContentCollection = items => {
  if (!Array.isArray(items)) {
    return items;
  }
  items.forEach(item => {
    if (!item || typeof item.value !== 'string') {
      return;
    }
    let data;
    try {
      data = JSON.parse(item.value);
    } catch (e) {
      return;
    }
    if (sanitizeBuilderData(data)) {
      item.value = JSON.stringify(data);
    }
  });
  return items;
};

const isSafeObjectPath = path => !UNSAFE_PATH.test(String(path));

export {
  sanitizeHtml,
  sanitizeBuilderData,
  sanitizeContentCollection,
  isSafeObjectPath,
};
