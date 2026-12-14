export function getNestedPropWithString(object, keyString) {
  const nomalizedKeyString = keyString
    .replace(/\//g, '.')
    .replace(/\[(\w+)\]/g, '.$1')
    .replace(/^\./, '');

  const keyArray = nomalizedKeyString.split('.');

  let current = object;

  for (let i = 0, l = keyArray.length; i < l; ++i) {
    const key = keyArray[i];

    if (key in current) {
      current = current[key];
    } else {
      return;
    }
  }

  return current;
}

export function setNestedPropWithString(object, keyString, value) {
  const nomalizedKeyString = keyString
    .replace(/\//g, '.')
    .replace(/\[(\w+)\]/g, '.$1')
    .replace(/^\./, '');

  const keyArray = nomalizedKeyString.split('.');

  let current = object;

  for (let i = 0, l = keyArray.length; i < l; ++i) {
    const key = keyArray[i];

    if (i === l - 1) {
      current[key] = value;
      return;
    }

    if (!(key in current)) {
      current[key] = {};
    }

    current = current[key];
  }
}

function find(list, f) {
  const { length } = list;
  let index = 0;
  let value;

  while (++index < length) {
    value = list[index];

    if (f(value, index, list)) {
      return value;
    }
  }
}

export function deepCopy(obj, cache = []) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  const hit = find(cache, c => c.original === obj);

  if (hit) {
    return hit.copy;
  }

  const copy = Array.isArray(obj) ? [] : {};
  cache.push({
    original: obj,
    copy,
  });

  Object.keys(obj).forEach(key => {
    copy[key] = deepCopy(obj[key], cache);
  });

  return copy;
}

export function deepEqual(obj1, obj2) {
  if (obj1 === obj2) {
    return true;
  }

  if (isPrimitive(obj1) && isPrimitive(obj2)) {
    return obj1 === obj2;
  }

  if (Object.keys(obj1).length !== Object.keys(obj2).length) {
    return false;
  }

  for (let key in obj1) {
    if (!(key in obj2)) {
      return false;
    }
    if (!deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
}

function isPrimitive(obj) {
  return obj !== Object(obj);
}

export function assert(condition, msg) {
  if (!condition) {
    throw new Error(`[VueUndoRedo] ${msg}`);
  }
}
