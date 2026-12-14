'use strict';

import _ from '@/common/utils/lodash';
const defaultOptions = { start: '[[', end: ']]' };

const xGetAttributes = new RegExp(
  '(\\S+)\\s*=\\s*([\\\'\\"])(.*?)\\2|(\\S+)\\s*=\\s*(\\S+)|([^\\\'^\\"^\\s]+)(?:\\s|$)|([\\\'\\"])(.*?)\\7',
  'g',
);

const xGetTagAttributesText = '{start}.*?\\s(.*?){end}';
const xStartTagContents = '{start}(.*){end}';
const xTagMatch = '{start}.*?{end}';
const xIsEndTag = '^{start}/';
const xGetTagName = '{start}(?:/|)(.*?)(?:\\s|{end})';
const xStart = /\{start\}/g;
const xEnd = /\{end\}/g;


function _addSlashToEachCharacter(txt) {
  return txt
    .split('')
    .map(char => '\\' + char)
    .join('');
}

function _getAttribute(getAttributes, tag) {
  let results = getAttributes.exec(tag);

  let attributes = {};
  if (results) {
    let result;
    let count = 1;
    while ((result = xGetAttributes.exec(results[1]))) {
      if (!result[6] && (result[1] || result[4])) {
        attributes[count] = {};
        attributes[result[1] || result[4]] = result[3] || result[5];
        attributes[count][result[1] || result[4]] = result[3] || result[5];
      } else if (result[6] || result[8]) {
        attributes[count] = result[6] || result[8];
      }
      count++;
    }
  }

  return attributes;
}

function _createRegExp(template, startChars, endChars, options = '') {
  return new RegExp(
    template
      .replace(xStart, _addSlashToEachCharacter(startChars))
      .replace(xEnd, _addSlashToEachCharacter(endChars)),
    options,
  );
}

function _createRegExpsObj(options) {
  return {
    tagMatch: _createRegExp(xTagMatch, options.start, options.end, 'g'),
    isEndTag: _createRegExp(xIsEndTag, options.start, options.end),
    getTagName: _createRegExp(xGetTagName, options.start, options.end),
    getAttributes: _getAttribute.bind(
      {},
      _createRegExp(xGetTagAttributesText, options.start, options.end),
    ),
    getStartTagContent: _createRegExp(
      xStartTagContents,
      options.start,
      options.end,
    ),
  };
}

function _fixEndTags(txt, tags) {
  return tags
    .map((result, n) => {
      if (result.endTag) {
        for (let nn = n; nn >= 0; nn--) {
          if (tags[nn].tagName === result.tagName && !tags[nn].endTag) {
            tags[nn].content = txt.substring(tags[nn].end, result.start);
            tags[nn].fullMatch += tags[nn].content + result.fullMatch;
            tags[nn].end = result.end;
            tags[nn].selfClosing = false;
          }
        }
      }
      return result;
    })
    .filter(result => !result.endTag);
}

function _filterOverlappingTags(tags) {
  return tags.filter((tag, n) => {
    if (n > 0) {
      for (let nn = n - 1; nn >= 0; nn--) {
        if (tags[nn].end > tag.start) {
          return false;
        }
      }
    }
    return true;
  });
}


function ShortcodeParserTag(finder, result) {
  return {
    tagName: finder.getTagName.exec(result[0])[1],
    endTag: finder.isEndTag.test(result[0]),
    fullMatch: result[0],
    end: result.lastIndex,
    start: result.lastIndex - result[0].length,
    attributes: finder.getAttributes(result[0]),
    content: '',
    tagContents: finder.getStartTagContent.exec(result[0])[1],
    selfClosing: true,
  };
}

function _extractTagStrings(txt, finder) {
  let results = [];
  let result;
  while ((result = finder.tagMatch.exec(txt))) {
    result.lastIndex = finder.tagMatch.lastIndex;
    results.push(result);
  }
  return results;
}

function _parse(txt, finder, parserInstance) {
  return _extractTagStrings(txt, finder).map(result =>
    ShortcodeParserTag(finder, result),
  );
}


function _applyHandler(handler, tag, params) {
  return Promise.resolve(handler.apply({}, params) || '').then(replacer => {
    return { replacer, tag };
  });
}

function _isSelectorMatch(selector, tag) {
  return (
    (_.isRegExp(selector) && selector.test(tag.tagContents)) ||
    (_.isFunction(selector) && selector(tag.tagContents))
  );
}

function ShortcodeParser(options = defaultOptions) {
  const tags = new Map();
  const finder = _createRegExpsObj(Object.assign({}, defaultOptions, options));

  function _runHandlers(txt, _tags, params) {
    return Promise.all(
      _tags.map(tag => {
        let promise;
        if (exports.has(tag.tagName)) {
          let handler = exports.get(tag.tagName).bind({}, tag);
          promise = _applyHandler(handler, tag, params);
        } else {
          tags.forEach((handler, selector) => {
            let _handler = handler.bind({}, tag);
            if (!promise && _isSelectorMatch(selector, tag)) {
              promise = _applyHandler(_handler, tag, params);
            }
          });
        }
        return promise;
      }),
    )
      .filter(result => result)
      .mapSeries(result => {
        txt = txt.replace(result.tag.fullMatch, result.replacer);
      })
      .then(() => txt);
  }

  const exports = {
    add: (name, handler, throwOnAlreadySet = true) => {
      if (exports.has(name) && throwOnAlreadySet) {
        throw new Error(`Tag '${name}' already exists`);
      }
      if (!_.isFunction(handler)) {
        throw new TypeError(
          `Cannot assign a non function as handler method for '${name}'`,
        );
      }
      if (!_.isString(name) && !_.isRegExp(name) && !_.isFunction(name)) {
        throw new TypeError(
          'Cannot add handler if the reference is not a string, regular expression or function. Reference of type: ' +
            typeof name +
            ', was given.',
        );
      }
      tags.set(name, handler);
      return exports.get(name);
    },

    has: name => tags.has(name),

    delete: name => {
      if (!exports.has(name)) {
        throw new RangeError(`Tag '${name}' does not exist`);
      }
      return tags.delete(name);
    },

    get: name => {
      if (!exports.has(name)) {
        throw new RangeError(`Tag '${name}' does not exist`);
      }
      return tags.get(name);
    },

    parse: (txt, ...params) => {
      let tags = _filterOverlappingTags(
        _fixEndTags(txt, _parse(txt, finder, exports)),
      );


      return _runHandlers(txt, tags, params).then(parsedTxt => {
        if (txt !== parsedTxt) {
          return exports.parse(parsedTxt, finder, exports);
        }
        return parsedTxt;
      });
    },

    getTags: (txt, ...params) => {
      let tags = _filterOverlappingTags(
        _fixEndTags(txt, _parse(txt, finder, exports)),
      );
      return tags;
    },
  };

  return Object.freeze(exports);
}

export default ShortcodeParser;
