import linksDefineSamePage from '@/common/utils/links-define-same-page';

(function($) {
  function inCustomizer() {
    return Colibri.isCustomizerPreview();
  }

  if (window.location.hash === '#page-top') {
    changeUrlHash('', 5);
  }

  var __toCheckOnScroll = {
    items: {},
    eachCategory(callback) {
      for (var id in this.items) {
        if (!this.items.hasOwnProperty(id)) {
          continue;
        }

        callback(this.items[id]);
      }
    },
    addItem(id, item) {
      if (!this.items[id]) {
        this.items[id] = [];
      }

      this.items[id].push(item);
    },
    all() {
      var result = [];

      for (var id in this.items) {
        if (!this.items.hasOwnProperty(id)) {
          continue;
        }

        result = result.concat(this.items[id]);
      }

      return result;
    },
  };
  var __alreadyScrolling = false;

  function getScrollToValue(elData) {
    var offset = !isNaN(parseFloat(elData.options.offset))
      ? elData.options.offset
      : elData.options.offset.call(elData.target);
    var scrollToValue =
      elData.target.offset().top - offset - $('body').offset().top;

    return scrollToValue;
  }

  function changeUrlHash(hash, timeout) {
    if (
      hash === location.hash.replace('#', '') ||
      (hash === 'page-top' && '' === location.hash.replace('#', ''))
    ) {
      return;
    }

    setTimeout(function() {
      if (hash) {
        if (hash === 'page-top') {
          hash = ' ';
        } else {
          hash = '#' + hash;
        }
      } else {
        hash = ' ';
      }
      if (history && history.replaceState) {
        history.replaceState({}, '', hash);
      }
    }, timeout || 100);
  }

  function scrollItem(elData) {
    if (__alreadyScrolling) {
      return;
    }

    __alreadyScrolling = true;
    var scrollToValue = getScrollToValue(elData);

    $('html, body').animate(
      { scrollTop: scrollToValue },
      {
        easing: 'linear',
        complete() {
          var scrollToValue = getScrollToValue(elData);
          $('html, body').animate(
            { scrollTop: scrollToValue },
            {
              easing: 'linear',
              duration: 100,
              complete() {
                __alreadyScrolling = false;
                changeUrlHash(elData.id, 5);
              },
            },
          );
        },
      },
    );
  }

  function getPageBaseUrl() {
    return [location.protocol, '//', location.host, location.pathname].join('');
  }

  function fallbackUrlParse(url) {
    return url.split('?')[0].split('#')[0];
  }

  function getABaseUrl(element) {
    var href = jQuery(element)[0].href || '';
    var url = '#';

    try {
      var _url = new window.URL(href);
      url = [_url.protocol, '//', _url.host, _url.pathname].join('');
    } catch (e) {
      url = fallbackUrlParse(href);
    }

    return url;
  }

  function getTargetForEl(element) {
    var targetId = (element.attr('href') || '').split('#').pop(),
      hrefBase = getABaseUrl(element),
      target = null,
      pageURL = getPageBaseUrl();

    if (hrefBase.length && hrefBase !== pageURL) {
      return target;
    }

    if (targetId.trim().length) {
      try {
        target = $('[id="' + targetId + '"]');
      } catch (e) {
        console.log('error scrollSpy', e);
      }
    }

    if (target && target.length) {
      return target;
    }

    return null;
  }

  $.fn.smoothScrollAnchor = function(options) {
    if (inCustomizer()) {
      return;
    }

    var elements = $(this);

    options = jQuery.extend(
      {
        offset() {
          var $fixed = $('.h-navigation_sticky');
          if ($fixed.length) {
            return $fixed[0].getBoundingClientRect().height;
          }

          return 0;
        },
      },
      options,
    );

    elements.each(function() {
      var element = $(this);

      if (
        !options.target &&
        !linksDefineSamePage(document.location.href, this.href)
      ) {
        return;
      }

      var target = options.target || getTargetForEl(element);
      if (target && target.length && !target.attr('skip-smooth-scroll')) {
        let targetId = target.attr('id');
        let targetSel = null;
        if (targetId) {
          targetSel = '[id="' + targetId.trim() + '"]';
        }
        var elData = {
          element,
          options,
          target,
          targetSel: options.targetSel || targetSel,
          id: (target.attr('id') || '').trim(),
        };

        element
          .off('click.smooth-scroll tap.smooth-scroll')
          .on('click.smooth-scroll tap.smooth-scroll', function(event) {
            if (
              $(this).data('skip-smooth-scroll') ||
              $(event.target).data('skip-smooth-scroll')
            ) {
              return;
            }

            event.preventDefault();

            if (!$(this).data('allow-propagation')) {
              event.stopPropagation();
            }

            scrollItem(elData);

            if (elData.options.clickCallback) {
              elData.options.clickCallback.call(this, event);
            }
          });
      }
    });
  };

  $.fn.scrollSpy = function(options) {
    if (inCustomizer()) {
      return;
    }

    var elements = $(this);
    var id = 'spy-' + parseInt(Date.now() * Math.random());

    elements.each(function() {
      var element = $(this);
      let settings = jQuery.extend(
        {
          onChange() {},
          onLeave() {},
          clickCallback() {},
          smoothScrollAnchor: false,
          offset: 0,
        },
        options,
      );

      if (element.is('a') && (element.attr('href') || '').indexOf('#') !== -1) {
        var target = getTargetForEl(element);

        if (target && !target.attr('skip-scroll-spy')) {
          var elData = {
            element,
            options: settings,
            target,
            targetSel: '[id="' + target.attr('id').trim() + '"]',
            id: target.attr('id').trim(),
          };
          __toCheckOnScroll.addItem(id, elData);
          element.data('scrollSpy', elData);

          if (options.smoothScrollAnchor) {
            element.smoothScrollAnchor(options);
          }
        }
      }
    });
  };

  function update() {
    __toCheckOnScroll.eachCategory(function(items) {
      var ordered = items.sort(function(itemA, itemB) {
        return itemA.target.offset().top - itemB.target.offset().top;
      });
      var lastItem = ordered
        .filter(function(item) {
          var scrollY =
            window.pageYOffset !== undefined
              ? window.pageYOffset
              : (
                  document.documentElement ||
                  document.body.parentNode ||
                  document.body
                ).scrollTop;
          return (
            item.target.offset().top <= scrollY + window.innerHeight * 0.25
          );
        })
        .pop();
      ordered.forEach(function(item) {
        if (lastItem && item.element.is(lastItem.element)) {
          changeUrlHash(item.id, 5);
          item.options.onChange.call(item.element);
        } else {
          item.options.onLeave.call(item.element);
        }
      });
    });
  }

  function goToCurrentHash() {
    var hash = window.location.hash.replace('#', '');
    var currentItem = __toCheckOnScroll.all().filter(function(item) {
      return (
        item.targetSel === '[id="' + decodeURIComponent(hash).trim() + '"]'
      );
    });

    $(window).on('load', function() {
      if (currentItem.length) {
        scrollItem(currentItem[0]);
      }
      update();
    });
  }

  if (!inCustomizer()) {
    $(window).scroll(update);

    $(window).bind('smoothscroll.update', update);

    $(window).bind('smoothscroll.update', goToCurrentHash);

    $(goToCurrentHash);
  }
})(jQuery);
