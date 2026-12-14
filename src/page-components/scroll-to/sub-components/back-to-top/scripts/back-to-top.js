(function($, Colibri) {
  var className = 'back-to-top';

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {
      data: {
        stickToBottom: false,
        showOnScroll: false,
        showAfterPercentage: 10,
        visibleClass: 'h-back-to-top--show-on-scroll--visible',
        arrowSelector: '',
        scrollTargetSelector: '',
      },
    };
    Colibri.apply(this, arguments);
    this.bindedScrollListener = this.scrollListener.bind(this);
    this.bindedResizeListener = this.resizeListener.bind(this);
    window.addResizeListener(document.body, this.bindedResizeListener);
    this.start();
  };

  Component.prototype = {
    start() {
      if (this.isInvalidState()) {
        return;
      }
      this.addPositionLogic();
      this.addLink();
    },
    resizeListener() {
      this.restart();
    },
    addPositionLogic() {
      this.initTarget();
      this.$target.removeClass(this.opts.data.visibleClass);

      if (!this.$target.get(0).parentNode) {
        return;
      }

      if (this.opts.data.stickToBottom) {
        this.moveToBody();
      }
      if (this.opts.data.stickToBottom && this.opts.data.showOnScroll) {
        window.addEventListener('scroll', this.bindedScrollListener);
        this.bindedScrollListener();
      }
    },

    addLink() {
      this.$arrow = this.$element.find(this.opts.data.arrowSelector);
      let $scrollTarget = Colibri.findBySelector(this.opts.data.scrollTargetSelector);
      this.$arrow.smoothScrollAnchor({
        target: $scrollTarget,
      });
    },
    initTarget() {
      this.$target = this.$element.closest('.h-scroll-to__outer');
    },
    stop() {
      window.removeEventListener('scroll', this.bindedScrollListener);
      if (this.$arrow) {
        this.$arrow.off('click.smooth-scroll tap.smooth-scroll');
      }
    },
    isInvalidState() {
      if (
        !(
          this.opts.data &&
          this.opts.data.showAfterPercentage &&
          this.opts.data.arrowSelector &&
          this.opts.data.scrollTargetSelector
        )
      ) {
        return true;
      }

      if (
        Colibri.isCustomizerPreview() &&
        this.$element.attr('is-preview') === 'true'
      ) {
        return true;
      }
      return false;
    },
    moveToBody() {
      let target = this.$target.get(0);
      if (!target) {
        return;
      }
      document.body.appendChild(target);
    },
    disableScript() {
      this.removeResizeListener();
      this.removeNode();
    },
    removeNode() {
      this.initTarget();
      let target = this.$target.get(0);
      if (!target || !target.parentNode) {
        return;
      }

      target.parentNode.removeChild(target);
    },
    removeResizeListener() {
      window.removeResizeListener(document.body, this.bindedResizeListener);
    },
    scrollListener() {
      let scrollPercentage = this.getScrollPercent();
      let visibleClass = this.opts.data.visibleClass;
      if (
        scrollPercentage >=
        Number.parseFloat(this.opts.data.showAfterPercentage)
      ) {
        if (!this.$target.hasClass(visibleClass)) {
          this.$target.addClass(visibleClass);
        }
      } else {
        if (this.$target.hasClass(visibleClass)) {
          this.$target.removeClass(visibleClass);
        }
      }
    },
    restart() {
      this.stop();
      this.start();
    },
    getScrollPercent() {
      let h = document.documentElement,
        st = 'scrollTop',
        sh = 'scrollHeight',
        scrollTop = h[st];

      let headerHeight = $('.h-hero').outerHeight();
      let scrollHeight = h[sh] - headerHeight;
      let scrollTopFromHeader = scrollTop - headerHeight + h.clientHeight;
      scrollTopFromHeader = Math.max(scrollTopFromHeader, 0);
      return (scrollTopFromHeader / scrollHeight) * 100;
    },
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
