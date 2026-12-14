'use strict';
const fs = require('fs');
const path = require('path');

function listFiles(dir, base = dir) {
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs.readdirSync(dir).reduce((files, name) => {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) {
      return files.concat(listFiles(full, base));
    }
    return files.concat(path.relative(base, full).split(path.sep).join('/'));
  }, []);
}

module.exports = function staticCopyPatterns(sources, to) {
  return sources.map((dir, index) => {
    const overridden = sources
      .slice(index + 1)
      .reduce((files, later) => files.concat(listFiles(later)), [])
      .filter((file) => fs.existsSync(path.join(dir, file)));

    return {
      from: dir,
      to: to,
      ignore: ['.*'].concat(overridden),
      force: true,
    };
  });
};
