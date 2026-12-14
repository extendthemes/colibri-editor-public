(function($, Colibri) {
  var className = 'footer-parallax';

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {
      activeClasses: {
        header: 'h-footer-parallax-header-class',
        content: 'h-footer-parallax-content-class',
        footer: 'h-footer-parallax',
        container: 'new-stacking-context',
      },
      selectors: {
        header: ' > .page-header,> .header',
        content: '> .page-content,> .content',
        container: '#page-top',
      },
    };

    this.bindedResizeListener = $.debounce(this.resizeListener.bind(this), 100);

    Colibri.apply(this, arguments);
    this.scriptStarted = false;
    this.initMediaById();
    this.start();
    window.addResizeListener(this.$element.get(0), this.bindedResizeListener);
    setTimeout(() => {
      this.bindedResizeListener();
    }, 5000);
  };

  Component.prototype = {
    start() {
      this.scriptStarted = true;
      this.isEnabled = this.$element.attr('data-enabled');

      this.isEnabled =
        this.isEnabled !== undefined ? this.isEnabled == 'true' : true;
      if (this.getCurrentMedia() !== 'desktop' || !this.isEnabled) {
        return;
      }
      const selectors = this.opts.selectors;
      const activeClasses = this.opts.activeClasses;
      this.$container = Colibri.findBySelector(selectors.container);
      this.$content = this.$container.find(selectors.content).first();
      this.$header = this.$container.find(selectors.header).first();

      this.$container.addClass(activeClasses.container);
      this.$header.addClass(activeClasses.header);
      this.$content.addClass(activeClasses.content);
      this.$element.addClass(activeClasses.footer);

      this.updateSiblingStyle();
    },
    stop() {
      this.scriptStarted = false;
      const activeClasses = this.opts.activeClasses;
      if (!this.$container) {
        return;
      }
      this.$container.removeClass(activeClasses.container);
      this.$header.removeClass(activeClasses.header);
      this.$content.removeClass(activeClasses.content);
      this.$element.removeClass(activeClasses.footer);
      this.$content.css('margin-bottom', '');
    },
    restart() {
      this.stop();
      this.start();
    },
    resizeListener() {
      this.updateSiblingStyle();
      if (this.getCurrentMedia() !== 'desktop') {
        this.stop();
      } else {
        if (this.isEnabled && !this.footerParallaxStarted()) {
          this.start();
        }
      }
    },
    footerParallaxStarted() {
      return this.scriptStarted;
    },
    initMediaById() {
      this.mediaById = {
        desktop: {
          min: 1024,
        },
        tablet: {
          min: 768,
          max: 1023,
        },
        mobile: {
          max: 767,
        },
      };
    },
    isDragging() {
      return !!document.querySelector('body.h-ui-dragging');
    },
    getCurrentMedia() {
      let windowWidth = window.innerWidth;
      let media = null;
      Object.keys(this.mediaById).forEach(mediaId => {
        let limits = this.mediaById[mediaId];
        if (
          (!limits.min || (limits.min && windowWidth >= limits.min)) &&
          (!limits.max || (limits.max && windowWidth <= limits.max))
        ) {
          media = mediaId;
        }
      });
      return media;
    },
    updateSiblingStyle() {

      if(!this.$content){
        return;
      }

      if (!this.footerParallaxStarted()) {
        return;
      }
      let footerHeight = this.$element.outerHeight();
      this.$content.css('margin-bottom', footerHeight + 'px');
    },
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
