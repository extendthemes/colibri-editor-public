<script>
import _ from '@/common/utils/lodash';
import {
  createComponent,
  collectPrefixParents,
  createVNodeData,
} from '@/page-components/base/utils/create-elements';

export default {
  name: 'HopRootElement',
  props: {
    nodes: {
      type: Object,
      required: true,
    },
    isPreview: Boolean,
  },

  computed: {
    html() {
      return this.$el.innerHTML;
    },
  },

  created() {
    this.renderers = {};
  },

  beforeDestroy() {
    this.renderers = {};
  },

  render(h) {
    let renderedNodes = this.nodes;

    let children = _.get(renderedNodes, 'children', []);

    let rendered = [];
    let has = {};

    for (let child of children) {
      let modified = _.get(child, 'meta.modified');
      let cacheKey = child.id + '-' + modified;

      has[cacheKey] = true;

      if (!this.renderers[cacheKey]) {
        this.renderers[cacheKey] = createComponent(
          child,
          h,
          { isPreview: this.isPreview },
          {
            parentModel: renderedNodes,
            rootModel: child,
            prefixParents: collectPrefixParents(child, []),
          },
        );
      } else {
      }

      rendered.push(this.renderers[cacheKey]);
    }

    for (let id in this.renderers) {
      if (!has[id]) {
        this.renderers[id] = null;
      }
    }


    let vNode = createVNodeData(renderedNodes, {
      attrs: { isPreview: this.isPreview },
    });

    return h(renderedNodes.name, vNode, rendered);
  },
};
</script>


<style>
div {
  -moz-user-select: none;
  -ms-user-select: none;
  -webkit-user-select: none;
  user-select: none;
}
</style>
