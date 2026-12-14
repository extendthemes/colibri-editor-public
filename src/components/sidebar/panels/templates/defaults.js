let desktopTemplateDefaults = {
  templates: {
    blog: {
      style: {},
      props: {},
    },
    woocommerce: {
      props: {
        descendants: {
          section: {
            sidebars: {
              left: true,
            },
          },
        },
      },
      style: {
        descendants: {
          'sidebar-left': {
            columnWidth: {
              custom: {
                unit: '%',
                value: 25,
              },
            },
          },
        },
      },
    },
  },
};
export { desktopTemplateDefaults };
