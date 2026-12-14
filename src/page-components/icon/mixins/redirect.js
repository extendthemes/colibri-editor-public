import { ELEMENTS } from '@/page-components/components-list';
import _ from '@/common/utils/lodash';

let redirect = {
  computed: {
    parentsThatNeedRedirect() {
      let names = [ELEMENTS.VIDEO];

      return names;
    },
    elementNeedsRedirectToParent() {
      let parentName = _.get(this.parentModel, 'name');
      if (this.parentsThatNeedRedirect.includes(parentName)) {
        return true;
      }

      return false;
    },
    componentRoot() {
      if (this.elementNeedsRedirectToParent) {
        return this.$parent;
      }
      return this;
    },
  },
};

export default redirect;
