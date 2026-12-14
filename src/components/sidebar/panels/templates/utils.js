import store from '@/store';

const blogSidebarFallback = (sidebarSide, fallback) => {
  if (sidebarSide === 'right') {
    let partialId = _.get(
      store.getters['site/THEME_DATA'],
      'defaults.partials.sidebar.post',
    );

    return _.get(
      store.getters[`site/THEME_GLOBAL`],
      `visible_partials.sidebar.${partialId}`,
      true,
    );
  }

  return fallback;
};

export { blogSidebarFallback };
