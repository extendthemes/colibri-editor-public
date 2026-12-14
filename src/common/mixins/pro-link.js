
let ProLinkMixin = {
  props: {
    usource : {
        type:String,
        default:""
    },
    ucontent : {
        type:String,
        default:""
    }
  },
  methods: {
    decorateProLink(url) {
        let urlObj = new URL(url);
        let newParams = {
          utm_medium: 'editor',
          utm_source: this.usource,
          utm_content: this.ucontent,
        }
        for (let paramName in newParams) {
          if (newParams.hasOwnProperty(paramName) && newParams[paramName] != "") {
            urlObj.searchParams.set(paramName, newParams[paramName])
          }
        }
        return urlObj.toString();
      },
  },
};

export default ProLinkMixin;

export { ProLinkMixin };
