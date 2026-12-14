import pako from 'pako';

const marker = 'base64colibri';

const colibriCompressValues = data => {
  _.each(data, (value, key) => {
    data[key] = colibriCompress(value);
  });
  return data;
};

const colibriCompress = data => {
  return marker + compress(data);
};

const colibriDecompress = data => {
  if (_.isString(data)) {
    data = data.replace(marker, '');
    return decompress(data);
  }
  return data;
};

const compress = data => {
  let _data = JSON.stringify(data);
  console.time('compress');
  let compressed = pako.gzip(encodeURIComponent(_data), {
    to: 'string',
    level: 9,
    memLevel: 9,
    strategy: 1,
  });
  console.timeEnd('compress');
  return btoa(compressed).replace(/\//gi, '-');
};

const decompress = data => {
  let _data = atob(data.replace(/-/g, '/'));
  let decompressed = pako.ungzip(_data, { to: 'string' });
  return JSON.parse(decodeURIComponent(decompressed));
};

export {
  compress,
  decompress,
  colibriCompress,
  colibriDecompress,
  colibriCompressValues,
};
