import { CComponentNavigation } from '@/page-components/navigation/config';
import _ from '@/common/utils/lodash';

export default {
  computed: {
    stickyExport() {
      if (!this.getProp('sticky')) {
        return false;
      }

      return {
        className: 'h-navigation_sticky animated',
        topSpacing: 0,
        top: 0,
        stickyOnMobile: true,
        stickyOnTablet: true,
        startAfterNode: {
          enabled: this.startStickyAfterNode,
          selector: '.header, .page-header',
        },
        ...this.stickyAnimationParams,
      };
    },
    stickyAnimationParams() {
      const animationConfig = CComponentNavigation.props.animation.name;
      const inOutAnimations = animationConfig.inOutAnimations;
      const inOutAnimationsByName = inOutAnimations.byName;
      const currentAnimation = this.getProp('animation.name');

      const currentInAnimationClass = _.get(
        inOutAnimationsByName,
        `${currentAnimation}.IN`,
      );
      const currentOutAnimationClass = _.get(
        inOutAnimationsByName,
        `${currentAnimation}.OUT`,
      );

      return {
        animations: {
          enabled: this.startStickyAfterNode,
          currentInAnimationClass,
          currentOutAnimationClass,
          allInAnimationsClasses: inOutAnimations.allInAnimations.join(' '),
          allOutAnimationsClasses: inOutAnimations.allOutAnimations.join(' '),
          duration: this.animationDurationInMs,
        },
      };
    },
    animationDurationInMs() {
      const animationValues = CComponentNavigation.props.animation.name.values;
      const currentAnimation = this.getProp('animation.name');
      const noneAnimation = currentAnimation !== animationValues.NONE;
      let durationInS = Number(
        this.getStyle('animation.duration.value', '', {
          media: 'desktop',
          ancestor: '',
        }),
      );
      if (isNaN(durationInS) || !noneAnimation) {
        durationInS = 0;
      }
      const secondsToMs = 1000;
      return durationInS * secondsToMs;
    },
    startStickyAfterNode() {
      const stickyStartAt = this.getProp('stickyStartAt');
      const startAtValues = CComponentNavigation.props.stickyStartAt.values;
      switch (stickyStartAt) {
        case startAtValues.AFTER_HERO:
          return true;
        case startAtValues.IMMEDIATELY:
          return false;
        default:
          return false;
      }
    },
  },
};
