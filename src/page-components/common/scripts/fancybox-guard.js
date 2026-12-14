import { safeMediaUrl } from '../background/scripts/video/handlers/safe-url';

(function($) {
  var mediaTypes = ['image', 'iframe', 'video'];
  var inlineSelector = /^#[A-Za-z][\w-]*$/;

  function pickType(value) {
    return mediaTypes.indexOf(value) !== -1 ? value : undefined;
  }

  function toItem(element) {
    var $element = $(element);
    var rawSrc = $element.attr('data-src') || $element.attr('href') || '';
    var type = $element.attr('data-type');
    var item;

    if (
      (type === 'inline' || (!type && rawSrc.charAt(0) === '#')) &&
      inlineSelector.test(rawSrc)
    ) {
      item = { type: 'inline', src: rawSrc };
    } else {
      var src = safeMediaUrl(rawSrc);
      if (!src) {
        return null;
      }
      item = { src };
      type = pickType(type);
      if (type) {
        item.type = type;
      }
    }

    item.opts = { $orig: $element };

    var defaultType = pickType($element.attr('data-default-type'));
    if (defaultType) {
      item.opts.defaultType = defaultType;
    }

    return item;
  }

  function open(event) {
    if (event.isDefaultPrevented()) {
      return;
    }
    event.preventDefault();

    var $trigger = $(event.currentTarget);
    var current = $.fancybox.getInstance();
    if (current && current.$trigger && current.$trigger.is($trigger)) {
      return;
    }

    var group = $trigger.attr('data-fancybox') || '';
    var $elements = group
      ? $('[data-fancybox]').filter(function() {
          return this.getAttribute('data-fancybox') === group;
        })
      : $trigger;

    var items = [];
    var index = -1;
    $elements.each(function() {
      var item = toItem(this);
      if (!item) {
        return;
      }
      if (this === $trigger[0]) {
        index = items.length;
      }
      items.push(item);
    });

    if (index === -1) {
      return;
    }

    var instance = $.fancybox.open(items, {}, index);
    if (instance) {
      instance.$trigger = $trigger;
    }
  }

  function guard() {
    if (!$.fancybox) {
      return;
    }
    $(document)
      .off('click.fb-start', '[data-fancybox]')
      .on('click.fb-start', '[data-fancybox]', open);
  }

  guard();
  $(guard);
})(jQuery);
