import _ from '@/common/utils/lodash';

export default {
  computed: {
    featuredImgBgClasses() {
      let background = this.getStyle('background', {});
      let imgStyle = _.get(background, 'image[0].source', {});
      if (background.type === 'image' && imgStyle.useFeaturedImg) {
        return ['colibri-featured-img-bg'];
      }

      return [];
    },
  },
};
