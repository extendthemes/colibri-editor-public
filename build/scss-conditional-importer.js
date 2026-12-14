'use strict';
const fs = require('fs');
const path = require('path');
const conditionalLoader = require('./conditional-loader');

function candidates(base) {
  const dir = path.dirname(base);
  const name = path.basename(base);
  if (/\.(scss|sass|css)$/.test(name)) {
    return [base, path.join(dir, '_' + name)];
  }
  const list = [];
  ['.scss', '.sass'].forEach(function(ext) {
    list.push(base + ext, path.join(dir, '_' + name + ext));
  });
  list.push(path.join(base, 'index.scss'), path.join(base, '_index.scss'));
  return list;
}

module.exports = function createScssConditionalImporter(env) {
  return function scssConditionalImporter(url, prev) {
    if (
      !prev ||
      !path.isAbsolute(prev) ||
      path.isAbsolute(url) ||
      /^(~|https?:|\/\/)/.test(url)
    ) {
      return null;
    }
    const files = candidates(path.resolve(path.dirname(prev), url));
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
        continue;
      }
      const text = fs.readFileSync(file, 'utf8');
      if (text.indexOf('#if') === -1) {
        return null;
      }
      return { file: file, contents: conditionalLoader(text, env) };
    }
    return null;
  };
};
