(function($, Colibri) {
  function isEdge() {
    return window.navigator.userAgent.indexOf('Edge') > -1;
  }
  $(function() {
    let body = document.querySelector('body');
    if (Colibri.isCustomizerPreview()) {
      body.classList.add('colibri-in-customizer');
      window.wp.customize.bind('colibri-editor-preview-ready', () => {
        body.classList.add('colibri-in-customizer--loaded');
      });
    }
    if (isEdge()) {
      body.classList.add('colibri--edge');
    }
  });
})(jQuery, Colibri);
