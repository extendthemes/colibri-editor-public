(function($, Colibri) {
  var className = 'masonry';

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {};
    Colibri.apply(this, arguments);
    this.bindedRestart = $.debounce(this.restart.bind(this), 50);
    this.start();
  };

  function attributeExistsAndFalse($node, attrName) {
    if ($node[0].hasAttribute(attrName) && $node.attr(attrName) != 'true') {
      return true;
    }
  }
  function showMasonry($node) {
    if (
      attributeExistsAndFalse($node, 'data-show-masonry') ||
      attributeExistsAndFalse($node, 'show-masonry')
    ) {
      return false;
    }
    return true;
  }
  Component.prototype = {
    start() {
      let masonry = this.$element;

      if (this.opts.data && this.opts.data.targetSelector) {
        masonry = this.$element.find(this.opts.data.targetSelector);
      }

      this.$masonry = masonry;

      if (!showMasonry(this.$element)) {
        return;
      }

      this.$masonry.masonry({
        itemSelector: '.masonry-item',
        columnWidth: '.masonry-item',
        percentPosition: true,
      });
      this.addEventListeners();
      (function() {
        var images = masonry.find('img');
        var loadedImages = 0;
        var completed = 0;

        function imageLoaded() {
          loadedImages++;
          if (images.length === loadedImages) {
            try {
              masonry.data().masonry.layout();
            } catch (e) {
              console.error(e);
            }
          }
        }

        images.each(function() {
          if (this.complete) {
            completed++;
            imageLoaded();
          } else {
            $(this).on('load', imageLoaded);
            $(this).on('error', imageLoaded);
          }
        });
        if (images.length !== completed) {
          if (document.readyState == 'complete') {
            setTimeout(function() {
              masonry.data().masonry.layout();
            }, 10);
          }
        }

        $(window).on('load', function() {
          masonry.data().masonry.layout();
        });
      })();
    },
    stop() {
      this.removeEventListeners();
      try {
        this.$masonry.masonry('destroy');
      } catch (e) {}
    },
    restart() {
      this.stop();
      this.start();
    },
    addEventListeners() {
      this.$element.on('colibriContainerOpened', this.bindedRestart);
    },
    removeEventListeners() {
      this.$element.off('colibriContainerOpened', this.bindedRestart);
    },
    loadImages() {},
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
