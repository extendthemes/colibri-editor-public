(function($, Colibri) {
  var className = 'fancy-title';

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {
      typeAnimationDurationIn: 0.1,
      typeAnimationDurationOut: 0.1,
      animationDuration: 1,
    };
    Colibri.apply(this, arguments);

    this.start();
  };

  Component.prototype = {
    start() {
      if (this.opts.typeAnimation !== 'rotate-1') {
        return;
      }
      if (this.opts.typeAnimation !== 'type') {
        jQuery(this.$element).animatedHeadline({
          animationType: this.opts.typeAnimation,
          animationDelay: this.opts.animationDuration * 1000,
        });
      } else {
      }
    },
    isIE() {
      let ua = navigator.userAgent;
      var is_ie = ua.indexOf('MSIE ') > -1 || ua.indexOf('Trident/') > -1;
      return is_ie;
    },
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
