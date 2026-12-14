<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';

export default {
  name: 'BasePanelForContainer',
  extends: ContentBasePanel,
  props: {
    modelIsOverwritten: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
