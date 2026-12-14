<script>
import _ from '@/common/utils/lodash';
import { hrefIsNotEmpty } from '@/common/node-structure/props/link-control';
let disableClick = {
  on: {
    '!click.self': e => {
      e.preventDefault();
    },
  },
};
export default {
  name: 'LinkWrapper',
  functional: true,

  props: {
    root: {
      type: Boolean,
      default: false,
    },
    useSpan: {
      type: Boolean,
      default: false,
    },
  },

  render(createElement, { data, children, parent, props }) {
    let href = _.get(data, 'attrs.href');
    if (hrefIsNotEmpty(href)) {
      _.set(data, 'attrs.h-use-smooth-scroll', true);
      if (parent.isPreview) {
        return createElement('a', data, children);
      } else {
        return createElement(
          'a',
          _.merge({}, data, {
            attrs: { href: null },
            on: {
              click: e => {
                e.preventDefault();
              },
            },
          }),
          children,
        );
      }
    } else {
      if (props.root && !parent.isPreview) {
        return createElement('a', {}, children);
      }
      if (props.useSpan) {
        if (data.href) {
          delete data.href;
        }

        return createElement('span', data, children);
      }
      return children;
    }
  },
};
</script>

<style scoped>
</style>
