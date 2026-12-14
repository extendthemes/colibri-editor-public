<template>
  <div
    :id="'v-step-' + hash"
    :ref="'v-step-' + hash"
    class="v-step">
    <slot name="header">
      <div
        v-if="step.header"
        class="v-step__header">
        <div
          v-if="step.header.title"
          v-html="step.header.title"/>
      </div>
    </slot>

    <slot name="content">
      <div class="v-step__content">
        <div
          v-if="step.content"
          v-html="step.content"/>
        <div v-else>This is a demo step! The id of this step is {{ hash }} and it targets {{ step.target }}.</div>
      </div>
    </slot>
    <slot name="actions">
      <div class="v-step__buttons">
        <button
          v-if="!isLast"
          class="v-step__button"
          @click.prevent="stop">{{ labels.buttonSkip }}</button>
        <button
          v-if="!isFirst"
          class="v-step__button"
          @click.prevent="previousStep">{{ labels.buttonPrevious }}</button>
        <button
          v-if="!isLast"
          class="v-step__button"
          @click.prevent="nextStep">{{ labels.buttonNext }}</button>
        <button
          v-if="isLast"
          class="v-step__button"
          @click.prevent="stop">{{ labels.buttonStop }}</button>
      </div>
    </slot>

    <div
      :class="{ 'v-step__arrow--dark': step.header && step.header.title }"
      class="v-step__arrow"/>
  </div>
</template>

<script>
import Popper from 'popper.js';
import jump from 'jump.js';
import sum from 'hash-sum';
import { DEFAULT_STEP_OPTIONS } from '../shared/constants';
import _ from '@/common/utils/lodash';

export default {
  name: 'VStep',
  props: {
    step: {
      type: Object,
    },
    previousStep: {
      type: Function,
    },
    nextStep: {
      type: Function,
    },
    stop: {
      type: Function,
    },
    isFirst: {
      type: Boolean,
    },
    isLast: {
      type: Boolean,
    },
    labels: {
      type: Object,
    },
  },
  data() {
    return {
      hash: sum(this.step.target),
      popper: null,
    };
  },
  computed: {
    params() {
      return {
        ...DEFAULT_STEP_OPTIONS,
        ...this.step.params,
      };
    },
  },
  mounted() {
    this.bindedScrollListener = this.iframeScrollListener.bind(this);
    this.createStep();
  },
  beforeDestroy() {
    const iframe = this.getIframe();
    if (iframe) {
      iframe.contentWindow.removeEventListener(
        'scroll',
        this.bindedScrollListener,
      );
    }
  },
  methods: {
    cloneRect(rect) {
      let { width, height, top, bottom, left, right, x, y } = rect;
      return { width, height, top, bottom, left, right, x, y };
    },
    iframeScrollListener() {
      if (!this.popper) {
        return;
      }
      this.popper.scheduleUpdate();
    },
    getIframe() {
      if (!this.step.iframe) {
        return null;
      }
      return document.querySelector(this.step.iframe);
    },
    getDefaultBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        x: 0,
        y: 0,
        width: 0,
        height: 0,
      };
    },
    getBoundingClientRect(targetElement) {
      if (!targetElement) {
        return this.getDefaultBoundingClientRect();
      }
      let rect = targetElement.getBoundingClientRect();
      let newRect = this.cloneRect(rect);
      if (this.step.iframe) {
        const iframe = this.getIframe();
        const iframeRect = iframe.getBoundingClientRect();
        newRect.x += iframeRect.x;
        newRect.left += iframeRect.left;
        newRect.right += iframeRect.left;
      }

      return newRect;
    },
    createStep() {
      let currentDocument = document;
      let params = this.params;
      if (this.step.iframe) {
        const iframe = this.getIframe();
        currentDocument = iframe.contentWindow.document;
        iframe.contentWindow.addEventListener(
          'scroll',
          this.bindedScrollListener,
        );
      }
      let targetElement = currentDocument.querySelector(this.step.target);

      const reference = {
        getBoundingClientRect: () => {
          return this.getBoundingClientRect(targetElement);
        },
        clientWidth: 0,
        clientHeight: 0,
      };
      // TODO: debug mode
      // console.log('[Vue Tour] The target element ' + this.step.target + ' of .v-step[id="' + this.hash + '"] is:', targetElement)

      if (targetElement) {
        if (this.params.enableScrolling) {
          if (this.step.duration || this.step.offset) {
            let jumpOptions = {
              duration: this.step.duration || 1000,
              offset: this.step.offset || 0,
              callback: undefined,
              a11y: false,
            };

            jump(targetElement, jumpOptions);
          } else {
            // Use the native scroll by default if no scroll options has been defined
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }
        }

        /* eslint-disable no-new */
        this.popper = new Popper(
          reference,
          this.$refs['v-step-' + this.hash],
          params,
        );
      } else {
        console.error(
          '[Vue Tour] The target element ' +
            this.step.target +
            ' of .v-step[id="' +
            this.hash +
            '"] does not exist!',
        );
        this.$emit('targetNotFound', this.step);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.v-step {
  background: #50596c; /* #ffc107, #35495e */
  color: white;
  max-width: 320px;
  border-radius: 3px;
  filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.5));
  padding: 1rem;
  text-align: center;
}

.v-step .v-step__arrow {
  width: 0;
  height: 0;
  border-style: solid;
  position: absolute;
  margin: 0.5rem;
}

.v-step .v-step__arrow {
  border-color: #50596c; /* #ffc107, #35495e */

  &--dark {
    border-color: #454d5d;
  }
}

.v-step[x-placement^='top'] {
  margin-bottom: 0.5rem;
}

.v-step[x-placement^='top'] .v-step__arrow {
  border-width: 0.5rem 0.5rem 0 0.5rem;
  border-left-color: transparent;
  border-right-color: transparent;
  border-bottom-color: transparent;
  bottom: -0.5rem;
  left: calc(50% - 1rem);
  margin-top: 0;
  margin-bottom: 0;
}

.v-step[x-placement^='bottom'] {
  margin-top: 0.5rem;
}

.v-step[x-placement^='bottom'] .v-step__arrow {
  border-width: 0 0.5rem 0.5rem 0.5rem;
  border-left-color: transparent;
  border-right-color: transparent;
  border-top-color: transparent;
  top: -0.5rem;
  left: calc(50% - 1rem);
  margin-top: 0;
  margin-bottom: 0;
}

.v-step[x-placement^='right'] {
  margin-left: 0.5rem;
}

.v-step[x-placement^='right'] .v-step__arrow {
  border-width: 0.5rem 0.5rem 0.5rem 0;
  border-left-color: transparent;
  border-top-color: transparent;
  border-bottom-color: transparent;
  left: -0.5rem;
  top: calc(50% - 1rem);
  margin-left: 0;
  margin-right: 0;
}

.v-step[x-placement^='left'] {
  margin-right: 0.5rem;
}

.v-step[x-placement^='left'] .v-step__arrow {
  border-width: 0.5rem 0 0.5rem 0.5rem;
  border-top-color: transparent;
  border-right-color: transparent;
  border-bottom-color: transparent;
  right: -0.5rem;
  top: calc(50% - 1rem);
  margin-left: 0;
  margin-right: 0;
}

/* Custom */

.v-step__header {
  margin: -1rem -1rem 0.5rem;
  padding: 0.5rem;
  background-color: #454d5d;
  border-top-left-radius: 3px;
  border-top-right-radius: 3px;
}

.v-step__content {
  margin: 0 0 1rem 0;
}

.v-step__button {
  background: transparent;
  border: 0.05rem solid white;
  border-radius: 0.1rem;
  color: white;
  cursor: pointer;
  display: inline-block;
  font-size: 0.8rem;
  height: 1.8rem;
  line-height: 1rem;
  outline: none;
  margin: 0 0.2rem;
  padding: 0.35rem 0.4rem;
  text-align: center;
  text-decoration: none;
  transition: all 0.2s ease;
  vertical-align: middle;
  white-space: nowrap;

  &:hover {
    background-color: rgba(white, 0.95);
    color: #50596c;
  }
}
</style>
