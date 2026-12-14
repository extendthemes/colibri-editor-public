(function($) {
  $(function() {
    var containerAttr = 'h-use-smooth-scroll-all';
    var linkAttr = 'h-use-smooth-scroll';
    let $a = $(`#page-top [${containerAttr}] a, #page-top a[${linkAttr}]`);
    $a.smoothScrollAnchor();
  });
})(jQuery);
