let typography = {
  size: {
    unit: 'px',
    value: '11',
  },
  weight: '600',
  lineHeight: {
    value: '1',
    unit: '',
  },
  transform: '',
  letterSpacing: {
    value: '1',
    unit: 'px',
  },
};

let verticalPadding = {
  unit: 'px',
  value: '8',
};

let horizontalSpacing = {
  unit: 'px',
  value: '20',
};
let padding = {
  top: verticalPadding,
  bottom: verticalPadding,
  left: horizontalSpacing,
  right: horizontalSpacing,
};

let iconSize = typography.size;

let defaultValue = {
  padding,
  typography,
  descendants: {
    icon: {
      size: iconSize,
    },
  },
};
export { padding, typography, iconSize };
export default defaultValue;
