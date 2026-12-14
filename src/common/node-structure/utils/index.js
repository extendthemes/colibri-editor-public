import {
  normalizeStyle,
  denormalizeComponents,
} from '@/common/node-structure/utils/normalize';

import {
  mergeNormalizedStyle,
  mergeNormalizedComponents,
} from '@/common/node-structure/utils/merge';

import walkStyle from '@/common/node-structure/utils/walk-style';

export {
  normalizeStyle,
  denormalizeComponents,
  walkStyle,
  mergeNormalizedComponents,
  mergeNormalizedStyle,
};
