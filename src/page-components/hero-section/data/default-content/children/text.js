import { defaultNodeStructure } from '@/common/node-structure';
import { ELEMENTS } from '@/page-components/components-list';

let typography = {};

let style = {
  typography,
};

let localProps = {
  content: '<p>You can set this subtitle from the customizer.</p>',
};

let props = {
  type: 'lead',
};
let component = {
  name: ELEMENTS.TEXT,
  ...defaultNodeStructure({ style, props, localProps }),
};

export default component;
