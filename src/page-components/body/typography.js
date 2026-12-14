import typography from '@/common/node-structure/styles/typography';

let commonDefault = {
  ...typography.default,
  family: 'Open Sans',
  margin: {
    bottom: {
      value: '16',
      unit: 'px',
    },
    top: {
      value: '',
      unit: 'px',
    },
  },
};

let defaultText = {
  ...commonDefault,
  size: {
    value: '16',
    unit: 'px',
  },
  lineHeight: {
    value: '1.6',
    unit: '',
  },
  weight: 400,
  color: '${theme.colors.5|variant1}',
  media: {
    mobile: {
      size: {
        value: '14',
        unit: 'px',
      },
    },
  },
};

let defaultLink = {
  family: 'Open Sans',
  size: {
    value: '1',
    unit: 'em',
  },
  lineHeight: {
    value: '1.5',
    unit: '',
  },
  weight: 400,
  color: '#03a9f4',
  decoration: 'none',
};

let lightHeadingWeight = {
  weight: '300',
};

let boldHeadingWeight = {
  weight: '600',
};

let headingDefault = {
  ...commonDefault,
  color: '${theme.colors.5|variant3}',
};

let defaultHeadings = {
  h1: {
    ...headingDefault,
    ...lightHeadingWeight,
    size: {
      value: '3.375',
      unit: 'em',
    },
    lineHeight: {
      value: '1.26',
      unit: '',
    },
  },

  h2: {
    ...headingDefault,
    ...lightHeadingWeight,
    size: {
      value: '2.625',
      unit: 'em',
    },
    lineHeight: {
      value: '1.143',
      unit: '',
    },
  },

  h3: {
    ...headingDefault,
    ...lightHeadingWeight,
    size: {
      value: '2.25',
      unit: 'em',
    },
    lineHeight: {
      value: '1.25',
      unit: '',
    },
  },

  h4: {
    ...headingDefault,
    ...boldHeadingWeight,
    size: {
      value: '1.25',
      unit: 'em',
    },
    lineHeight: {
      value: '1.6',
      unit: '',
    },
  },

  h5: {
    ...headingDefault,
    ...boldHeadingWeight,
    size: {
      value: '1.125',
      unit: 'em',
    },

    lineHeight: {
      value: '1.55',
      unit: '',
    },
  },

  h6: {
    ...headingDefault,
    ...boldHeadingWeight,
    size: {
      value: '1',
      unit: 'em',
    },

    lineHeight: {
      value: '1.6',
      unit: '',
    },
  },
};

const typographyDefaults = {
  holders: {
    a: {
      ...defaultLink,
    },
    p: {
      ...defaultText,
    },
    lead: {
      ...commonDefault,
      color: '${theme.colors.5|variant2}',
      size: {
        value: '1.25',
        unit: 'em',
      },
      lineHeight: {
        unit: '',
        value: '1.5',
      },
      weight: 300,
    },
    blockquote: {
      ...defaultText,
    },
    ...defaultHeadings,
  },
};

export { typographyDefaults };
