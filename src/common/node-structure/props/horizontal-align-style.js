const HORIZONTAL_ALIGN_VALUES = {
  LEFT: 'flex-start',
  CENTER: 'center',
  RIGHT: 'flex-end',
};

let HORIZONTAL_ALIGN_OPTIONS = [
  {
    value: HORIZONTAL_ALIGN_VALUES.LEFT,
    label: 'Left',
    iconPath: 'font-awesome/align-left',
  },
  {
    value: HORIZONTAL_ALIGN_VALUES.CENTER,
    label: 'Center',
    iconPath: 'font-awesome/align-center',
  },
  {
    value: HORIZONTAL_ALIGN_VALUES.RIGHT,
    label: 'Right',
    iconPath: 'font-awesome/align-right',
  },
];

export { HORIZONTAL_ALIGN_VALUES, HORIZONTAL_ALIGN_OPTIONS };
