import { defaultNodeStructure } from '@/common/node-structure';

let verticalInsidePadding = {
  unit: 'px',
  value: '15',
};

let horizontalInsidePadding = {
  unit: 'px',
  value: '30',
};

let insidePadding = {
  top: verticalInsidePadding,
  bottom: verticalInsidePadding,
  right: horizontalInsidePadding,
  left: horizontalInsidePadding,
};
let borderRadius = {
  radius: {
    left: {
      value: '56',
      unit: 'px',
    },
    right: {
      value: '56',
      unit: 'px',
    },
  },
};
let border = {
  top: borderRadius,
  bottom: borderRadius,
};
let typography = {
  size: {
    unit: 'px',
    value: 14,
  },
};
let style = {
  border,
  padding: insidePadding,
  typography,
};

export default defaultNodeStructure({
  style,
});
