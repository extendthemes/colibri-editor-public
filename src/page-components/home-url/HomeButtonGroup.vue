<script>
import ButtonGroup from '@/page-components/button/ButtonGroup';
export default {
  name: 'HomeURLButtonGroup',
  extends: ButtonGroup,
  methods: {
    canSelect() {
      return false;
    },
  },
};
</script>

<style scoped>
</style>
