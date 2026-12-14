import debounce from 'lodash.debounce';
(function($) {
  if (!$.throttle) {
    $.throttle = function(fn, threshhold, scope) {
      threshhold || (threshhold = 250);
      var last, deferTimer;
      return function() {
        var context = scope || this;

        var now = +new Date(),
          args = arguments;
        if (last && now < last + threshhold) {
          clearTimeout(deferTimer);
          deferTimer = setTimeout(function() {
            last = now;
            fn.apply(context, args);
          }, threshhold);
        } else {
          last = now;
          fn.apply(context, args);
        }
      };
    };
  }

  if (!$.debounce) {
    $.debounce = debounce;

  }

  if (!$.event.special.tap) {
    $.event.special.tap = {
      setup(data, namespaces) {
        var $elem = $(this);
        $elem
          .bind('touchstart', $.event.special.tap.handler)
          .bind('touchmove', $.event.special.tap.handler)
          .bind('touchend', $.event.special.tap.handler);
      },

      teardown(namespaces) {
        var $elem = $(this);
        $elem
          .unbind('touchstart', $.event.special.tap.handler)
          .unbind('touchmove', $.event.special.tap.handler)
          .unbind('touchend', $.event.special.tap.handler);
      },

      handler(event) {
        var $elem = $(this),
          handleObj = event.handleObj,
          result;
        $elem.data(event.type, 1);
        if (event.type === 'touchend' && !$elem.data('touchmove')) {
          event.type = 'tap';
          result = handleObj.handler.call(this, event);
        } else if ($elem.data('touchend')) {
          $elem.removeData('touchstart touchmove touchend');
        }

        return result;
      },
    };
  }

  if (!$.fn.respondToVisibility) {
    $.fn.respondToVisibility = function(callback) {

      if (
        !('IntersectionObserver' in window) ||
        !('IntersectionObserverEntry' in window) ||
        !('intersectionRatio' in window.IntersectionObserverEntry.prototype)
      ) {
        return null;
      }

      let observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          callback(entry.intersectionRatio > 0);
        });
      });
      observer.observe(this.get(0));
      return observer;
    };
  }
})(window.jQuery);
