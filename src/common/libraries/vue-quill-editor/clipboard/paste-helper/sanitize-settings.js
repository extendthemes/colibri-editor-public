const basicElements = [
  'b',
  'em',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'i',
  'p',
  'span',
  'strong',
  'u',
];

const basicElementsAttributes = basicElements
  .map(element => {
    return { [element]: ['style'] };
  })
  .reduce((result, currentObject) => {
    return Object.assign({}, result, currentObject);
  }, {});

export default {
  elements: ['a'].concat(basicElements),
  attributes: {
    a: ['href', 'style', 'rel', 'target'],
    ...basicElementsAttributes,
  },
  allow_comments: false,
  protocols: {
    a: {
      href: ['ftp', 'http', 'https', 'mailto', Sanitize.RELATIVE],
    },
  },
};
