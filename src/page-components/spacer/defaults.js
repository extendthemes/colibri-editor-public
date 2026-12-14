import { defaultNodeStructure } from '@/common/node-structure';

export const spaceDefaultStyle = {
  height: {
    value: 50,
    unit: 'px',
  },
};

const defaultStructure = defaultNodeStructure({
  style: spaceDefaultStyle,
});

export { defaultStructure as spacerDefaultStructure };
