import linksDefineSamePage from '@/common/utils/links-define-same-page';

(function($, Colibri) {
  var className = 'accordion-menu';

  var arrowRightSvg =
    '<svg aria-hidden="true" data-prefix="fas" data-icon="angle-right" class="svg-inline--fa fa-angle-right fa-w-8" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512"><path fill="currentColor" d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path></svg>';
  var arrowDownSvg =
    '<svg aria-hidden="true" data-prefix="fas" data-icon="angle-down" class="svg-inline--fa fa-angle-down fa-w-10" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path fill="currentColor" d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"></path></svg>';

  arrowRightSvg = `<div data-skip-smooth-scroll="1" class="h-global-transition-disable arrow-wrapper arrow-right">${arrowRightSvg}</div>`;
  arrowDownSvg = `<div data-skip-smooth-scroll="1" class="h-global-transition-disable arrow-wrapper arrow-down">${arrowDownSvg}</div>`;

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {
      menuSelector: '.colibri-menu',
      offCanvasWrapper: '.colibri-menu-container',
      linkSelector: '.menu-item-has-children > a, .page_item_has_children > a',
      linkLeafsSelector:
        'li:not(.menu-item-has-children):not(.page_item_has_children) > a',
      arrowSelector: [
        '.menu-item-has-children > a > .arrow-wrapper, .page_item_has_children > a > .arrow-wrapper',
        '.menu-item-has-children > a > svg, .page_item_has_children > a > svg',
      ].join(','),
      linkSelectorInLink: 'svg',
      $menu: null,
    };

    Colibri.apply(this, arguments);

    this.initBindedFunctions();
    this.initEventListenersData();

    this.start();
  };

  Component.prototype = {
    start() {
      var $menu = this.$element.find(this.opts.menuSelector).first();
      this.opts.$menu = $menu;
      this.addSvgArrows();

      this.opts.$menu.find('a').data('allow-propagation', true);

      this.removeEventListeners();
      this.addEventListeners();
      this.addFocusListener();
      this.addMenuScrollSpy($menu);
    },
    initBindedFunctions() {
      this.debounceApplyDropdownLogic = $.debounce(
        this.applyDropdownLogic.bind(this),
        10,
      );
      this.bindedLinkEventHandler = this.linkEventHandler.bind(this);
      this.bindedLinkArrowEventHandler = this.linkArrowEventHandler.bind(this);
    },
    initEventListenersData() {
      const menuNamespace = '.accordion-menu';
      let events = ['click', 'tap'];
      let eventBase = events.map(event => `${event}${menuNamespace}`);

      let linkSelectorEvent = eventBase
        .map(item => item + '.link-selector')
        .join(' ');

      let arrowSelectorEvent = eventBase
        .map(item => item + '.arrow-selector')
        .join(' ');

      let offCanvasEvent = eventBase
        .map(item => item + '.off-canvas')
        .join(' ');

      this._eventOptions = {
        menuNamespace,
        linkSelectorEvent,
        arrowSelectorEvent,
        offCanvasEvent,
      };
    },

    toggleFocus(item) {
      while (this.opts.$menu[0] !== item) {
        if ('li' === item.tagName.toLowerCase()) {
          if (-1 !== item.className.indexOf('hover')) {
            item.className = item.className.replace(' hover', '');
          } else {
            item.className += ' hover';
          }
        }
        item = item.parentElement;
      }
    },

    addFocusListener() {
      let links = this.opts.$menu.find('a');

      links.on('focus', event => {
        this.toggleFocus(event.currentTarget);
      });

      links.on('blur', event => {
        this.toggleFocus(event.currentTarget, false);
      });
    },

    addEventListeners() {
      var $menu = this.opts.$menu;
      var eventOptions = this._eventOptions;
      $menu.on(
        eventOptions.arrowSelectorEvent,
        this.opts.arrowSelector,
        this.bindedLinkArrowEventHandler,
      );

      if (window.wp && window.wp.customize) {
        $menu.off(eventOptions.linkSelectorEvent, this.opts.linkSelector);
      }

      $menu.on(
        eventOptions.linkSelectorEvent,
        this.opts.linkSelector,
        this.bindedLinkEventHandler,
      );
      $menu.on(
        eventOptions.offCanvasEvent,
        this.opts.linkLeafsSelector,
        this.closeOffcanvasPanel,
      );

      $(document).on(
        'keyup.' + this.namespace,
        $.proxy(this.handleKeyboard, this),
      );
    },
    removeEventListeners() {
      var $menu = this.opts.$menu;
      var eventOptions = this._eventOptions;
      $menu.off(eventOptions.menuNamespace);
      $(document).on('keyup.' + this.namespace);
    },
    stop() {
      this.removeEventListeners();
      this.removeAllSvgArrows();
    },

    handleKeyboard(e) {
      let item = e.target;
      if ($.contains(this.opts.$menu[0], item)) {
        if ($(item).siblings('ul').length) {
          if (e.which === 37) {
            this.closeDropDown($(item).closest('li'));
          }

          if (e.which === 39) {
            this.openDropDown($(item).closest('li'));
          }
        }
      }
    },

    openDropDown(item) {
      if (!item) {
        return;
      }

      if ($(item).is('a')) {
        item = $(item).closest('li');
      } else {
        item = $(item);
      }

      item.addClass('open');

      item.children('ul').slideDown(100);
    },

    closeDropDown(item) {
      if (!item) {
        return;
      }

      if ($(item).is('a')) {
        item = $(item).closest('li');
      } else {
        item = $(item);
      }

      item.removeClass('open');
      item.children('ul').slideUp(100);
    },

    isDropDownOpen($parent) {
      return $parent.is('.open');
    },
    closeOffcanvasPanel() {
      if (window.wp && window.wp.customize) {
        return;
      }

      setTimeout(() => {
      $('.offscreen-overlay').trigger('click');
      }, 500);
    },
    linkEventHandler(event, isForArrow) {
      let inCustomizer = window.wp && window.wp.customize;
      if (inCustomizer) {
        event.preventDefault();
      }

      var $this = $(event.target);
      var $li = $this.closest('li');

      if (!isForArrow && $li.hasClass('open') && !inCustomizer) {
        this.closeOffcanvasPanel();
        return;
      }

      if (isForArrow || (!isForArrow && !$li.hasClass('open'))) {
        event.preventDefault();
        event.stopPropagation();
      }

      this.debounceApplyDropdownLogic(event, isForArrow);
    },
    linkArrowEventHandler(event) {
      this.linkEventHandler(event, true);
    },
    applyDropdownLogic(event, isForArrow) {
      var $this = $(event.target);
      var $li = $this.closest('li');

      if (
        !(
          $li.hasClass('menu-item-has-children') ||
          $li.hasClass('page_item_has_children')
        )
      ) {
        this.closeOffcanvasPanel();
        return;
      }

      if (isForArrow && this.isDropDownOpen($li)) {
        this.closeDropDown($li);
      } else {
        this.openDropDown($li);
      }
    },
    addSvgArrows() {
      var $menu = this.opts.$menu;
      var linkSelectorInLink = this.opts.linkSelectorInLink;
      $menu.find(this.opts.linkSelector).each(function() {
        if (
          $(this)
            .children(linkSelectorInLink)
            .parent('.arrow-wrapper').length === 0
        ) {
          $(this)
            .children(linkSelectorInLink)
            .remove();
          $(this).append(arrowRightSvg);
          $(this).append(arrowDownSvg);
        } else {
          if ($(this).children(linkSelectorInLink).length === 0) {
            $(this).append(arrowRightSvg);
            $(this).append(arrowDownSvg);
          }
        }

        setTimeout(() => {
          $(this)
            .find('.h-global-transition-disable')
            .removeClass('h-global-transition-disable');
        }, 1000);
      });
    },
    removeAllSvgArrows() {
      if (this.opts.$menu) {
        this.opts.$menu.find(this.opts.arrowSelector).remove();
      }
    },

    addMenuScrollSpy(startFrom) {
      var $menu = startFrom;
      var offset = 20;
      let component = this;
      if ($.fn.scrollSpy) {
        const linkSelector = component.opts.linkSelector;
        const arrowSelector = component.opts.arrowSelector;
        $menu
          .find('a')
          .not(linkSelector)
          .not(arrowSelector)
          .scrollSpy({
            onChange() {
              $menu
                .find('.current-menu-item,.current_page_item')
                .removeClass('current-menu-item current_page_item');
              $(this)
                .closest('li')
                .addClass('current-menu-item current_page_item');
            },
            onLeave() {
              $(this)
                .closest('li')
                .removeClass('current-menu-item current_page_item');
            },
            clickCallback() {
              component.closeOffcanvasPanel();
            },
            smoothScrollAnchor: true,
            offset() {
              var $fixed = $menu.closest(
                '[data-colibri-component="navigation"]',
              );
              if ($fixed.length) {
                return $fixed[0].getBoundingClientRect().height + offset;
              }

              return offset;
            },
          });
      }

      $(window).trigger('smoothscroll.update');
    },
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;

  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
