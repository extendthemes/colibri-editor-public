function prefixIfValue(value, prefix) {
  let paths = [];
  if (value) {
    paths.push(prefix + '.' + value);
  }
  let path = paths.join('.');
  return path;
}
function getMediaPath(basePath, media) {
  let paths = [];
  if (media && media !== 'desktop') {
    paths.push('media.' + media);
  }
  if (basePath) {
    paths.push(basePath);
  }
  let path = paths.join('.');
  return path;
}

export { getMediaPath, prefixIfValue };
