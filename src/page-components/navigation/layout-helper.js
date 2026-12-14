import { CComponentNavigation } from '@/page-components/navigation/config';
import { elementStyleByNavLayout } from '@/page-components/navigation/config';
import _ from '@/common/utils/lodash';
import store from '@/store/index';
import { applyColumnWidth } from '@/page-components/column/utils';
import { ELEMENTS } from '@/page-components/components-list';

const OTHER_LAYOUT = 'other';

const getRows = (node, sticky) => {
  let rows = _.get(node, sticky ? 'slots.sticky' : 'children', []);
  return rows;
};

const getColsStructure = (node, sticky) => {
  let cols = [];
  let rows = getRows(node, sticky);
  let result = [];
  _.each(rows, (row, index) => {
    result[index] = [];
    let children = _.get(row, 'children', []);
    _.each(children, child => {
      let type = _.get(child, 'props.internal.navContent.type', OTHER_LAYOUT);
      result[index].push(type);
    });
  });
  return result;
};

const getColumnsByType = (node, sticky) => {
  let cols = [];
  let rows = getRows(node, sticky);
  _.each(rows, (row, index) => {
    let firstRowChildren = _.get(row , 'children', []);
    _.each(firstRowChildren, child => {
      let type = _.get(child, 'props.internal.navContent.type', OTHER_LAYOUT);
      let newNode = _.cloneDeep(child);
      let childrenByName = _.keyBy(newNode.children, 'name');
      cols.push({ type, childrenByName, node: newNode });
    });
  });
  return _.mapKeys(cols, 'type');
};

const applyElementStyle = function(navigationType, sticky, element) {
  let handle = _.get(
    elementStyleByNavLayout,
    `${navigationType}.${element.name}`,
    () => {},
  );

  handle.call(this, element, sticky, this);
};

const applyLayout = function(type, node, sticky = false) {
  let comp = this;
  let layout = sticky
    ? CComponentNavigation.NavLayoutsSticky[type]
    : CComponentNavigation.NavLayouts[type];
  if (sticky && type === CComponentNavigation.NavLayoutsEnum.SAME) {
    const topBarSlot = _.get(comp, 'model.slots.topBar', []);
    store.dispatch('page/UPDATE_NODE', {
      id: node.id,
      node: {
        slots: {
          sticky: [],
          topBar: topBarSlot,
        },
      },
    });
    return;
  }

  let cols = layout.cols;
  let markedColsByType = getColumnsByType(node, sticky);

  let newCols = [];
  let newRows = [];

  let rows = [];
  if (cols && cols[0] && _.isArray(cols[0])) {
    _.each(cols, col => {
      if (_.isArray(col)) {
        rows.push(col);
      }
    });
  } else {
    rows.push(cols);
  }

  _.each(rows, row => {
    let newRow = [];
    _.each(row, col => {
      if (markedColsByType[col.type]) {
        let childrenByName = markedColsByType[col.type].childrenByName;
        let newCol = markedColsByType[col.type].node;
        let mobileWidth = col.mobileWidth || col.width;
        applyColumnWidth(newCol.style, col.width, mobileWidth);

        let stickyWidth = col.stickyWidth ? col.stickyWidth : col.width;
        let mobileStickyWidth = col.stickyWidth ? col.stickyWidth : mobileWidth;
        if (stickyWidth) {
          let sticky = {
            ancestor: {
              sticky: applyColumnWidth({}, stickyWidth, mobileStickyWidth),
            },
          };
          _.merge(newCol.style, sticky);
        }
        _.each(_.get(col, 'node.children', []), child => {
          if (!_.has(childrenByName, child.name)) {
            newCol.children.push(child);
          }
        });

        newRow.push(newCol);
      } else {
        if (col.type === 'custom' && !col.node.children.length) {
          col.node.children.push({
            name: 'hop-button-group',
            children: [
              {
                name: 'hop-button',
                props: {
                  text: 'Start Now!',
                },
              },
            ],
          });
        }
        newRow.push(_.cloneDeep(col.node));
      }

      if (col.type === 'spacing' && !col.node.children.length) {
        col.node.children.push({
          name: 'hop-spacer',
        });
      }
    });
    newRows.push(newRow);
  });

  let oldRows = _.cloneDeep(getRows(node, sticky));

  for (var i = 0; i < newRows.length; i++) {
    if (oldRows[i]) {
      oldRows[i].children = newRows[i];
      newRows[i] = _.merge(oldRows[i], CComponentNavigation.rowDefaults);
    } else {
      newRows[i] = {
        name: ELEMENTS.ROW,
        ...CComponentNavigation.rowDefaults,
        children: newRows[i],
      };
    }
  }


  store.dispatch('page/EMPTY_NODE', {
    id: node.id,
    children: !sticky,
    slot: sticky ? 'sticky' : undefined,
  });

  store.dispatch('page/ADD_NODE', {
    parentId: node.id,
    element: newRows,
    slot: sticky ? 'sticky' : undefined,
  });

  let parent = comp.getNodeById(node.id);

  if (sticky) {
    parent = node.slots.sticky[0];
  }
  _.each(_.get(parent, 'children', []), row => {
    _.each(_.get(row, 'children', []), col => {
      _.each(_.get(col, 'children', []), child => {
        applyElementStyle.call(comp, type, sticky, child);
      });
    });
  });

  if (!sticky && layout && layout.stickyLayout) {
    applyLayout.call(this, layout.stickyLayout, node, true);
  }
};

const layoutTypes = sticky => {
  return sticky
    ? CComponentNavigation.NavLayoutsSticky
    : CComponentNavigation.NavLayouts;
};

const matchLayout = (node, sticky = false) => {
  if (sticky) {
    let stickySlot = _.get(node, 'slots.sticky', []);
    if (_.isEmpty(stickySlot)) {
      return CComponentNavigation.NavLayoutsEnum.SAME;
    }
  }

  let existingNames = getColsStructure(node, sticky);
  let type = CComponentNavigation.NavLayoutsEnum.CUSTOM;
  _.each(layoutTypes(sticky), ({ cols, structure }, name) => {
    if (_.isEqual(existingNames, structure)) {
      type = name;
      return false;
    }
  });

  return type;
};

export { matchLayout, applyLayout };
