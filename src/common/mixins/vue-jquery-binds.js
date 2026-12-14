import _ from '@/common/utils/lodash';

let VuejQueryBinds = {
  data() {
    return {
      jQueryEvents: [],
    };
  },
  mounted() {
    this.$nextTick(() => {
      _.each(this.jQueryEvents, eventData => {
        window
          .jQuery(this.$el)
          .find(eventData.selector)
          .on(eventData.event, event => {
            this[eventData.handle](event);
          });
      });
    });
  },
};

export default VuejQueryBinds;
