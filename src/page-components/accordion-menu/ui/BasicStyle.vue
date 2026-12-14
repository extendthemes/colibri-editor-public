
<script>
import basicStyle from '@/page-components/menu/ui/BasicStyle';
const accordionBasicStyleHide = {
  mainMenu: {
    spacingBetween: true,
  },
  hoverEffect: {
    all: true,
  },
  subMenu: {
    distance: true,
  },
};

export default {
  extends: basicStyle,
  hideElements: accordionBasicStyleHide,
};
</script>

<style scoped>
</style>
