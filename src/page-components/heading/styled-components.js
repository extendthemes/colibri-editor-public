const styledComponents = [
  {
    value: '',
    selector: 'p, h1, h2, h3, h4, h5, h6',
    default: true,
  },
  {
    name: 'svgShape',
    value: 'svgShape',
    selector: '.text-wrapper-fancy svg path',
    internal: true,
  },
  {
    value: 'outer',
    name: 'outer',
    internal: true,
    container: true,
    selector: ' > .h-heading__outer',
  },
];

export default styledComponents;
