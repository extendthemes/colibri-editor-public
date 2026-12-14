<script>
import _ from '@/common/utils/lodash';
import { createComponent } from '@/page-components/base/utils/create-elements';

export default {
  name: 'HopMirror',
  functional: true,
  render(createElement, { data, parent, props }) {
    let source = _.get(data.attrs.hModel, 'props.source');
    let inner = _.get(data.attrs.hModel, 'props.inner');

    if (data.attrs.isPreview) {
      return createElement(`span`, {
        attrs: { 'data-placeholder': source },
      });
    }

    let mirroredNodes = parent.$store.getters['page/mirroredNodes'];
    let component = _.get(mirroredNodes, `${source}`, []);
    if (component.length) {
      if (inner) {
        let children = _.get(component[0], `children`, []);
        if (children.length) {
          return createComponent(
            children,
            createElement,
            { isPreview: data.attrs.isPreview },
            {
              parentModel: data.attrs.parentModelObj,
              rootModel: data.attrs.rootModel,
              prefixParents: data.props.prefixParents,
            },
          );
        }
      } else {
        return createComponent(
          component[0],
          createElement,
          { isPreview: data.attrs.isPreview },
          {
            parentModel: data.attrs.parentModelObj,
            rootModel: data.attrs.rootModel,
            prefixParents: data.props.prefixParents,
          },
        );
      }
    }
  },
};
</script>

<style scoped>
</style>
