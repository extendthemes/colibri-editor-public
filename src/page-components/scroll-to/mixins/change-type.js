import { PROPERTIES } from '@/page-components/scroll-to';
import GetActiveSlotModelMixin from './get-active-slot-model';

export default {
  mixins: [GetActiveSlotModelMixin],
  methods: {
    selectType($event) {
      let slotId = _.get(this.getActiveSlotModel(this.model, $event), 'id');
      this.setProp('type', $event);
      this.select(slotId);
    },
    handleChangeAnimation($event) {
      const VALUES = PROPERTIES.PROPS.ANIMATION.VALUES;
      let value = null;
      if ($event) {
        value = VALUES.BOUNCE;
      } else {
        value = VALUES.NONE;
      }
      this.setProp('animation', value);
    },
  },
};
