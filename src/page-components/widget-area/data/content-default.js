import { ELEMENTS } from '@/page-components/components-list';

import { defaultNodeStructure } from '@/common/node-structure/index';
import WidgetIdGetter from './content-default/WidgetIdGetter';

export const getWidgetArea = ({ parentId }) => {
  let widgetAreaId = WidgetIdGetter.get({ parentId });
  let component = {
    name: ELEMENTS.WIDGET_AREA,
    ...defaultNodeStructure({
      localProps: {
        widgetAreaId,
      },
    }),
  };

  return component;
};
