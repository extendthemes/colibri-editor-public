import _ from '@/common/utils/lodash';

class Api {
  get ajaxurl() {
    return window._extendBuilderWPData['ajax_url'];
  }

  call(action, data, successCb, errorCb, alwaysCallback) {
    jQuery
      .post(this.ajaxurl, {
        action: 'extend_builder',
        _wpnonce: _.get(top, ['_extendBuilderWPData', 'extend_builder_api_nonce']),
        api: JSON.stringify({
          action,
          data,
        }),
      })
      .done(function(response) {
        successCb(response);
      })
      .fail(function(xhr, status, error) {
        console.error('error', error);
        errorCb(error);
      })
      .always(function() {
        if (typeof alwaysCallback === 'function') {
          alwaysCallback();
        }
      });
  }
}

export { Api };
