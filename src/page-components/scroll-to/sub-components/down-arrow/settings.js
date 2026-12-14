import baseSettings from '@/page-components/scroll-to/settings';
import { nodeStructure } from './defaults';
import _ from '@/common/utils/lodash';

let settings = _.merge({}, baseSettings, {
  nodeStructure,
});

export default settings;
