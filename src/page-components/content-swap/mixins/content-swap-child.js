import verticalAlignConfig from '@/common/node-structure/props/vertical-align';
import Config, { computeAnimationClass } from '@/page-components/content-swap';

export default {
  computed: {
    contentElement() {
      return this.$parent;
    },
    animationEffect() {
      return this.contentElement.getProp('hover.effect');
    },
    animationClass() {
      return computeAnimationClass(this.animationEffect);
    },
    isFlipAnimation() {
      const CUSTOM_FLIP_ANIMATIONS = Config.CUSTOM_FLIP_ANIMATIONS;
      return CUSTOM_FLIP_ANIMATIONS.includes(this.animationClass);
    },
    verticalAlign() {
      let alignByMedia = this.getPropByMedia('verticalAlign');
      return verticalAlignConfig.computeVerticalAlignClasses(alignByMedia, {
        self: true,
      });
    },
    vSpace() {
      let space = this.getPropByMedia('vSpace', {});
      let obj = {};
      _.each(space, (mediaSpace, media) => {
        if (!_.isUndefined(mediaSpace.value)) {
          obj[media] = { marginBottom: mediaSpace.value + 'px' };
        } else {
          obj[media] = {};
        }
      });
      return {
        'v-space': obj,
      };
    },
    dynamicStyles() {
      return _.merge({}, this.vSpace);
    },
  },
};
