const QueryMixin = {
  data() {
    return {
      categories: [],
      tags: [],
      authors: [],
    };
  },
  mounted() {
    this.getDataTags();
    this.getDataCategories();
    this.getDataAuthors();
  },
  computed: {
    showQuery() {
      return false;
    },
    dataCategory() {
      let array = [];
      this.categories.forEach(function(element) {
        array.push({ name: element.name, value: element.slug, id: element.id });
      });
      return array;
    },
    dataTags() {
      let array = [];
      this.tags.forEach(function(element) {
        array.push({ name: element.name, value: element.id });
      });
      return array;
    },
    dataAuthors() {
      let array = [];
      this.authors.forEach(function(element) {
        array.push({ name: element.name, value: element.id });
      });
      return array;
    },
  },
  methods: {
    getDataCategories() {
      let self = this;
      this.$service.rest.get(`/wp/v2/categories?per_page=100`).done(data => {
        self.categories = data;
      });
    },
    getDataTags() {
      let self = this;
      this.$service.rest.get(`/wp/v2/tags?per_page=100`).done(data => {
        self.tags = data;
      });
    },
    getDataAuthors() {
      let self = this;
      this.$service.rest.get(`/wp/v2/users?per_page=100`).done(data => {
        self.authors = data;
      });
    },
  },
};

export { QueryMixin };
