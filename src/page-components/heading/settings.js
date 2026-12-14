import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { headingDefaultStructure } from '@/page-components/heading/data/defaults';
import styledComponents from './styled-components';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.typographyForText,
  STYLE_TAB_ITEMS.textShadow,
  STYLE_TAB_ITEMS.boxShadow,
];
const settings = {
  styledComponents,
  styleTabItems,
  nodeStructure: headingDefaultStructure,
};
export default settings;
