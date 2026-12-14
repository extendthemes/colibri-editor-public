import { sectionConfig } from '@/page-components/section/data/config';
import { defaultNodeStructure } from '@/common/node-structure/index';
import height from '@/common/node-structure/props/custom-height';

const defaultStructure = defaultNodeStructure({
  style: {
    customHeight: height.defaultValue,
    separatorTop: {
      color: '${theme.colors.0}',
    },
    separatorBottom: {
      color: '${theme.colors.0}',
    },
  },
  props: sectionConfig.defaultValue,
  localProps: {
    uuid: null,
  },
});

export { defaultStructure };
