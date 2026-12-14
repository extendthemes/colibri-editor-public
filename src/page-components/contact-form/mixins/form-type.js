import CONFIG from '@/page-components/contact-form/index';

const FORM_TYPES = CONFIG.FORM_TYPES;

export default {
  computed: {
    formType() {
      let shortcode = this.getLocalProp('shortcode', '');
      const FORM_SHORTCODES = Object.values(FORM_TYPES);
      let tag = FORM_SHORTCODES.find(tag => shortcode.includes(tag));
      if (tag) {
        return tag;
      } else {
        return FORM_TYPES.OTHER;
      }
    },
    formIs() {
      let formType = this.formType;
      return {
        contactForm: formType === FORM_TYPES.CONTACT_FORM_7,
        forminator: formType === FORM_TYPES.FORMINATOR,
        wpForm: formType === FORM_TYPES.WP_FORM,
        other: formType === FORM_TYPES.OTHER,
      };
    },
  },
};
