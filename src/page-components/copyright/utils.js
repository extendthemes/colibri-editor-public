import { ELEMENTS } from '@/page-components/components-list';
import { getPreviewElementByModelId } from '@/common/utils/dom';
const findCopyrightSection = sections => {
  let section = false;
  _.eachDeep(sections, (value, key, parent, ctx) => {
    if (key == 'name' && value == ELEMENTS.COPYRIGHT) {
      section = ctx.parents[1].value;
      return false;
    }
  });
  return section;
};

const findWidgetArea = sections => {
  let section = false;
  _.eachDeep(sections, (value, key, parent, ctx) => {
    if (key == 'name' && value == ELEMENTS.WIDGET_AREA) {
      section = parent;
      return false;
    }
  });
  return section;
};

const findSidebarSection = sections => {
  let section = false;
  let elementId = sections.id;
  let element = getPreviewElementByModelId(elementId);
  if (element) {
    let $sidebar = top.jQuery(element).closest('.colibri-sidebar');
    if ($sidebar.length === 0) {
      return false;
    }
  }
  _.eachDeep(sections, (value, key, parent, ctx) => {
    if (key == 'name' && value == ELEMENTS.WIDGET_AREA) {
      section =
        ctx.parents.length > 1 ? ctx.parents[1].value : ctx.parents[0].value;
      return false;
    }
  });
  return section;
};

const shouldDisableUi = sections => {
  let section = false;
  if (findSidebarSection(sections)) {
    return true;
  }
  return section;
};

export {
  findCopyrightSection,
  findSidebarSection,
  shouldDisableUi,
  findWidgetArea,
};
