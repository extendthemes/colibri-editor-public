let typography = {
  size: {
    unit: 'px',
    value: '14',
  },
  weight: '600',
  transform: 'uppercase',
  lineHeight: {
    value: '1',
    unit: '',
  },
  letterSpacing: {
    value: '1',
    unit: 'px',
  },
};

let verticalPadding = {
  unit: 'px',
  value: '15',
};

let horizontalSpacing = {
  unit: 'px',
  value: '30',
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
