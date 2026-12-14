import noUiSlider from 'nouislider';

const SLIDER_EVENTS = ['start', 'slide', 'update', 'change', 'set', 'end'];

export default {
  name: 'NoUiSliderWrapper',
  props: {
    value: {
      type: [Number, String],
      default: 0,
    },
    range: {
      type: Object,
      required: true,
    },
    step: {
      type: Number,
      default: undefined,
    },
    tooltips: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      applied: null,
    };
  },
  watch: {
    value() {
      this.syncToSlider();
    },
    range() {
      this.syncToSlider();
    },
    step() {
      this.syncToSlider();
    },
  },
  mounted() {
    const options = {
      start: this.value,
      connect: [true, false],
      range: this.currentRange(),
      behaviour: 'tap',
      tooltips: this.tooltips,
    };
    if (this.step !== undefined) {
      options.step = this.step;
    }
    noUiSlider.create(this.$el, options);
    this.applied = this.currentLimits();

    SLIDER_EVENTS.forEach((eventName) => {
      this.$el.noUiSlider.on(eventName, (values, handle, unencoded, tap, positions) => {
        this.$emit(eventName, { values, handle, unencoded, tap, positions });
      });
    });
  },
  beforeDestroy() {
    if (this.$el.noUiSlider) {
      this.$el.noUiSlider.destroy();
    }
  },
  methods: {
    currentRange() {
      return { min: this.range.min, max: this.range.max };
    },
    currentLimits() {
      return { min: this.range.min, max: this.range.max, step: this.step };
    },
    syncToSlider() {
      const slider = this.$el && this.$el.noUiSlider;
      if (!slider) {
        return;
      }
      const limits = this.currentLimits();
      const applied = this.applied || {};
      if (limits.min !== applied.min || limits.max !== applied.max || limits.step !== applied.step) {
        const update = { range: this.currentRange(), start: this.value };
        if (this.step !== undefined) {
          update.step = this.step;
        }
        slider.updateOptions(update, true);
        this.applied = limits;
      } else {
        slider.set(this.value);
      }
    },
  },
  render(h) {
    return h('div', {
      class: 'veeno',
      style: { position: 'relative' },
      attrs: { disabled: this.disabled ? 'disabled' : false },
    });
  },
};
