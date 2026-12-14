jQuery(function($) {
  if (window.wp && window.wp.customize) {
    window.wp.customize.selectiveRefresh.bind(
      'render-partials-response',
      function(response) {
        var menuKeys = Object.getOwnPropertyNames(response.contents).filter(
          function(key) {
            return key.indexOf('nav_menu_instance[') !== -1;
          },
        );

        if (menuKeys.length) {
          setTimeout(function() {
            $('[data-colibri-component="dropdown-menu"]').each(function() {
              $(this)
                .data('fn.colibri.dropdownMenu')
                .addMenuScrollSpy(
                  $(this)
                    .find('ul')
                    .eq(0),
                );
            });
          }, 100);
        }
      },
    );
  }
});
