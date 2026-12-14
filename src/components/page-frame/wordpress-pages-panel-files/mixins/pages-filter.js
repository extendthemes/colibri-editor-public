export default {
  methods: {
    getParameterByName(name, url) {
      name = name.replace(/[\[\]]/g, '\\$&');
      var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
      if (!results) {
        return null;
      }
      if (!results[2]) {
        return '';
      }
      return decodeURIComponent(results[2].replace(/\+/g, ' '));
    },
    urlIsForCurrentPage(url) {
      const queryString = 'url';
      const currentPageUrl = window.location.href;
      const currentPageQueryValue = this.getParameterByName(
        queryString,
        currentPageUrl,
      );
      const argumentUrlQueryValue = this.getParameterByName(queryString, url);
      return currentPageQueryValue === argumentUrlQueryValue;
    },
  }
};
