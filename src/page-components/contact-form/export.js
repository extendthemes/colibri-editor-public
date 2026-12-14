import Vue from 'vue';
import _ from '@/common/utils/lodash';

export default [
  {
    name: 'hop-contact-form',
    element: {
      category: 'Components',
      label: 'Contact Form',
      indexGroup: 3,
      index: 27,
      icon: 'colibri-contact-form',
    },

    onImport(node) {
      if (Vue.$service.provider.data) {
        let fallback = _.get(node, 'props.shortcode', '');
        node.props.shortcode = Vue.$service.provider.data(
          'defaults.contact-form-7',
          fallback,
        );
      }
    },
  },
];
