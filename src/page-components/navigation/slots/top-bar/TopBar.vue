<script>
import { nodeStructure } from './index';

const settings = {
  presets: true,
  nodeStructure,
};
export default {
  name: 'TopBar',
  functional: true,
  settings,
  render(createElement, { data, parent, children }) {
    return children;
  },
};
</script>
