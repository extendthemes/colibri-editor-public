<script>
import _ from '@/common/utils/lodash';
import { createComponent } from '@/page-components/base/utils/create-elements';

export default {
  name: 'ModelRenderer',
  functional: true,
  props: {
    modelData: {
      type: Object,
      default() {
        return {};
      },
    },
    model: {
      type: [Object, Array],
      default() {
        return {};
      },
    },
    propagate: {
      type: Object,
      default() {
        return {};
      },
    },
    isPreview: {
      type: Boolean,
      default: false,
    },
    disabledUi: {
      type: [Boolean, Object],
      default() {
        return {};
      },
    },
  },
  render(createElement, { data, parent, props }) {

    let attrs = _.get(data, 'attrs', {});
    let model = _.get(props, 'model', {});
    let propagate = _.get(props, 'propagate', {});
    let isPreview = _.get(props, 'isPreview', parent.isPreview);
    let disabledUi = _.get(props, 'disabledUi', false);

    let parentModel = _.get(
      props,
      'modelData.parentModel',
      parent.parentModelObj,
    );
    let rootModel = _.get(props, 'modelData.rootModel', parent.rootModel);
    let prefixParents = _.get(
      props,
      'modelData.prefixParents',
      parent.prefixParents,
    );

    if (_.isEmpty(model)) {
      return createElement('span');
    }
    let composedChildren = createComponent(
      _.isArray(model) ? model : { ...model },
      createElement,
      { isPreview, ...attrs },
      {
        parentModel,
        rootModel,
        prefixParents,
        propagate,
        disabledUi,
      },
    );
    return composedChildren;
  },
};
</script>

<style scoped>
</style>
