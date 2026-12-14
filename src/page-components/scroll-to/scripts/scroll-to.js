(function($, Colibri) {
  var className = 'scrollto';

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {
      data: {
        arrowSelector: '',
        scrollTargetSelector: '',
      },
    };
    Colibri.apply(this, arguments);
    this.start();
  };

  Component.prototype = {
    start() {
      if (
        !(
          this.opts.data &&
          this.opts.data.arrowSelector &&
          this.opts.data.scrollTargetSelector
        )
      ) {
        return;
      }
      this.$arrow = this.$element.find(this.opts.data.arrowSelector);
      let $scrollTarget = Colibri.findBySelector(this.opts.data.scrollTargetSelector);
      this.$arrow.smoothScrollAnchor({
        target: $scrollTarget,
      });
    },
    stop() {
      if (this.$arrow) {
        this.$arrow.off('click.smooth-scroll tap.smooth-scroll');
      }
    },
    restart() {
      this.stop();
      this.start();
    },
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
