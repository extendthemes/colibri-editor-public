import { defaultNodeStructure } from '@/common/node-structure';
import { ELEMENTS } from '@/page-components/components-list';

let typography = {};

let style = {
  typography,
};

let localProps = {
  content: 'You can set this title from the customizer.',
};

let props = {
  headerType: '1',
};

let component = {
  name: ELEMENTS.HEADING,
  ...defaultNodeStructure({ style, props, localProps }),
};

export default component;
