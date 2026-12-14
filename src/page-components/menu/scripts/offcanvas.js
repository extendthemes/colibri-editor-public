(function ($, Colibri) {
  var className = 'offcanvas';

  var Component = function (element, options) {
    this.namespace = 'offcanvas';
    this.defaults = {
      target: null,
      push: true,
      width: '250px',
      direction: 'left',
      toggleEvent: 'click',
      clickOutside: true,
      animationOpen: 'slideInLeft',
      animationClose: 'slideOutLeft',
      callbacks: ['open', 'opened', 'close', 'closed'],
      offcanvasOverlayId: null,
      $overlayElement: null,
      targetId: null,
    };

    Colibri.apply(this, arguments);

    this.utils = new Colibri.Utils();
    this.detect = new Colibri.Detect();

    this.start();
  };

  Component.prototype = {
    start() {
      if (!this.hasTarget()) {
        return;
      }
      var overlayId = this.opts.offcanvasOverlayId;
      var $overlayElement = $('#' + overlayId + '.offscreen-overlay');
      this.opts.$overlayElement = $overlayElement;


      this.buildTargetWidth();
      this.buildAnimationDirection();

      this.$close = this.getCloseLink();
      this.$element.on(
        this.opts.toggleEvent + '.' + this.namespace,
        $.proxy(this.toggle, this),
      );
      this.$target.addClass('offcanvas');
      this.$target.trigger('colibri.offcanvas.ready');

      this.moveOffcanvasToBody();

      this.addOffcanvasOverlayLogic();
    },
    stop() {
      this.closeAll();
      this.removeOffcanvasElements();
      this.$element.off('.' + this.namespace);
      if (this.$close) {
        this.$close.off('.' + this.namespace);
      }
      $(document).off('.' + this.namespace);
    },
    removeOffcanvasElements() {

      this.$target.remove();
      this.opts.$overlayElement.remove();

    },
    moveOffcanvasToBody() {
      var offcanvasPanel = this.$target[0];
      document.body.appendChild(offcanvasPanel);

      var overlayElement = this.opts.$overlayElement[0];
      document.body.appendChild(overlayElement);
    },
    addOffcanvasOverlayLogic() {
      var $overlayElement = this.opts.$overlayElement;
      var $offCanvasWrapper = this.$target;

      if ($offCanvasWrapper.length) {
        $overlayElement.on('scroll touchmove mousewheel', function (e) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        });

        $offCanvasWrapper.on('colibri.offcanvas.open', function () {
          $overlayElement.addClass('h-offcanvas-opened');
        });

        $offCanvasWrapper.on('colibri.offcanvas.close', function () {
          $overlayElement.removeClass('h-offcanvas-opened');
        });
      }
    },
    toggle(e) {
      if (this.isOpened()) {
        this.close(e);
      } else {
        this.open(e);
      }
    },
    buildTargetWidth() {
      this.opts.width =
        $(window).width() < parseInt(this.opts.width)
          ? '100%'
          : this.opts.width;
    },
    buildAnimationDirection() {
      if (this.opts.direction === 'right') {
        this.opts.animationOpen = 'slideInRight';
        this.opts.animationClose = 'slideOutRight';
      }
    },
    getCloseLink() {
      return this.$target.find('.close');
    },
    open(e) {
      if (e) {
        e.preventDefault();
      }

      if (!this.isOpened()) {
        this.closeAll();
        this.callback('open');

        this.$target.addClass('offcanvas-' + this.opts.direction);
        this.$target.css(
          'width',
          Math.min(parseInt(this.opts.width), window.innerWidth - 100),
        );
        this.$target.css(
          'right',
          '-' + Math.min(parseInt(this.opts.width), window.innerWidth - 100),
        );

        this.pushBody();

        this.$target.trigger('colibri.offcanvas.open');
        Colibri.animate(
          this.$target,
          this.opts.animationOpen,
          $.proxy(this.onOpened, this),
        );
        this.$element.trigger('colibri.offcanvas.open');
      }
    },
    closeAll() {
      var $elms = $(document).find('.offcanvas');
      if ($elms.length !== 0) {
        $elms.each(function () {
          var $el = $(this);

          if ($el.hasClass('open')) {
            $el.css('width', '');
            Colibri.animate($el, 'hide');
            $el.removeClass('open offcanvas-left offcanvas-right');
          }
        });

        $(document).off('.' + this.namespace);
        $('body').css('left', '');
      }
    },
    close(e) {
      if (e) {
        var $el = $(e.target);
        var isTag =
          $el[0].tagName === 'A' ||
          $el[0].tagName === 'BUTTON' ||
          $el.parents('a').length;
        if (
          isTag &&
          $el.closest('.offcanvas').length !== 0 &&
          !$el.hasClass('close')
        ) {
          return;
        }

        e.preventDefault();
      }

      if (this.isOpened()) {
        this.callback('close');
        this.pullBody();
        this.$target.trigger('colibri.offcanvas.close');
        Colibri.animate(
          this.$target,
          this.opts.animationClose,
          $.proxy(this.onClosed, this),
        );
      }
    },
    isOpened() {
      return this.$target.hasClass('open');
    },
    onOpened() {
      const isInsideCustomizer = window.wp && window.wp.customize;
      if (!isInsideCustomizer) {
        this.$target
          .find('a')
          .eq(0)
          .focus();
      }

      if (this.opts.clickOutside) {
        $(document).on(
          'click.' + this.namespace + ' tap.' + this.namespace,
          $.proxy(this.close, this),
        );
      }
      if (this.detect.isMobileScreen()) {
        $('html').addClass('no-scroll');
      }

      $(document).on(
        'keyup.' + this.namespace,
        $.proxy(this.handleKeyboard, this),
      );

      $(document).on(
        'keydown.' + this.namespace,
        $.proxy(this.handleKeyDown, this),
      );
      this.$close.on('click.' + this.namespace, $.proxy(this.close, this));

      this.$target.addClass('open');
      this.callback('opened');
    },
    onClosed() {
      if (this.detect.isMobileScreen()) {
        $('html').removeClass('no-scroll');
      }

      this.$target
        .css('width', '')
        .removeClass('offcanvas-' + this.opts.direction);

      this.$close.off('.' + this.namespace);
      $(document).off('.' + this.namespace);

      this.$target.removeClass('open');
      this.callback('closed');

      this.$target.trigger('colibri.offcanvas.closed');
    },
    handleKeyboard(e) {
      if (e.which === 27) {
        if (document.activeElement) {
          if ($(document.activeElement).closest('.offcanvas').length) {
            this.$element.focus();
          }
        }
        this.close();
      }

    },

    handleKeyDown(e) {

      if (e.which === 9) {
        let $links = this.$target.find('a:visible');
        let isShift = e.shiftKey;

        if ($links.last().is(e.target) && !isShift) {
          $links.first().focus();
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        if ($links.first().is(e.target) && isShift) {
          $links.last().focus();
          e.preventDefault();
          e.stopPropagation();
          return;
        }

      }
    },

    pullBody() {
      if (this.opts.push) {
        $('body').animate({left: 0}, 350, function () {
          $(this).removeClass('offcanvas-push-body');
        });
      }
    },
    pushBody() {
      if (this.opts.push) {
        var properties =
          this.opts.direction === 'left'
            ? {left: this.opts.width}
            : {left: '-' + this.opts.width};
        $('body')
          .addClass('offcanvas-push-body')
          .animate(properties, 200);
      }
    },
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;

  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
