<script>
import _ from '@/common/utils/lodash';
import { getIconAttribution, getIconShortcode } from '@/common/utils/icons';

export default {
  name: 'SvgIcon',
  functional: true,
  props: {
    name: String,
  },
  render(createElement, { parent, props, data }) {
    let icons = parent.$store.getters['site/ALL_SVG_ICONS'];
    if (props.name !== '') {
      let icon = _.get(
        icons,
        props.name,
        getIconShortcode(props.name),
      );
      let attribution = getIconAttribution(props.name);
      icon = `${attribution}${icon}`;
      return createElement('span', {
        class: ['h-svg-icon'].concat(data.class),
        domProps: { innerHTML: icon },
      });
    }
    return;
  },
};
</script>

<style scoped>
</style>
