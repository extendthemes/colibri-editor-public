<script>
import Component from '@/page-components/scroll-to/ScrollTo';
import settings from './settings';

export default {
  name: 'DownArrow',
  extends: Component,
  computed: {
    scrollToScriptData() {
      return {
        arrowSelector: '.h-icon, .h-button',
        scrollTargetSelector:
          '.page-content > *:first-child, .content  > *:first-child',
      };
    },
    outerClassesHook() {
      return ['h-down-arrow'];
    },
  },
  ui: {
    menuComponent: false,
  },
  settings,
};
</script>
