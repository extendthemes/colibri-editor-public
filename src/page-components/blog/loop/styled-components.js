const styledComponents = [
  {
    name: 'container',
    value: '',
    default: true,
  },
  {
    value: 'row',
    name: 'row',
    internal: true,
  },
  {
    name: 'outerGaps',
    value: 'outerGaps',
    internal: true,
    selector: " > * > .h-row > [class*='h-col-']",
  },
];

export { styledComponents };
