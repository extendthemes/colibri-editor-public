let templatesStyledComponents = {};

let addTemplateStyleComponent = (
  value,
  rootSelector,
  { label, sectionSelector, sidebarBaseSelector, sidebars } = {
    label: 'Template',
    sectionSelector: '.main-section',
    sidebarBaseSelector: '.colibri-sidebar',
    sidebars: [],
  },
) => {
  if (!_.isArray(sectionSelector)) {
    sectionSelector = [sectionSelector];
  }

  let styledComponents = [
    {
      value: 'section',
      name: 'section',
      label,
      selector: sectionSelector.join(','),
    },

    {
      value: 'row',
      name: 'row',
      label,
      selector: sectionSelector
        .map(selector => `${selector} .main-row`)
        .join(','),
    },

    {
      value: 'grid',
      name: 'grid',
      label,
      selector: sectionSelector
        .map(selector => `${selector} .main-section-inner`)
        .join(','),
    },
  ];

  sidebars.forEach(sidebar => {
    styledComponents.push({
      value: `sidebar-${sidebar}`,
      name: `sidebar-${sidebar}`,
      label,
      selector: sectionSelector
        .map(
          selector =>
            `${selector} .colibri-sidebar.${sidebarBaseSelector}-${sidebar}`,
        )
        .join(','),
    });
  });

  templatesStyledComponents[value] = {
    rootSelector,
    styledComponents,
  };
};

addTemplateStyleComponent('blog', '', {
  sectionSelector: [
    '.content.colibri-main-content-single .main-section',
    '.content.colibri-main-content-archive .main-section',
  ],
  label: 'Blog',
  sidebarBaseSelector: 'blog-sidebar',
  sidebars: ['right'],
});
addTemplateStyleComponent('woocommerce', '', {
  sectionSelector: [
    '#colibri .content.colibri-woo-main-content-archive .main-section',
  ],
  label: 'Blog',
  sidebarBaseSelector: 'woo-sidebar',
  sidebars: ['left'],
});
export default templatesStyledComponents;
