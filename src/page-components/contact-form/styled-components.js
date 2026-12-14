import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

export default [
  {
    label: 'Form Container',
    name: 'form-container',
    value: '',
    default: true,
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      link: {
        typography: 'form-typography',
      },
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },

  {
    name: 'form-typography',
    value: 'form-typography',
    selector: [
      '.h-contact-form-shortcode',
      '.h-contact-form-shortcode p',
      '.h-contact-form-shortcode label',
      '.h-contact-form-shortcode input',
      '.h-contact-form-shortcode select',
      '.h-contact-form-shortcode textarea',
    ].join(','),
    internal: true,
  },

  {
    label: 'Labels',
    name: 'labels',
    value: 'labels',
    selector: [
      '.h-contact-form-shortcode label',
      '.h-contact-form-shortcode p label',

      '.h-contact-form-shortcode .wpcf7-not-valid-tip',

      '.h-contact-form-shortcode .forminator-row .forminator-col label',
    ].join(','),
    advancedStyle: {
      items: [STYLE_TAB_ITEMS.spacing, STYLE_TAB_ITEMS.typography],
      filters: {
        spacing: {
          padding: true,
          margin: true,
        },
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },

  {
    label: 'Fields',
    name: 'inputs',
    value: 'inputs',
    selector: [
      '.h-contact-form-shortcode  textarea',
      '.h-contact-form-shortcode  form.forminator-ui textarea.forminator-textarea',
      '.h-contact-form-shortcode  select',
      '.h-contact-form-shortcode  input:not([type="file"]):not([type="radio"]):not([type="checkbox"]):not([type="submit"])',
    ].join(','),
    states: ['hover', 'focus'],
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },

  {
    label: 'Submit Button',
    name: 'submit-button',
    value: 'submit-button',
    selector: [
      '.h-contact-form-shortcode [type="submit"]',

      '.h-contact-form-shortcode .forminator-row .forminator-col .forminator-button-submit',
    ],
    states: ['hover'],
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },

  {
    label: 'Error Notice',
    name: 'error-notice',
    value: 'error-notice',
    selector: [
      '.h-contact-form-shortcode .wpcf7-mail-sent-ng',
      '.h-contact-form-shortcode .wpcf7-aborted',

      '.h-contact-form-shortcode .wpcf7 form.failed .wpcf7-response-output',
      '.h-contact-form-shortcode .wpcf7 form.aborted .wpcf7-response-output',

      '.h-contact-form-shortcode form.forminator-ui  .forminator-response-message.forminator-error',
    ].join(','),
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.textShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },

  {
    label: 'Info Notice',
    name: 'info-notice',
    value: 'info-notice',
    selector: [
      '.h-contact-form-shortcode .wpcf7-validation-errors',

      '.h-contact-form-shortcode .wpcf7 form.invalid .wpcf7-response-output',
      '.h-contact-form-shortcode .wpcf7 form.unaccepted .wpcf7-response-output',

      '.h-contact-form-shortcode form.forminator-ui  .forminator-response-message.forminator-loading',
    ].join(','),
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.textShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },

  {
    label: 'Success Notice',
    name: 'success-notice',
    value: 'success-notice',
    selector: [
      '.h-contact-form-shortcode .wpcf7-mail-sent-ok',

      '.h-contact-form-shortcode .wpcf7 form.sent .wpcf7-response-output',

      '.h-contact-form-shortcode .wpforms-confirmation-container-full',
      '.h-contact-form-shortcode .wpforms-confirmation-container',

      '.h-contact-form-shortcode form.forminator-ui  .forminator-response-message.forminator-success',
    ].join(','),
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.textShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },
  {
    label: 'Validation Errors',
    name: 'validationErrors',
    value: 'validationErrors',
    selector: [
      '.h-contact-form-shortcode  .forminator-row .forminator-col .forminator-error-message',

    ].join(','),
    internal: true,
  },
];
