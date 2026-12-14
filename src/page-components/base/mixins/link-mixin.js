import { getLinkAttributes } from '@/common/node-structure/props/link-control';

export default {
  computed: {
    linkAttributes() {
      let linkObject = this.getLocalProp('link');
      if (!linkObject) {
        return {};
      }
      return getLinkAttributes.call(this, linkObject);
    },
  },
};
