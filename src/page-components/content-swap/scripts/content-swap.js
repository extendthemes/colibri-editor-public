var pfx = ['webkit', 'moz', 'MS', 'o', ''];
let PrefixedEvent = (element, type, callback) => {
  for (var p = 0; p < pfx.length; p++) {
    if (!pfx[p]) {
      type = type.toLowerCase();
    }
    element.addEventListener(pfx[p] + type, callback, false);
  }
};

(function($, Colibri) {
  var className = 'content-swap';

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {
      data: {
        blockAnimationClass: 'cs-block-animation',
      },
    };
    Colibri.apply(this, arguments);

    this.start();
  };

  Component.prototype = {
    start() {
      this.$hover = this.$element.find('[data-hover]');
      this.$normal = this.$element.find('[data-normal]');
      this.isAnimating = false;
      this.runBack = false;
      this.entering = false;
      let hoverClass = this.opts.data.hoverEffect.replace('In', 'Out');
      this.endEffectClass = `${hoverClass}EndEffect`;
      this.$normal.removeClass(
        `${this.opts.data.hoverEffect} ${this.opts.data.hoverEffect}In ${
          this.opts.data.hoverEffect
        }Out`,
      );
      this.$hover.removeClass(
        `${this.opts.data.hoverEffect} ${this.opts.data.hoverEffect}In ${
          this.opts.data.hoverEffect
        }Out`,
      );

      if (this.isFlipEffect()) {
        let hoverClass = this.opts.data.hoverEffect.replace('In', 'Out');
        let normalClass = hoverClass.replace('Back', 'Front');
        let blockAnimationClass = this.opts.data.blockAnimationClass;
        this.$hover.addClass(`${blockAnimationClass} ${hoverClass}`);
        this.$normal.addClass(`${blockAnimationClass} ${normalClass}`);
      }

      let component = this;

      if (!window.wp || !window.wp.customize) {
        if (this.opts.data.hoverEffect.toLowerCase().indexOf('slide') !== -1) {
          this.$normal.parent().css('overflow', 'hidden');
        }
      }
      this.$element.css('transform', 'translateZ(0)');
      this.$element.hover(
        $.debounce($.proxy(this.onMouseOver, this), 50),
        $.debounce($.proxy(this.onMouseOut, this), 50),
      );

      PrefixedEvent(this.$hover[0], 'AnimationStart', () => {
        component.isAnimating = true;
      });

      PrefixedEvent(this.$hover[0], 'AnimationEnd', () => {
        component.isAnimating = false;
        let effect = this.opts.data.hoverEffect;
        let effectOut = effect.replace('In', 'Out');

        if (this.$hover.hasClass(effectOut) && !this.isFlipEffect()) {
          this.$hover.css('display', 'none');
        }

        if (component.runBack) {
          component.startOutAnimation();
        }
      });

      this.$hover.css({ position: 'absolute' });

      if (!this.isFlipEffect()) {
        this.$hover.css('display', 'none');
      } else {
        this.$hover.css('display', '');
      }
    },
    isFlipEffect() {
      return this.$hover.parent().hasClass('flipper');
    },
    toggleExecuteBack(value) {
      this.runBack = value;
    },

    onMouseOver() {
      this.toggleExecuteBack(false);
      this.isAnimating = true;
      this.startOverAnimation();
    },

    onMouseOut() {
      if (this.isAnimating) {
        this.toggleExecuteBack(true);
        return;
      }

      this.isAnimating = true;
      this.startOutAnimation();
    },

    startOverAnimation() {
      var effect = this.opts.data.hoverEffect;
      var effectOut = effect.replace('In', 'Out');
      var effectIn = effect.replace('Out', 'In');

      var normalEffectOut = effectOut.replace('Back', 'Front');
      var normalEffectIn = effectIn.replace('Back', 'Front');

      if (this.isFlipEffect()) {
        this.$hover.removeClass(this.opts.data.blockAnimationClass);
        this.$normal.removeClass(this.opts.data.blockAnimationClass);
      }

      this.$hover.removeClass(effectOut);
      this.$hover.addClass(effectIn);
      this.$hover.css({ display: '' });

      this.$normal.removeClass(normalEffectOut);
      this.$normal.addClass(normalEffectIn);
    },

    startOutAnimation() {
      var effect = this.opts.data.hoverEffect;
      var effectIn = effect.replace('Out', 'In');
      var effectOut = effect.replace('In', 'Out');

      var normalEffectOut = effectOut.replace('Back', 'Front');
      var normalEffectIn = effectIn.replace('Back', 'Front');

      this.$hover.removeClass(effectIn);
      this.$hover.addClass(effectOut);

      this.$normal.removeClass(normalEffectIn);
      this.$normal.addClass(normalEffectOut);
    },
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
