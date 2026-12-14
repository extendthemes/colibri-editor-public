import columnWidthConfig from '@/page-components/column/styles/column-width';
import _ from '@/common/utils/lodash';

export const AUTO_COLUMN = {
  type: columnWidthConfig.ColumnWidthTypes.FLEX_GROW,
};

const applyColumnWidth = (collector, width, mobileWidth) => {
  return _.merge(collector, {
    descendants: {
      outer: {
        columnWidth: width,
        media: {
          mobile: {
            columnWidth: mobileWidth,
          },
        },
      },
    },
  });
};

const getPercentageColumn = percentage => {
  return {
    type: columnWidthConfig.ColumnWidthTypes.CUSTOM,
    custom: {
      value: percentage,
      unit: '%',
    },
  };
};

const getAutoColumn = () => {
  return {
    type: columnWidthConfig.ColumnWidthTypes.FLEX_GROW,
  };
};

const getFitToContentColumn = () => {
  return {
    type: columnWidthConfig.ColumnWidthTypes.FIT_TO_CONTENT,
  };
};

const getOnlyAutoColumns = number => {
  let result = [];
  for (let i = 0; i < number; i++) {
    result.push(AUTO_COLUMN);
  }
  return result;
};

export {
  applyColumnWidth,
  getPercentageColumn,
  getFitToContentColumn,
  getOnlyAutoColumns,
  getAutoColumn,
};
