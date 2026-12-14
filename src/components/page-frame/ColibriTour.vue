<template>
  <v-tour
    v-if="tourIsEnabled"
    id="colibri-tour-container"
    :steps="steps"
    :callbacks="myCallbacks"
    name="tutorialTour">
    <template slot-scope="tour">
      <transition name="fade">
        <v-step
          v-for="(step, index) of tour.steps"
          v-if="tour.currentStep === index"
          :key="index"
          :step="step"
          :previous-step="tour.previousStep"
          :next-step="tour.nextStep"
          :stop="tour.stop"
          :is-first="tour.isFirst"
          :is-last="tour.isLast"
          :labels="tour.labels"
          @targetNotFound="handleTargetNotFound(tour)">

          <div
            slot="actions"
            class="colibri-tour-actions-container d-flex align-items-center">
            <div
              v-if="!tour.isLast"
              class="colibri-tour-counter">
              {{ index + 1 }} of {{ tour.steps.length }}
            </div>
            <div class="colibri-tour-buttons-container">
              <a
                v-if="tour.isLast"
                class="colibri-tour-button el-button--primary"
                @click.prevent="tour.stop">Let me start</a>
              <a
                v-if="!tour.isLast"
                class="colibri-tour-button el-button--primary"
                @click.prevent="tour.nextStep">I got it!</a>
            </div>
          </div>
        </v-step>
      </transition>
    </template>
  </v-tour>
</template>

<script>
const iframeSelector = '#customize-preview iframe';
const steps = [
  {
    target: '.add-section-button-header',
    content: 'Choose one of the predesigned headers that best fits your website.',
    params: {
      placement: 'right',
      enableScrolling: false,
    },
  },
  {
    target: '.add-section-button-content',
    content: 'Add predesigned blocks to create your website in no time.',
    params: {
      placement: 'right',
      enableScrolling: false,
    },
  },

  {
    target: '.h-heading',
    content: 'Just click on the text and start typing.',
    iframe: iframeSelector,
    params: {
      placement: 'top',
      enableScrolling: false,
    },
  },
  {
    target: '#customize-info .wp-colibri-add-elements',
    content: 'Drag components anywhere from this component panel.',
    params: {
      placement: 'right',
      enableScrolling: false,
    },
  },
  {
    target: '.h-button',
    content: 'Right-click on any element in order to edit that component.',
    iframe: iframeSelector,
    params: {
      placement: 'top',
      enableScrolling: false,
    },
  },
];

export default {
  name: 'ColibriTour',
  props: {
    sidebarMounted: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      showTour: false,
      tourQueryString: 'colibri-tour',
      steps,
      myCallbacks: {
        onPreviousStep: this.onPreviousStep,
        onNextStep: this.onNextStep,
        onStart: this.onStart,
        onStop: this.onStop,
      },
    };
  },
  computed: {
    tourIsEnabled() {
      return !this.sidebarMounted || (this.sidebarMounted && this.showTour);
    },
  },
  watch: {
    sidebarMounted(newValue, oldValue) {
      if (this.showTour && newValue && newValue !== oldValue) {
        this.$tours['tutorialTour'].start();
      }
    },
  },
  mounted() {
    this.initShowTour();
    document.querySelector('body').appendChild(this.$el);
  },
  methods: {
    tourQueryStringIsSet() {
      const url = new URL(location.href);
      return url.searchParams.get(this.tourQueryString) !== null;
    },
    initShowTour() {
      let showTour = false;
      if (this.tourQueryStringIsSet()) {
        showTour = true;
      } else {
        showTour = this.$wp.data('colibri-show-tour');
      }
      this.showTour = showTour;
    },
    handleTargetNotFound(tour) {
      if (tour.isLast) {
        tour.stop();
      } else {
        tour.nextStep();
      }
    },
    onPreviousStep() {},
    onNextStep() {},
    onStart() {},
    onStop() {
      window.wp.customize.trigger('colibri-disable-tour');
    },
  },
};
</script>
<style lang="scss">
#colibri-tour-container {
  $step-background-color: #2a3644;
  $arrow-width: 13px;
  .v-step {
    display: inline-block;
    width: 300px;
    padding: 30px !important;
    font-family: $sidebar-font-family;
    font-weight: normal;
    font-style: normal;
    font-stretch: normal;
    letter-spacing: normal;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06);
    border: solid 1px $step-background-color;
    background-color: $step-background-color;
    filter: unset;
    box-sizing: border-box;
    text-align: left;
    color: #4a4a4a;
  }
  .v-step__content {
    margin: 0 0 27px 0;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.57;
    color: #ffffff;
  }
  .colibri-tour-actions-container > * {
    flex: 1;
  }
  .colibri-tour-counter {
    opacity: 0.8;
    font-size: 14px;
    font-weight: 500;
    color: #9b9b9b;
  }
  .colibri-tour-buttons-container {
    text-align: right;
    .colibri-tour-button {
      cursor: pointer;
      font-size: 13px;
      border-radius: 4px;
      text-align: center;
      padding-left: 15px;
      padding-right: 15px;
      padding-top: 8px;
      padding-bottom: 7px;
    }
  }
  .v-step .v-step__arrow {
    border-color: $step-background-color;
    margin: $arrow-width;
  }

  .v-step[x-placement^='top'] {
    margin-bottom: $arrow-width;
  }
  .v-step[x-placement^='top'] .v-step__arrow {
    border-width: $arrow-width $arrow-width 0 $arrow-width;
    border-left-color: transparent;
    border-right-color: transparent;
    border-bottom-color: transparent;
    bottom: -$arrow-width;
    left: calc(50% - #{$arrow-width * 2});
    margin-top: 0;
    margin-bottom: 0;
  }

  .v-step[x-placement^='bottom'] {
    margin-top: $arrow-width;
  }

  .v-step[x-placement^='bottom'] .v-step__arrow {
    border-width: 0 $arrow-width $arrow-width $arrow-width;
    border-left-color: transparent;
    border-right-color: transparent;
    border-top-color: transparent;
    top: -$arrow-width;
    left: calc(50% - #{$arrow-width * 2});
    margin-top: 0;
    margin-bottom: 0;
  }

  .v-step[x-placement^='right'] {
    margin-left: $arrow-width;
  }

  .v-step[x-placement^='right'] .v-step__arrow {
    border-width: $arrow-width $arrow-width $arrow-width 0;
    border-left-color: transparent;
    border-top-color: transparent;
    border-bottom-color: transparent;
    left: -$arrow-width;
    top: calc(50% - #{$arrow-width * 2});
    margin-left: 0;
    margin-right: 0;
  }

  .v-step[x-placement^='left'] {
    margin-right: $arrow-width;
  }

  .v-step[x-placement^='left'] .v-step__arrow {
    border-width: $arrow-width 0 $arrow-width $arrow-width;
    border-top-color: transparent;
    border-right-color: transparent;
    border-bottom-color: transparent;
    right: -$arrow-width;
    top: calc(50% - #{$arrow-width * 2});
    margin-left: 0;
    margin-right: 0;
  }
}
</style>
