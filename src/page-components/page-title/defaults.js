import { defaultNodeStructure } from '@/common/node-structure';

export const pageTitleDefaultStyle = {};
export const pageTitleDefaultLocalProps = {
  tag: 'h1',
};

const defaultStructure = defaultNodeStructure({
  style: pageTitleDefaultStyle,
  localProps: pageTitleDefaultLocalProps,
});

export { defaultStructure as pageTitleDefaultStructure };
