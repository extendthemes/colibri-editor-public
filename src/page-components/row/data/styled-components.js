export default [
  {
    name: 'container',
    value: '',
    default: true,
  },
  {
    name: 'outerGaps',
    value: 'outerGaps',
    internal: true,
    selector: " > * > .h-row > [class*='h-col-']",
  },
  {
    name: 'innerGaps',
    value: 'innerGaps',
    internal: true,
    selector: "> * > .h-row > [class*='h-col-'] > [class*='h-px-']",
  },
];
