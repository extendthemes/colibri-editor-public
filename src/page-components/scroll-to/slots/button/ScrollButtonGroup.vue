<script>
import Component from '@/page-components/button/ButtonGroup';
import settings from './settings';

export default {
  name: 'ScrollButton',
  extends: Component,
  methods: {
    canSelect() {
      return false;
    },
  },
  settings,
};
</script>
