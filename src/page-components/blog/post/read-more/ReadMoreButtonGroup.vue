
<script>
import ButtonGroup from '@/page-components/button/ButtonGroup';
export default {
  name: 'ReadMoreButtonGroup',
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
