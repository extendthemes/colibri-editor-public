import { structure } from '@/common/node-structure/structure';
import _ from '@/common/utils/lodash';

const migrate = sheetRule => {
  let defaultStyle = structure.getOldDefaultStyle({
    name: sheetRule.type,
  });

  let { shared } = defaultStyle;

  _.defaultsDeep(sheetRule, {
    style: shared,
  });

  return sheetRule;
};

export default {
  migrate,
  name: 'merge-old-defaults',
};
