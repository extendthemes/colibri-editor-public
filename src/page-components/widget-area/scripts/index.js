(function($, Colibri) {
  var className = 'widget-area';

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {
      componentsWithEffects: [],
    };
    Colibri.apply(this, arguments);

    this.start();
  };

  Component.prototype = {
    start() {
      if (Colibri.isCustomizerPreview()) {
        return;
      }
    },
    stop() {},
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
