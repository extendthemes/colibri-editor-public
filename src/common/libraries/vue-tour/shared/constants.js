export const DEFAULT_CALLBACKS = {
  onStart: () => {},
  onPreviousStep: currentStep => {},
  onNextStep: currentStep => {},
  onStop: () => {},
};

export const DEFAULT_OPTIONS = {
  useKeyboardNavigation: true,
  startTimeout: 0,
  labels: {
    buttonSkip: 'Skip tour',
    buttonPrevious: 'Previous',
    buttonNext: 'Next',
    buttonStop: 'Finish',
  },
};

export const DEFAULT_STEP_OPTIONS = {
  placement: 'bottom',
  enableScrolling: true,
  modifiers: {
    arrow: {
      element: '.v-step__arrow',
    },
    // hide: {
    //   enabled: false,
    // },
    preventOverflow: {
      enabled: false,
      // boundariesElement: 'window',
      padding: 0,
    },
    // flip: {
    //   enabled: true,
    // },
    //sometimes the popups are blurry. This fixes it.
    // computedStyle: {
    //   enabled: true,
    //   gpuAcceleration: false,
    // },
  },
};

export const KEYS = {
  ARROW_RIGHT: 39,
  ARROW_LEFT: 37,
  ESCAPE: 27,
};
