(function($, window, document) {

  /*! Computed Style - v0.1.0 - 2012-07-19
   * https://github.com/bbarakaci/computed-style
   * Copyright (c) 2012 Burak Barakaci; Licensed MIT */
  var computedStyle = (function() {
    var computedStyle = {
      getAll(element) {
        return document.defaultView.getComputedStyle(element);
      },
      get(element, name) {
        return this.getAll(element)[name];
      },
      toFloat(value) {
        return parseFloat(value, 10) || 0;
      },
      getFloat(element, name) {
        return this.toFloat(this.get(element, name));
      },
      _getAllCurrentStyle(element) {
        return element.currentStyle;
      },
    };

    if (document.documentElement.currentStyle) {
      computedStyle.getAll = computedStyle._getAllCurrentStyle;
    }

    return computedStyle;
  })();


  function findBySelector(selector) {
    return window.Colibri.findBySelector(selector);
  }

  var mimicNode = (function() {

    function MimicNode(element) {
      this.element = element;
      this.replacer = document.createElement('div');
      this.replacer.style.visibility = 'hidden';
      this.hide();
      element.parentNode.insertBefore(this.replacer, element);
    }

    MimicNode.prototype = {
      replace() {
        var rst = this.replacer.style;
        var styles = computedStyle.getAll(this.element);


        rst.width = this._width();
        rst.height = this._height();

        rst.marginTop = styles.marginTop;
        rst.marginBottom = styles.marginBottom;
        rst.marginLeft = styles.marginLeft;
        rst.marginRight = styles.marginRight;

        rst.cssFloat = styles.cssFloat;
        rst.styleFloat = styles.styleFloat;
        rst.position = styles.position;
        rst.top = styles.top;
        rst.right = styles.right;
        rst.bottom = styles.bottom;
        rst.left = styles.left;

        rst.display = styles.display;
      },

      hide() {
        this.replacer.style.display = 'none';
      },

      _width() {
        return this.element.getBoundingClientRect().width + 'px';
      },

      _widthOffset() {
        return this.element.offsetWidth + 'px';
      },

      _height() {
        return jQuery(this.element).outerHeight() + 'px';
      },

      _heightOffset() {
        return this.element.offsetHeight + 'px';
      },

      destroy() {
        $(this.replacer).remove();

        for (var prop in this) {
          if (this.hasOwnProperty(prop)) {
            this[prop] = null;
          }
        }
      },
    };

    var bcr = document.documentElement.getBoundingClientRect();
    if (!bcr.width) {
      MimicNode.prototype._width = MimicNode.prototype._widthOffset;
      MimicNode.prototype._height = MimicNode.prototype._heightOffset;
    }

    return {
      MimicNode,
      computedStyle,
    };
  })();

  function Prefix() {
    this._vendor = null;

  }

  Prefix.prototype = {
    _vendors: {
      webkit: {
        cssPrefix: '-webkit-',
        jsPrefix: 'Webkit',
      },
      moz: {
        cssPrefix: '-moz-',
        jsPrefix: 'Moz',
      },
      ms: {
        cssPrefix: '-ms-',
        jsPrefix: 'ms',
      },
      opera: {
        cssPrefix: '-o-',
        jsPrefix: 'O',
      },
    },

    _prefixJsProperty(vendor, prop) {
      return vendor.jsPrefix + prop[0].toUpperCase() + prop.substr(1);
    },

    _prefixValue(vendor, value) {
      return vendor.cssPrefix + value;
    },

    _valueSupported(prop, value, dummy) {
      try {
        dummy.style[prop] = value;
        return dummy.style[prop] === value;
      } catch (er) {
        return false;
      }
    },

    propertySupported(prop) {
      return document.documentElement.style[prop] !== undefined;
    },

    getJsProperty(prop) {
      if (this.propertySupported(prop)) {
        return prop;
      }

      if (this._vendor) {
        return this._prefixJsProperty(this._vendor, prop);
      }

      var prefixed;
      for (var vendor in this._vendors) {
        prefixed = this._prefixJsProperty(this._vendors[vendor], prop);
        if (this.propertySupported(prefixed)) {
          this._vendor = this._vendors[vendor];
          return prefixed;
        }
      }

      return null;
    },

    getCssValue(prop, value) {
      var dummy = document.createElement('div');

      var jsProperty = this.getJsProperty(prop);

      if (this._valueSupported(jsProperty, value, dummy)) {
        return value;
      }

      var prefixedValue;

      if (this._vendor) {
        prefixedValue = this._prefixValue(this._vendor, value);
        if (this._valueSupported(jsProperty, prefixedValue, dummy)) {
          return prefixedValue;
        }
      }

      for (var vendor in this._vendors) {
        prefixedValue = this._prefixValue(this._vendors[vendor], value);
        if (this._valueSupported(jsProperty, prefixedValue, dummy)) {
          this._vendor = this._vendors[vendor];
          return prefixedValue;
        }
      }
      return null;
    },
  };

  var prefix = new Prefix();

  var transformJsProperty = prefix.getJsProperty('transform');

  var fixedPositioningContext;

  function checkFixedPositioningContextSupport() {
    var support = false;
    var parent = document.createElement('div');
    var child = document.createElement('div');
    parent.appendChild(child);
    parent.style[transformJsProperty] = 'translate(0)';
    parent.style.marginTop = '10px';
    parent.style.visibility = 'hidden';
    child.style.position = 'fixed';
    child.style.top = 0;
    document.body.appendChild(parent);
    var rect = child.getBoundingClientRect();
    if (rect.top > 0) {
      support = true;
    }
    document.body.removeChild(parent);
    return support;
  }

  var nativeStickyValue = prefix.getCssValue('position', 'sticky');

  var fixedPositionValue = prefix.getCssValue('position', 'fixed');

  var ie = navigator.appName === 'Microsoft Internet Explorer';
  var ieversion;

  if (ie) {
    ieversion = parseFloat(navigator.appVersion.split('MSIE')[1]);
  }

  function FixTo(child, parent, options) {
    this.child = child;
    this._$child = $(child);
    this.parent = parent;
    this.options = {
      className: 'fixto-fixed',
      startAfterNode: {
        enabled: false,
        selector: '',
      },
      animations: {
        enabled: false,
        currentInAnimationClass: '',
        currentOutAnimationClass: '',
        allInAnimationsClasses: '',
        allOutAnimationsClasses: '',
        duration: 0,
      },
      top: 0,
      zIndex: '',
    };
    this._setOptions(options);

    this._initAnimations();
  }

  FixTo.prototype = {
    _mindtop() {
      var top = 0;
      if (this._$mind) {
        var el;
        var rect;
        var height;
        for (var i = 0, l = this._$mind.length; i < l; i++) {
          el = this._$mind[i];
          rect = el.getBoundingClientRect();
          if (rect.height) {
            top += rect.height;
          } else {
            var styles = computedStyle.getAll(el);
            top +=
              el.offsetHeight +
              computedStyle.toFloat(styles.marginTop) +
              computedStyle.toFloat(styles.marginBottom);
          }
        }
      }
      return top;
    },
    _updateOutAnimationDuration() {
      let animationDuration = this.options.animations.duration;
      if (isNaN(animationDuration)) {
        animationDuration = 0;
      }

      this._animationDuration = animationDuration;
    },
    _initAnimations() {
      var animations = this.options.animations;
      this._$child.removeClass(animations.allInAnimationsClasses);
      this._$child.removeClass(animations.allOutAnimationsClasses);

      let self = this;
      this._updateOutAnimationDuration();

      this._animationOutDebounce = $.debounce(function() {
        self._$child.removeClass(
          self.options.animations.allOutAnimationsClasses,
        );
        self._inOutAnimation = false;
        self._unfix();
        self._removeTransitionFromOutAnimation();
      }, 100);

      this._animationInDebounce = $.debounce(function() {
        self._inInAnimation = false;
        self._$child.removeClass(
          self.options.animations.allInAnimationsClasses,
        );
      }, this._animationDuration);
    },
    _removeTransitionFromOutAnimation() {
      let noTransitionClass = 'h-global-transition-disable';
      this._$child.addClass(noTransitionClass);

      let childTransitionDuration = this._$child.css('transition-duration');
      const isNumberRegex = /\d+/;
      let transitionDurationInS = childTransitionDuration.match(
        isNumberRegex,
      )[0];
      if (!transitionDurationInS) {
        transitionDurationInS = 0;
      }

      let transitionDurationInMs = transitionDurationInS * 1000;
      const transitionBuffer = 500;
      let transitionDuration = transitionDurationInMs + transitionBuffer;
      const self = this;
      setTimeout(function() {
        if (!self._$child) {
          return;
        }
        self._$child.removeClass(noTransitionClass);
      }, transitionDuration);
    },
    _passedStartAfterNode() {
      var $startAfterNode = this._$startAfterNode;
      if ($startAfterNode && $startAfterNode.length > 0) {
        var offsetTop = this._afterElementOffsetTop;
        var height = $startAfterNode.outerHeight();
        return this._scrollTop > offsetTop + height;
      }
      return true;
    },
    stop() {
      this._stop();
      this._running = false;
    },

    start() {
      if (!this._running) {
        this._start();
        this._running = true;
      }
    },

    destroy() {
      this.stop();

      this._destroy();

      this._$child.removeData('fixto-instance');

      for (var prop in this) {
        if (this.hasOwnProperty(prop)) {
          this[prop] = null;
        }
      }
    },

    _setOptions(options) {
      $.extend(true, this.options, options);
      if (this.options.mind) {
        this._$mind = findBySelector(this.options.mind);
      }
      if (
        this.options.startAfterNode.enabled &&
        this.options.startAfterNode.selector
      ) {
        this._$startAfterNode = findBySelector(
          this.options.startAfterNode.selector,
        );
      }
    },
    setOptions(options) {
      this._setOptions(options);
      this.refresh();
    },


    _stop() {},

    _start() {},

    _destroy() {},

    refresh() {},
  };

  function FixToContainer(child, parent, options) {
    FixTo.call(this, child, parent, options);
    this._replacer = new mimicNode.MimicNode(child);
    this._ghostNode = this._replacer.replacer;

    this._saveStyles();

    this._saveViewportHeight();

    this._proxied_onscroll = this._bind(this._onscroll, this);
    this._proxied_onresize = this._bind(this._onresize, this);

    this.start();
  }

  FixToContainer.prototype = new FixTo();

  $.extend(FixToContainer.prototype, {
    _bind(fn, context) {
      return function() {
        return fn.call(context);
      };
    },

    _toresize: ieversion === 8 ? document.documentElement : window,

    _scriptCallIsValid(child) {
      var isInCustomizer = Colibri.isCustomizerPreview();
      if (!isInCustomizer) {
        return true;
      }
      var vueNavSelector = '.h-navigation_outer';
      var vueNav = $(child)
        .closest(vueNavSelector)
        .get(0);
      if (!vueNav) {
        return true;
      }
      if (vueNav.__vue__) {
        return true;
      }
      return false;
    },
    _onscroll: function _onscroll() {
      this._scrollTop =
        document.documentElement.scrollTop || document.body.scrollTop;
      this._parentBottom =
        this.parent.offsetHeight + this._fullOffset('offsetTop', this.parent);
      if (this.options.startAfterNode && !this._passedStartAfterNode()) {
        if (this.fixed && !this._inOutAnimation) {
          this._unfixFromScrollListener();
        }
        return;
      }


      if (!this.fixed) {
        var childStyles = computedStyle.getAll(this.child);

        if (
          (this._scrollTop < this._parentBottom &&
            this._scrollTop >
              this._fullOffset('offsetTop', this.child) -
                this.options.top -
                this._mindtop() &&
            this._viewportHeight >
              this.child.offsetHeight +
                computedStyle.toFloat(childStyles.marginTop) +
                computedStyle.toFloat(childStyles.marginBottom)) ||
          this.options.toBottom
        ) {
          this._fix();
          this._adjust();
        }
      } else {
        if (this.options.toBottom) {
          if (
            this._scrollTop >= this._fullOffset('offsetTop', this._ghostNode)
          ) {
            this._unfixFromScrollListener();
            return;
          }
        } else {
          if (
            this._scrollTop > this._parentBottom ||
            this._scrollTop <=
              this._fullOffset('offsetTop', this._ghostNode) -
                this.options.top -
                this._mindtop()
          ) {
            this._unfixFromScrollListener();
            return;
          }
        }
        this._adjust();
      }
    },

    _adjust: function _adjust() {
      var top = 0;
      var mindTop = this._mindtop();
      var diff = 0;
      var childStyles = computedStyle.getAll(this.child);
      var context = null;

      if (fixedPositioningContext) {
        context = this._getContext();
        if (context) {
          top = Math.abs(context.getBoundingClientRect().top);
        }
      }

      diff =
        this._parentBottom -
        this._scrollTop -
        (this.child.offsetHeight +
          computedStyle.toFloat(childStyles.marginBottom) +
          mindTop +
          this.options.top);

      if (diff > 0) {
        diff = 0;
      }

      if (this.options.toBottom) {
      } else {
        var _top = this.options.top;
        if (_top === 0) {
          _top = $('body').offset().top;
        }

        this.child.style.top =
          Math.round(
            diff +
              mindTop +
              top +
              _top -
              computedStyle.toFloat(childStyles.marginTop),
          ) + 'px';
      }
    },

    _fullOffset: function _fullOffset(offsetName, elm, context) {
      var offset = elm[offsetName];
      var offsetParent = elm.offsetParent;

      while (offsetParent !== null && offsetParent !== context) {
        offset = offset + offsetParent[offsetName];
        offsetParent = offsetParent.offsetParent;
      }

      return offset;
    },

    _getContext() {
      var parent;
      var element = this.child;
      var context = null;
      var styles;

      while (!context) {
        parent = element.parentNode;
        if (parent === document.documentElement) {
          return null;
        }

        styles = computedStyle.getAll(parent);
        if (styles[transformJsProperty] !== 'none') {
          context = parent;
          break;
        }
        element = parent;
      }
      return context;
    },

    _fix: function _fix() {
      var child = this.child;
      var childStyle = child.style;
      var childStyles = computedStyle.getAll(child);
      var left = child.getBoundingClientRect().left;
      var width = childStyles.width;

      this._$child.trigger('fixto-add');

      this._saveStyles();

      if (document.documentElement.currentStyle) {

        width = child.offsetWidth;
        if (childStyles.boxSizing !== 'border-box') {
          width =
            width -
            (computedStyle.toFloat(childStyles.paddingLeft) +
              computedStyle.toFloat(childStyles.paddingRight) +
              computedStyle.toFloat(childStyles.borderLeftWidth) +
              computedStyle.toFloat(childStyles.borderRightWidth));
        }

        width += 'px';
      }

      if (fixedPositioningContext) {
        var context = this._getContext();
        left = this._$child.offset().left;
      }

      this._replacer.replace();

      childStyle.left =
        left -
        computedStyle.toFloat(childStyles.marginLeft) +
        'px';
      childStyle.width = width;

      childStyle.position = 'fixed';
      if (this.options.toBottom) {
        childStyle.top = '';
        childStyle.bottom =
          this.options.top +
          computedStyle.toFloat(childStyles.marginBottom) +
          'px';
      } else {
        childStyle.bottom = '';
        var _top = this.options.top;

        if (_top === 0) {
          _top = $('body').offset().top;
        }
        childStyle.top =
          this._mindtop() +
          _top -
          computedStyle.toFloat(childStyles.marginTop) +
          'px';
      }

      if (this.options.zIndex) {
        this.child.style.zIndex = this.options.zIndex;
      }

      this._$child.addClass(this.options.className);
      var animations = this.options.animations;
      this._$child.removeClass(animations.allInAnimationsClasses);
      if (animations.enabled) {
        this._$child.addClass(animations.currentInAnimationClass);
        if (!this._inInAnimation) {
          this._inInAnimation = true;
          this._animationInDebounce();
        }
      }
      this.fixed = true;
      this._$child.trigger('fixto-added');
    },
    _unfixFromScrollListener() {
      this._$child.trigger('fixto-unnfix-from-scroll');
      if (this.options.animations.enabled) {
        this._unfixTriggerAnimation();
      } else {
        this._unfix();
      }
    },
    _getAfterElementOffsetTop() {
      var $node = this._$startAfterNode;
      var defaultValue = 0;
      if ($node && $node.length > 0) {
        var elem = $node.get(0);
        var distance = 0;
        do {
          distance += elem.offsetTop;

          elem = elem.offsetParent;
        } while (elem);
        distance = distance < defaultValue ? defaultValue : distance;
        return distance;
      }
      return defaultValue;
    },
    _unfix: function _unfix() {
      this._replacer.hide();
      var childStyle = this.child.style;
      childStyle.position = this._childOriginalPosition;
      childStyle.top = this._childOriginalTop;
      childStyle.bottom = this._childOriginalBottom;
      childStyle.width = this._childOriginalWidth;
      childStyle.left = this._childOriginalLeft;
      childStyle.zIndex = this._childOriginalZIndex;
      if (!this.options.always) {
        this._$child.removeClass(this.options.className);
        this._$child.trigger('fixto-removed');
      }
      this.fixed = false;
    },
    _unfixTriggerAnimation() {
      this._$child.trigger('fixto-animated-remove');
      this._animationInDebounce.flush();
      var animations = this.options.animations;
      this._$child.removeClass(animations.allInAnimationsClasses);
      this._$child.removeClass(animations.allOutAnimationsClasses);
      if (animations.enabled) {
        this._$child.addClass(animations.currentOutAnimationClass);
      }
      this._inOutAnimation = true;
      this._animationOutDebounce();
    },
    _saveStyles() {
      this._animationOutDebounce.flush();
      var childStyle = this.child.style;
      this._childOriginalPosition = childStyle.position;
      if (this.options.toBottom) {
        this._childOriginalTop = '';
        this._childOriginalBottom = childStyle.bottom;
      } else {
        this._childOriginalTop = childStyle.top;
        this._childOriginalBottom = '';
      }
      this._childOriginalWidth = childStyle.width;
      this._childOriginalLeft = childStyle.left;
      this._childOriginalZIndex = childStyle.zIndex;
      this._afterElementOffsetTop = this._getAfterElementOffsetTop();
    },

    _onresize() {
      this.refresh();
    },

    _saveViewportHeight() {
      this._viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
    },

    _stop() {
      this._unfix();
      $(window).unbind('scroll.fixto mousewheel', this._proxied_onscroll);
      $(this._toresize).unbind('resize.fixto', this._proxied_onresize);
    },

    _start() {
      this._onscroll();

      $(window).bind('scroll.fixto mousewheel', this._proxied_onscroll);
      $(this._toresize).bind('resize.fixto', this._proxied_onresize);
    },

    _destroy() {
      this._replacer.destroy();
    },

    refresh() {
      this._saveViewportHeight();
      this._unfix();
      this._onscroll();
    },
  });

  function NativeSticky(child, parent, options) {
    FixTo.call(this, child, parent, options);
    this.start();
  }

  NativeSticky.prototype = new FixTo();

  $.extend(NativeSticky.prototype, {
    _start() {
      var childStyles = computedStyle.getAll(this.child);

      this._childOriginalPosition = childStyles.position;
      this._childOriginalTop = childStyles.top;

      this.child.style.position = nativeStickyValue;
      this.refresh();
    },

    _stop() {
      this.child.style.position = this._childOriginalPosition;
      this.child.style.top = this._childOriginalTop;
    },

    refresh() {
      this.child.style.top = this._mindtop() + this.options.top + 'px';
    },
  });

  var fixTo = function fixTo(childElement, parentElement, options) {
    if (
      (nativeStickyValue && !options) ||
      (nativeStickyValue && options && options.useNativeSticky !== false)
    ) {
      return new NativeSticky(childElement, parentElement, options);
    } else if (fixedPositionValue) {

      if (fixedPositioningContext === undefined) {
        fixedPositioningContext = checkFixedPositioningContextSupport();
      }

      return new FixToContainer(childElement, parentElement, options);
    } else {
      return 'Neither fixed nor sticky positioning supported';
    }
  };


  if (ieversion < 8) {
    fixTo = function() {
      return 'not supported';
    };
  }

  $.fn.fixTo = function(targetSelector, options) {
    var $targets = findBySelector(targetSelector);

    var i = 0;
    return this.each(function() {
      var instance = $(this).data('fixto-instance');

      if (!instance) {
        $(this).data('fixto-instance', fixTo(this, $targets[i], options));
      } else {
        var method = targetSelector;
        instance[method].call(instance, options);
      }
      i++;
    });
  };


  return {
    FixToContainer,
    fixTo,
    computedStyle,
    mimicNode,
  };
})(window.jQuery, window, document);
