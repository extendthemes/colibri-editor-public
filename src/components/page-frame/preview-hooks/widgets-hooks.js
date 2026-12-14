import _ from '@/common/utils/lodash';
import wpRequestChangesetUpdate from '@/components/page-frame/wp-request-changeset-update';

const hookIntoWidgetPartialRefresh = () => {
  let api = window.wp.customize;
  let self = window.wp.customize.widgetsPreview;
  let SidebarPartial = api.widgetsPreview.SidebarPartial;

  SidebarPartial.prototype.colibriWidgetsAreaNeesRefresh = function() {
    let boundaryNodes = this.findDynamicSidebarBoundaryNodes(),
      before =
        boundaryNodes.length && boundaryNodes[0].before
          ? boundaryNodes[0].before
          : false,
      after =
        boundaryNodes.length && boundaryNodes[0].after
          ? boundaryNodes[0].after
          : false;

    if (before || after) {
      let parentNode = before ? before.parentElement : after.parentElement;

      if (parentNode.__vue__ && _.isFunction(parentNode.__vue__.rerender)) {
        wpRequestChangesetUpdate(() => {
          parentNode.__vue__.rerender();
        });
        return;
      }
    }

    this.fallback();
  };

  SidebarPartial.prototype.handleSettingChange = function(
    newWidgetIds,
    oldWidgetIds,
  ) {
    let sidebarPartial = this,
      needsRefresh,
      widgetsRemoved,
      widgetsAdded,
      addedWidgetPartials = [];

    needsRefresh =
      (oldWidgetIds.length > 0 && 0 === newWidgetIds.length) ||
      (newWidgetIds.length > 0 && 0 === oldWidgetIds.length);

    if (needsRefresh) {
      this.colibriWidgetsAreaNeesRefresh();
      return;
    }

    widgetsRemoved = _.difference(oldWidgetIds, newWidgetIds);
    _.each(widgetsRemoved, function(removedWidgetId) {
      let widgetPartial = api.selectiveRefresh.partial(
        'widget[' + removedWidgetId + ']',
      );
      if (widgetPartial) {
        _.each(widgetPartial.placements(), function(placement) {
          let isRemoved =
            placement.context.sidebar_id === sidebarPartial.sidebarId ||
            (placement.context.sidebar_args &&
              placement.context.sidebar_args.id === sidebarPartial.sidebarId);
          if (isRemoved) {
            placement.container.remove();
          }
        });
      }
      delete self.renderedWidgets[removedWidgetId];
    });

    widgetsAdded = _.difference(newWidgetIds, oldWidgetIds);
    _.each(widgetsAdded, function(addedWidgetId) {
      let widgetPartial = sidebarPartial.ensureWidgetPlacementContainers(
        addedWidgetId,
      );
      addedWidgetPartials.push(widgetPartial);
      self.renderedWidgets[addedWidgetId] = true;
    });

    _.each(addedWidgetPartials, function(widgetPartial) {
      widgetPartial.refresh();
    });

    api.selectiveRefresh.trigger('sidebar-updated', sidebarPartial);
  };
};

export { hookIntoWidgetPartialRefresh };
