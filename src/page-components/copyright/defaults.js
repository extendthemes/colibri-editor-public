import { defaultNodeStructure } from '@/common/node-structure';

let defaultStyle = {};

let defaultLocalProps = {
  template: '',
};

const defaultStructure = defaultNodeStructure({
  style: defaultStyle,
  localProps: defaultLocalProps,
});

export { defaultStructure as copyrightDefaultStructure };
