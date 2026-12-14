import { trim } from '@/common/service/base/utils';

class WpRest {
  constructor({ io, wpApiSettings }) {
    this.io = io;
    this.wpApiSettings = wpApiSettings;
  }

  get(route, data) {
    data = _.isObject(data) ? data : {};
    let options = {
      type: 'GET',
      data,
    };
    return this.send(route, options);
  }

  post(route, data) {
    data = _.isObject(data) ? data : {};
    let options = {
      type: 'POST',
      data,
    };
    return this.send(route, options);
  }

  send(route, options) {
    let url = this.wpApiSettings.root;
    options = _.defaults(options || {}, {
      type: 'POST',
      url: trim(url, '/') + '/' + trim(route, '/'),
      beforeSend: xhr => {
        xhr.setRequestHeader('X-WP-Nonce', this.wpApiSettings.nonce);
      },
    });
    return this.io.send(options);
  }
}

class WpIO {
  constructor({ wp }) {
    this.wp = wp;
  }
  get(action, data) {
    return this.send({
      data: _.isObject(action)
        ? action
        : _.extend(data || {}, {
            action,
          }),
      type: 'GET',
    });
  }

  post(action, data) {
    return this.send({
      data: _.isObject(action)
        ? action
        : _.extend(data || {}, {
            action,
          }),
    });
  }

  customGet(url, data) {
    data = _.isObject(data) ? data : {};
    let options = {
      type: 'GET',
      data,
    };
    return this.customSend(url, options);
  }

  customPost(url, data) {
    data = _.isObject(data) ? data : {};
    let options = {
      type: 'POST',
      data,
    };
    return this.customSend(url, options);
  }

  customSend(url, options) {
    options = _.defaults(options || {}, {
      type: 'POST',
      url,
    });
    return this.send(options);
  }

  send(action, options) {
    let promise, deferred;
    if (_.isObject(action)) {
      options = action;
    } else {
      options = options || {};
      options.data = _.extend(options.data || {}, {
        action,
      });
    }
    options = _.defaults(options || {}, {
      type: 'POST',
      url: this.wp.ajax.settings.url,
      context: this,
      _: Date.now(),
      xhrFields: {
        withCredentials: true,
      },
    });
    deferred = jQuery.Deferred(function(deferred) {
      if (options.success) {
        deferred.done(options.success);
      }
      if (options.error) {
        deferred.fail(options.error);
      }
      delete options.success;
      delete options.error;
      deferred.jqXHR = jQuery.ajax(options)
        .done(function(response) {
          deferred.resolveWith(this, [response, deferred.jqXHR]);
        })
        .fail(function() {
          deferred.rejectWith(this, arguments);
        });
    });
    promise = deferred.promise();
    promise.abort = function() {
      deferred.jqXHR.abort();
      return this;
    };
    return promise;
  }
}

export { WpIO, WpRest };
