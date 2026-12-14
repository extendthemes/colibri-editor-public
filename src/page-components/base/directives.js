import interact from 'interactjs';
import _ from '@/common/utils/lodash';
import Vue from 'vue';

const getPercentageValue = (parentWidthPx, snapPercentage = 5) => {
  let parentWidthPxPerPercentage = parentWidthPx / 100;
  let snapSize = parentWidthPxPerPercentage * snapPercentage;
  return snapSize;
};

let boundingRectCache = new WeakMap();

const getPercentageTarget = (el, snapPercentage = 5, range = 25) => {
  return (x, y) => {
    let rect;
    if (boundingRectCache.has(el)) {
      rect = boundingRectCache.get(el);
    } else {
      rect = el.getBoundingClientRect();
      boundingRectCache.set(el, rect);
    }
    return {
      x: getPercentageValue(rect.width, snapPercentage),
      y,
      range: 20,
    };
  };
};

let nodeStateAttrs = [ 'style'];
let nodeStatePath = '__colibri__node_state';

const saveNodeState = node => {
  if (!node) {
    return;
  }
  let nodeState = {};
  _.each(nodeStateAttrs, name => {
    if (node.getAttribute(name)) {
      nodeState[name] = node.getAttribute(name);
    } else {
      nodeState[name] = false;
    }
  });

  node[nodeStatePath] = nodeState;
};

const restoreNodeState = node => {
  let nodeState = _.get(node, nodeStatePath, {});
  _.each(nodeState, (value, name) => {
    if (value === false) {
      node.removeAttribute(name);
    } else {
      node.setAttribute(name, value);
    }
  });

  _.unset(node, nodeStatePath);
};

const getPercentageSnapGrid = (parentWidthPx, snapPercentage = 5) => {
  let parentWidthPxPerPercentage = parentWidthPx / 100;
  let snapSize = parentWidthPxPerPercentage * snapPercentage;
  let snapSizeGrid = interact.createSnapGrid({
    x: snapSize,
    y: snapSize,
  });

  return snapSizeGrid;
};

const getWidthAsPercentage = (node, interactable) => {
  let target = node;
  let widthInPx = interactable.getRect(target).width;
  let parentWidth = interactable.getRect(target.parentNode).width;

  let widthAsPercentage = (widthInPx / parentWidth) * 100;
  let maxWidth = 100;
  widthAsPercentage = Math.min(maxWidth, widthAsPercentage);

  return widthAsPercentage.toFixed(2).replace(/\.00/, '');
};

const getRowState = node => {
  let children = node.children;
  let rowWidth = node.getBoundingClientRect().width;

  children = _.sortBy(children, item => {
    return item.__vue__.getStyle('order', 0, {
      styledComponent: 'outer',
    });
  });

  let cols = [];
  let width = 0;
  _.each(children, el => {
    if (!_.get(el, '__vue__.modelId')) {
      return;
    }
    let elWidth = el.getBoundingClientRect().width;
    if (width + elWidth <= rowWidth) {
      width += elWidth;
      cols.push(el);
    } else {
      width = 0;
      cols = [];
      return false;
    }
  });

  return {
    cols,
    availableWidth: rowWidth - width,
  };
};

function getNextSibling(rowState, el) {

  let orderedCols = _.sortBy(rowState.cols, item => {
    return item.__vue__.getStyle('order', 0, {
      styledComponent: 'outer',
    });
  });

  let currentIndex = orderedCols.indexOf(el);

  if (currentIndex !== -1 && orderedCols[currentIndex + 1]) {
    return orderedCols[currentIndex + 1];
  }

  return null;

}

const getPxSnapGrid = snapPx => {
  let snapSizeGrid = interact.createSnapGrid({
    x: snapPx,
    y: snapPx,
  });

  return snapSizeGrid;
};

const getNodeRect = el => {
  let rect = el.getBoundingClientRect().toJSON();
  let rowState = getRowState(el.parentNode);

  if (rowState.availableWidth) {
    rect.width += rowState.availableWidth;
  }

  let nextSibling = getNextSibling(rowState, el);
  if (nextSibling) {
    let next = jQuery(nextSibling);
    let nextInner = next.find('.h-column__content').eq(0);
    let nextSiblingWidth = next.outerWidth();
    let nextInnerWidth = nextInner.outerWidth();

    saveNodeState(nextSibling);
    rect.width = Math.floor(rect.width + nextInnerWidth);
  }
  rect = _.omit(rect, ['top', 'left', 'bottom', 'right']);


  return rect;
};

Vue.directive('resizable', {
  inserted(el, binding, vNode) {
    if (!el.parentNode) {
      return;
    }
    if (!binding.value) {
      return;
    }
    if (_.get(vNode, 'context.isPreview')) {
      return;
    }

    if (el.__interactObj__) {
      el.__interactObj__.unset();
      el.__interactObj__ = null;
    }

    let rowState = {};
    let interactObj;
    let isInSidebar = _.get(binding, 'value.isInSidebar');
    let options = _.get(binding, 'value.options');

    let events = _.merge(
      { resizestart: () => {}, resizemove: () => {}, resizeend: () => {} },
      _.get(binding, 'value.on'),
    );

    _.each(events, (event, name) => {
      events[name] = _.bind(event, vNode.context);
    });

    let isDraggingClass = 'resizable-is-dragging';
    let rect = false;
    let snapSize = {};
    let nextRect = false;
    let restriction = {
      restrict: {
        restriction(x, y, element) {
          if (rect) {
            return _.merge(rect, { y });
          }
          if (isInSidebar) {
            return el.parentNode;
          }
        },
      },
    };

    let targets = [
      getPercentageTarget(el.parentNode, 25),
      getPercentageTarget(el.parentNode, 33.33),
      getPercentageTarget(el.parentNode, 50),
      getPercentageTarget(el.parentNode, 66.66),
      getPercentageTarget(el.parentNode, 75),
      getPercentageTarget(el.parentNode, 100),
      getPercentageTarget(el, 100),
    ];

    snapSize = {
      snapSize: {
        targets,
      },
    };

    interactObj = interact(el)
      .resizable(
        _.merge(
          {},
          {
            ...snapSize,
            ...restriction,
            edges: { right: '.resize-handle' },
            inertia: false,
            margin: 0,
          },
          options,
        ),
      )

      .on('resizemove', function(event) {
        if (event.rect.width > rect.width) {
          return;
        }

        let dx = event.clientX - event.clientX0;


        var target = event.target;
        target.style.width = event.rect.width + 'px';

        let nextSibling = getNextSibling(rowState, target);
        if (nextSibling && nextRect) {
          if (rowState.availableWidth < 1) {
            let newWidth = nextRect.width - dx;
            nextSibling.style.width = newWidth + 'px';
          } else {
            if (dx > rowState.availableWidth) {
              let newWidth = nextRect.width - (dx - rowState.availableWidth);
              nextSibling.style.width = newWidth + 'px';
            } else {
              nextSibling.style.width = nextRect.width + 'px';
            }
          }
        }

        events.resizemove(
          event,
          getWidthAsPercentage(target, event.interactable) + '%',
          nextSibling
            ? getWidthAsPercentage(nextSibling, event.interactable) + '%'
            : null,
        );
      })
      .on('resizestart', function(event) {
        saveNodeState(event.target);

        var target = event.target;
        target.style.width = event.rect.width + 'px';
        target.style.flex = '0 0 auto';

        if (isInSidebar) {
          let iframe = document.querySelector('iframe');
          iframe.classList.add(isDraggingClass);
        } else {
          rowState = getRowState(el.parentNode);
          rect = getNodeRect(el);

          let nextSibling = getNextSibling(rowState, target);
          if (nextSibling) {
            saveNodeState(nextSibling);
            nextRect = nextSibling.getBoundingClientRect();
            nextSibling.style.width =
              nextSibling.getBoundingClientRect().width + 'px';
            nextSibling.style.flex = '0 0 auto';
          } else {
            nextRect = false;
          }
        }
        events.resizestart(event);
      })
      .on('resizeend', function(event) {

        boundingRectCache = new WeakMap();
        rect = false;

        if (isInSidebar) {
          let iframe = document.querySelector('iframe');
          iframe.classList.remove(isDraggingClass);
        }

        let width = getWidthAsPercentage(event.target, event.interactable);
        let nexSibling = getNextSibling(rowState, event.target);
        let nextWidth = nexSibling
          ? getWidthAsPercentage(nexSibling, event.interactable)
          : false;


        events.resizeend(event, width, nextWidth,nexSibling, () => {
          restoreNodeState(event.target);
          let nexSibling = getNextSibling(rowState, event.target);
          if (nexSibling) {
            restoreNodeState(nexSibling);
          }
        });
      });

    el.__interactObj__ = interactObj;
  },

  unbind(el, binding, vNode) {
    if (el.__interactObj__) {
      el.__interactObj__.unset();
      el.__interactObj__ = null;
    }
  },
});
