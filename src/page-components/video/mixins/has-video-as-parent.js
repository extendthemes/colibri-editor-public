import { ELEMENTS } from '@/page-components/components-list';
import _ from '@/common/utils/lodash';

export default {
  computed: {
    _parentName() {
      const allNodesById = this.$store.getters['page/allNodesById'];
      const parentId = _.get(this.model, 'parentId');
      return _.get(allNodesById, `${parentId}.name`);
    },
    hasVideoAsParent() {
      return this._parentName === ELEMENTS.VIDEO;
    },
  },
};
