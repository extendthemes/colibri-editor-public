import { hookIntoWidgetPartialRefresh } from './preview-hooks/widgets-hooks';
import { hookIntoMenuPartialRefresh } from './preview-hooks/menu-hooks';
import selectiveRefreshFallbackHook from './preview-hooks/selective-refresh-fallback-hook';

let onPreviewReady = false;

const StartWPCustomizerHooks = () => {
  window.wp.customize.bind('preview-ready', () => {
    if (!onPreviewReady) {
      onPreviewReady = true;
      hookIntoWidgetPartialRefresh();

    }

    hookIntoMenuPartialRefresh();
  });
  selectiveRefreshFallbackHook();
};

export default StartWPCustomizerHooks;
