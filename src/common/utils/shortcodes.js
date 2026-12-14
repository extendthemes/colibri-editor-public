import _ from '@/common/utils/lodash';

import ShortcodeParser from '@/common/libraries/shortcode-parser';

const shortcodeParser = ShortcodeParser({
  start: '[',
  end: ']',
});

export { shortcodeParser };

export class Shortcode {
  constructor({
    attrs = { numeric: [], named: [] },
    content,
    tag,
    type = 'single',
  }) {
    this.tag = tag;
    this.attrs = attrs;
    this.content = content;
    this.type = type;
  }

  toString() {
    var text = '[' + this.tag;

    _.each(this.attrs.numeric, function(value) {
      if (/\s/.test(value)) {
        text += ' "' + value + '"';
      } else {
        text += ' ' + value;
      }
    });

    _.each(this.attrs.named, function(value, name) {
      text += ' ' + name + '="' + value + '"';
    });

    if ('single' === this.type) {
      return text + ']';
    } else if ('self-closing' === this.type) {
      return text + ' /]';
    }

    text += ']';

    if (this.content) {
      text += this.content;
    }

    return text + '[/' + this.tag + ']';
  }
}

export function shortCodeArrayToString(array) {
  if (!Array.isArray(array)) {
    return '';
  }
  let value = '';
  array.forEach(function(element, index) {
    element = element.replace(' ', '-');
    if (index === array.length - 1) {
      value += element;
    } else {
      value += element + ',';
    }
  });
  return value;
}

export function shortcodeEncode(data) {
  return btoa(encodeURIComponent(data));
}

function getTagsWithWp(html) {
  let tags = [];
  let matchAll = html.match(/\[([^\s\/\]]+)/gi);
  _.each(matchAll, tag => {
    tags.push(tag.replace(/^\[/i, ''));
  });

  tags = _.uniq(tags);
  let lastIndex = -1;
  let newTags = [];
  _.each(tags, tag => {
    let shortcode;
    do {
      shortcode = top.wp.shortcode.next(tag, html, lastIndex);
      if (shortcode) {
        lastIndex = shortcode.index + shortcode.content.length;
        newTags.push(shortcode);
      }
    } while (shortcode);
    lastIndex = -1;
  });
  return newTags;
}

function extractShortcodes(html) {
  let tags = getTagsWithWp(html);
  let shortcodes = [];
  _.each(tags, tag => {
    if (tag.shortcode.type == 'closed' && tag.shortcode.content) {
      shortcodes = shortcodes.concat(extractShortcodes(tag.shortcode.content));
    } else {
      shortcodes.push(tag.content);
    }
  });
  return shortcodes;
}

export { extractShortcodes };
