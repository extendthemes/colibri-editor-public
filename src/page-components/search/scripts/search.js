(function($, Colibri) {
  var className = 'search';

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {};
    Colibri.apply(this, arguments);
    this.start();
  };

  Component.prototype = {
    start() {
      if (this.$element.attr('light-box') === 'showLightBox') {
        this.$element
          .find('.colibri_search_button')
          .click({ element: this.$element }, this.showLightBox.bind(this));
      }
    },
    showLightBox(event) {
      let element = event.data.element;
      let styleClass = this.opts ? this.opts.styleClass : null;
      let $fancyBoxContainer;
      $.fancybox.open($(element).html(), {
        baseClass: 'colibri_logo_fancybox',
        beforeLoad() {
          $fancyBoxContainer = $('.fancybox-container');
          $fancyBoxContainer.addClass(styleClass);
        },
        afterClose() {
          if ($fancyBoxContainer) {
            $fancyBoxContainer.removeClass(styleClass);
          }
        },
      });
    },
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
