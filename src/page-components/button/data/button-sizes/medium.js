let typography = {
  size: {
    unit: 'px',
    value: '12',
  },
  weight: '600',
  lineHeight: {
    value: '1',
    unit: '',
  },
  transform: 'uppercase',
  letterSpacing: {
    value: '1',
    unit: 'px',
  },
};

let verticalPadding = {
  unit: 'px',
  value: '12',
};

let horizontalSpacing = {
  unit: 'px',
  value: '24',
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
