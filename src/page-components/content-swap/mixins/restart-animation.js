import Vue from 'vue';
import Config from '@/page-components/content-swap';
const STATE_TYPE_VALUES = Config.stateTypeValues;
export default {
  data() {
    return {
      bindedContentSwapEventListener: null,
      bindedAnimationEndEventListener: null,
      forceAnimation: false,
      forceHoverState: false,
    };
  },
  computed: {
    sessionState() {
      return this.contentElement.getSessionProp(
        'state',
        STATE_TYPE_VALUES.NORMAL,
      );
    },
    isNormalState() {
      return this.sessionState === STATE_TYPE_VALUES.NORMAL;
    },
    isHoverState() {
      return (
        this.sessionState === STATE_TYPE_VALUES.HOVER || this.forceHoverState
      );
    },
    restartAnimationClasses() {
      let classes = [];

      if (this.forceAnimation && !this.isPreview) {
        classes.push('hide-animation');
      }

      return classes;
    },
  },
  watch: {
    sessionState() {
      this.forceAnimation = false;
      this.forceHoverState = false;
    },
  },
  mounted() {
    this.bindedContentSwapEventListener = this.contentSwapEventListener.bind(
      this,
    );
    this.bindedAnimationEndEventListener = this.animationEndEventListener.bind(
      this,
    );
    Vue.$eventBus.$on(this.model.parentId, this.bindedContentSwapEventListener);
    this.$el.addEventListener(
      'animationend',
      this.bindedAnimationEndEventListener,
    );
  },
  beforeDestroy() {
    this.$el.removeEventListener(
      'animationend',
      this.bindedAnimationEndEventListener,
    );
    Vue.$eventBus.$off(
      this.model.parentId,
      this.bindedContentSwapEventListener,
    );
  },
  methods: {
    animationEndEventListener() {
      setTimeout(() => {
        if (this.forceAnimation) {
          this.forceAnimation = false;
        }
        if (this.forceHoverState) {
          this.forceHoverState = false;
        }
      }, 100);
    },
    contentSwapEventListener(colibriEvent) {
      if (colibriEvent.name === 'restartAnimation') {
        this.restartAnimation();
      }
    },
    triggerForceAnimation() {
      this.forceAnimation = true;
      this.$forceUpdate();
      this.$nextTick(() => {
        this.$nextTick(() => {
          setTimeout(() => {
            this.forceAnimation = false;
          }, 30);
        });
      });
    },
    restartAnimation() {
      if (this.isNormalState) {
        this.forceHoverState = true;
      }

      if (this.isNormalState && !this.isFlipAnimation) {
        return;
      }

      this.triggerForceAnimation();
    },
  },
};
