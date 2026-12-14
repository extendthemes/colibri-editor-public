<script>
import WidgetComponent from '@/page-components/widget-area/widgets/WidgetComponent';
import baseSettings from '../base-settings';
import _ from '@/common/utils/lodash';
import { WIDGET_WOO_COMPONENT_MAP_BY_COMPONENT_NAME } from '../constants';
import styledComponents from './styled-components';

const settings = _.merge({}, baseSettings, {
  styledComponents,
  widgetType: WIDGET_WOO_COMPONENT_MAP_BY_COMPONENT_NAME.RECENT_VIEWED_PRODUCTS,
});

export default {
  name: 'RecentViewedProducts',
  extends: WidgetComponent,
  settings,
};
</script>
