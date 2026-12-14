<template>
  <h-component
    :class="containerClasses"
    :add-classes="formAddClasses">
    <hop-shortcode
      :shortcode="shortcode"
      :class="shortcodeClasses"
      placeholder="Please set the 'Contact Form' component shortcode"
      @shortcodeLoaded="shortcodeLoaded"/>
  </h-component>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';
import { contactFormDefaultStructure as nodeStructure } from './data/defaults';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import styledComponents from './styled-components';
import STATES, { statesById } from '@/common/node-structure/states';
import _ from '@/common/utils/lodash';
import { encodeShortcodeData } from '@/page-components/utils';
import CONFIG from '@/page-components/contact-form/index';
import formTypeMixin from '@/page-components/contact-form/mixins/form-type';
import forminatorValidationDefault from '@/page-components/contact-form/data/forminator-validation-default';

const FORM_TYPES = CONFIG.FORM_TYPES;
const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.typography,
];
const settings = {
  presets: true,
  nodeStructure,
  styleTabItems,
  styledComponents,
};

const fieldsSelector = [
  'input:not([type=hidden]):not([type=submit]):not([type=button])',
  'textarea',
  'select',
].join(',');

const TEXTAREA_PREVIEW_VALUE =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

const noticesMessages = {
  error: 'This is a error preview text.',
  info: 'This is a info preview text.',
  success: 'This is a success preview text.',
};

const noticesClassesCF7 = {
  error: 'wpcf7-mail-sent-ng',
  info: 'wpcf7-validation-errors',
  success: 'wpcf7-mail-sent-ok',
};

const noticesClassesForminator = {
  error: 'forminator-error',
  info: 'forminator-loading',
  success: 'forminator-success',
};

const noticesClassesWPForms = {
  error: 'wpforms-error',
  info: 'wpforms-info',
  success: 'wpcf7-mail-sent-ok',
};

export default {
  name: 'ContactForm',
  components: {
    HopShortcode,
    HComponent,
  },
  extends: ComponentBase,
  mixins: [formTypeMixin],

  computed: {
    containerClasses() {
      let classes = [];
      switch (this.formType) {
        case FORM_TYPES.FORMINATOR:
          classes.push('h-contact-form__outer--forminator');
          break;
      }
      return classes;
    },
    shortcode() {
      let shortcode = encodeShortcodeData(this.getLocalProp('shortcode'));
      if (!shortcode) {
        return '';
      }
      return {
        tag: 'colibri_contact_form',
        attrs: {
          named: {
            use_shortcode_style: this.useShortcodeStyle ? 1 : 0,
            shortcode,
          },
        },
      };
    },
    shortcodeClasses() {
      let classes = ['h-global-transition', 'h-global-transition-all'];
      if (!this.useShortcodeStyle) {
        classes.push('h-contact-form-shortcode');
      } else {
        classes.push('h-contact-form-shortcode--no-style');
      }

      return classes;
    },
    useShortcodeStyle() {
      return this.getLocalProp('useShortcodeStyle');
    },

    formAddClasses() {
      return !this.useShortcodeStyle;
    },
    fieldsLocalState() {
      return this.getSessionProp('fieldsLocalState', STATES.NORMAL);
    },
    buttonLocalState() {
      return this.getSessionProp('buttonLocalState', STATES.NORMAL);
    },

    noticeLocalState() {
      return this.getSessionProp('currentNoticeState', 'info');
    },
  },
  watch: {
    fieldsLocalState(newValue, oldValue) {
      if (this.isPreview) {
        return;
      }
      this.swapFieldsState(newValue, oldValue);
    },
    buttonLocalState(newValue, oldValue) {
      if (this.isPreview) {
        return;
      }
      this.swapButtonState(newValue, oldValue);
    },

    noticeLocalState(newValue, oldValue) {
      if (this.isPreview) {
        return;
      }
      this.swapNoticeState(newValue, oldValue);
    },

    styledComponent(newValue) {
      if (newValue.indexOf('-notice') !== -1) {
        this.setSessionProp(
          'currentNoticeState',
          newValue.replace('-notice', ''),
        );
      }

      if (this.styledComponent === 'inputs') {
        this.setSessionProp('fieldsLocalState', this.state);
      }

      if (this.styledComponent === 'submit-button') {
        this.setSessionProp('buttonLocalState', this.state);
      }
    },

    state(newValue) {
      if (this.styledComponent === 'inputs') {
        this.setSessionProp('fieldsLocalState', newValue);
      }

      if (this.styledComponent === 'submit-button') {
        this.setSessionProp('buttonLocalState', newValue);
      }
    },

    selected(newValue) {
      if (!newValue) {
        this.setSessionProp('fieldsLocalState', STATES.NORMAL);
        this.setSessionProp('buttonLocalState', STATES.NORMAL);
        this.setSessionProp('currentNoticeState', 'error');
      }
    },
  },
  methods: {
    complyStyleOnCreated() {
      if (this.isPreview) {
        return;
      }
      this.complyStyleForminatorValidationErrors();
      const baseStoreOptions = {
        styledComponent: 'inputs',
        media: 'desktop',
      };
      let oldLocationColor = this.getStyle(
        'borderColor',
        null,
        baseStoreOptions,
      );
      if (oldLocationColor !== null) {
        let border = {
          path: '',
          value: {
            top: {
              color: oldLocationColor,
            },
            left: {
              color: oldLocationColor,
            },
            right: {
              color: oldLocationColor,
            },
            bottom: {
              color: oldLocationColor,
            },
          },
        };
        this.setStyleFromChild('border', border, baseStoreOptions);
        this.setStyle('borderColor', '', {
          ...baseStoreOptions,
          unset: true,
        });
      }
    },
    complyStyleForminatorValidationErrors() {
      let complyStyleFlagPath = 'compliedStyleFlags.forminator.validationError';
      if (!this.getProp(complyStyleFlagPath)) {
        let storeOptions = {
          styledComponent: 'validationErrors',
          media: 'desktop',
        };
        _.each(forminatorValidationDefault, (propertyValue, propertyKey) => {
          this.setStyle(propertyKey, propertyValue, storeOptions);
        });
        this.setProp(complyStyleFlagPath, true);
      }
    },
    swapFieldsState(newState, oldState) {
      let firstField = _.first(this.$el.querySelectorAll(fieldsSelector));
      this.swapElementState(firstField, newState, oldState);
    },
    swapButtonState(newState, oldState) {
      let button = this.$el.querySelector('[type=submit]');
      this.swapElementState(button, newState, oldState);
    },

    swapNoticeState(newState, oldState) {
      switch (this.formType) {
        case FORM_TYPES.CONTACT_FORM_7:
          this.swapCF7NoticeState(newState, oldState);
          break;
        case FORM_TYPES.FORMINATOR:
          this.swapForminatorNoticeState(newState, oldState);
          break;
        case FORM_TYPES.WP_FORM:
          this.swapWPFormsNoticeState(newState, oldState);
          break;
      }
    },

    swapWPFormsNoticeState(newState, oldState) {
      if (newState === 'success') {
        this.$el
          .querySelector('.wpforms-container')
          .classList.toggle('colibri-hidden', true);
        this.$el
          .querySelector('.wpforms-confirmation-container-full')
          .classList.toggle('colibri-hidden', false);
      } else {
        this.$el
          .querySelector('.wpforms-container')
          .classList.toggle('colibri-hidden', false);
        this.$el
          .querySelector('.wpforms-confirmation-container-full')
          .classList.toggle('colibri-hidden', true);
      }
    },

    swapCF7NoticeState(newState, oldState) {
      let notice = this.$el.querySelector('.wpcf7-response-output');
      if (notice) {
        notice.classList.remove('wpcf7-display-none');

        _.each(noticesClassesCF7, (value, key) => {
          notice.classList.remove(value);
        });

        if (noticesClassesCF7[newState]) {
          notice.classList.add(noticesClassesCF7[newState]);
        }

        if (noticesMessages[newState]) {
          notice.innerText = noticesMessages[newState];
        }
      }
    },
    swapForminatorNoticeState(newState, oldState) {
      let notice = this.$el.querySelector('.forminator-response-message');
      if (notice) {
        notice.classList.add('colibri-visible');

        _.each(noticesClassesForminator, (value, key) => {
          notice.classList.remove(value);
        });

        if (noticesClassesForminator[newState]) {
          notice.classList.add(noticesClassesForminator[newState]);
        }

        if (noticesMessages[newState]) {
          notice.innerText = noticesMessages[newState];
        }

        if (newState === 'error') {
          let requiredInputs = this.$el.querySelectorAll(
            '[aria-required=true]',
          );
          this.removeForminatorValidationErrors();
          requiredInputs.forEach(input => {
            let errorSpan = document.createElement('span');
            errorSpan.innerText = 'Validation error sample';
            errorSpan.classList.add('forminator-error-message');
            input.parentNode.appendChild(errorSpan);
          });
        }
        if (oldState === 'error' && newState !== 'error') {
          this.removeForminatorValidationErrors();
        }
      }
    },
    removeForminatorValidationErrors() {
      let requiredInputs = this.$el.querySelectorAll(
        '.forminator-error-message',
      );
      Array.prototype.forEach.call(requiredInputs, function(node) {
        node.parentNode.removeChild(node);
      });
    },
    shortcodeLoaded() {
      this.$nextTick(() => {
        if (!this.useShortcodeStyle) {
          this.shortcodeLoadedColibriStyle();
        }
      });
    },

    shortcodeLoadedColibriStyle() {
      this.$nextTick(() => {
        let fields = _.toArray(this.$el.querySelectorAll(fieldsSelector));
        fields.forEach(field => {
          try {
            if (field.tagName === 'TEXTAREA') {
              field.value = TEXTAREA_PREVIEW_VALUE;
            } else {
              field.value = 'Preview Value';
            }
          } catch (e) {}
        });

        this.swapNoticeState(this.noticeLocalState, this.noticeLocalState);
      });
    },
    swapElementState(element, newState, oldState) {
      if (element) {
        if (statesById[oldState] && statesById[oldState].previewClass) {
          element.classList.remove(statesById[oldState].previewClass);
        }

        if (statesById[newState]) {
          element.classList.add(statesById[newState].previewClass);
        }
      }
    },
  },
  settings,
};
</script>
