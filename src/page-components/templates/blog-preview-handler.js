import { storePathWatch } from '@/page-components/common/helpers/store-path-watch';

storePathWatch({
  path: 'site/THEME_GLOBAL.templates.blog',
  child_path: 'props.descendants.section.width',
  watcher(value, oldValue) {
    let classes = {
      'full-width': 'h-section-fluid-container',
      boxed: 'h-section-boxed-container',
    };
    let sectionInner = document.querySelector('.main-section-inner');

    if (!sectionInner) {
      return;
    }

    let classList = sectionInner.classList;
    classList.replace(classes[oldValue] || '', classes[value]);
  },
});

storePathWatch({
  path: 'site/THEME_GLOBAL.templates.blog',
  child_path: 'props.descendants.row.layout-classes',
  watcher(value, oldValue) {
    let rowOuter = document.querySelector('.main-row'),
      rowInner = document.querySelector('.main-row-inner');

    if (!rowOuter || !rowInner || !value) {
      return;
    }

    let outerClass = rowOuter.getAttribute('class') || '',
      innerClass = rowInner.getAttribute('class') || '';

    if (value.outer_class) {
      outerClass = outerClass.replace(/gutters-row-(.*?)(\S+)/gim, '').trim();
      outerClass += ' ' + value.outer_class.join(' ');
    }

    if (value.inner_class) {
      innerClass = innerClass.replace(/gutters-col-(.*?)(\S+)/gim, '').trim();
      innerClass += ' ' + value.inner_class.join(' ');
    }

    rowOuter.setAttribute('class', outerClass);
    rowInner.setAttribute('class', innerClass);
  },
});

storePathWatch({
  path: 'site/THEME_GLOBAL.templates.blog',
  child_path: 'props.descendants.section.sidebars',
  watcher(value, oldValue) {
    let sidebars = _.keys(value || {});

    _.each(value, (enabled, sidebar) => {
      let sidebarEL = document.querySelector(
        `.colibri-sidebar.blog-sidebar-${sidebar}`,
      );

      if (sidebarEL) {
        sidebarEL.classList.toggle('colibri-force-hide', !enabled);
      }
    });
  },
});
