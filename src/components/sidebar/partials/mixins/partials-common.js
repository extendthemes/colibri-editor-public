export default {
  methods: {
    getPartialCurrentData(partialId) {
      let pageData = top.wp.customize('page_content').get();
      return _.get(pageData, ['partials', partialId]);
    },
  },
};
