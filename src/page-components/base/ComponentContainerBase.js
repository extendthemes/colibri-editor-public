import ComponentBase from './ComponentBase';
import DragAndDropMixin from '@/common/mixins/drag-and-drop';

export default {
  extends: ComponentBase,
  mixins: [DragAndDropMixin],
  computed: {
    componentRoot() {
      return this.$parent;
    },
  },
  methods: {
    selectElement(event) {
      this.componentRoot.selectElement(event);
    },

    mouseoverElement(event) {
      this.componentRoot.mouseoverElement(event);
    },
  },
};
