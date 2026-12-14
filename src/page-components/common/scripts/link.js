(function($, Colibri) {
  var className = 'link';

  var allowedProtocols = ['http:', 'https:', 'ftp:', 'ftps:', 'mailto:', 'news:', 'irc:', 'irc6:',
    'ircs:', 'gopher:', 'nntp:', 'feed:', 'telnet:', 'mms:', 'rtsp:', 'sms:', 'svn:', 'tel:', 'fax:',
    'xmpp:', 'webcal:', 'urn:'];

  var isAllowedHref = function(href) {
    try {
      return allowedProtocols.indexOf(new URL(String(href), window.location.href).protocol) !== -1;
    } catch (e) {
      return false;
    }
  };

  var Component = function(element, options) {
    this.namespace = className;
    this.defaults = {
      href: '',
      target: '_self',
    };
    Colibri.apply(this, arguments);

    this.start();
  };

  Component.prototype = {
    start() {
      var self = this;
      if (self.opts.href && isAllowedHref(self.opts.href)) {
   
        this.$element.addClass('cursor-pointer')
        this.$element.on('click', function() {
          window.open(self.opts.href, self.opts.target);
        });
      }
    },
    inside() {},
    outside() {},
  };

  Component.inherits(Colibri);
  Colibri[className] = Component;
  Colibri.Plugin.create(className);
  Colibri.Plugin.autoload(className);
})(jQuery, Colibri);
