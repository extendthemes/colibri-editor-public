<template>
  <h-component
    :light-box="lightBox"
    :data-style-class="componentInstanceClass()"
    :class="['colibri_search_container', {'search-in-customizer': !isPreview}]"
    data-colibri-component="search">
    <hop-shortcode
      :shortcode="shortcode"/>
  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import { searchDefaultStructure as nodeStructure } from './defaults';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { getIconShortcode } from '@/common/utils/icons';

const settings = {
  states: ['hover'],
  presets: true,
  styledComponents: [
    {
      name: 'container',
      label: 'container',
      value: '',
      default: true,
      states: ['hover'],
    },
    {
      name: 'button',
      value: 'button',
      selector: '.colibri_search_button',
      states: ['hover'],
    },
    {
      name: 'icon',
      value: 'icon',
      selector: '.colibri_search_button svg',
      internal: true,
    },
    {
      name: 'input',
      value: 'input',
      selector: '.colibri_search_input',
      states: ['hover', 'focus'],
    },
    {
      name: 'lightboxOverlay',
      label: 'Lightbox overlay',
      value: 'lightboxOverlay',
      selector: '.fancybox-bg',
      internal: true,
    },
    {
      name: 'lightboxInput',
      label: 'Lightbox input',
      value: 'lightboxInput',
      selector: '.fancybox-slide .colibri_search_input',
      internal: true,
      states: ['hover', 'focus'],
    },
  ],
  nodeStructure,
};

export default {
  name: 'Search',
  components: {
    HComponent,
    HopShortcode,
  },
  extends: ComponentBase,
  computed: {
    lightBox() {
      if (this.getProp('layout') === 'iconWithLightbox') {
        return 'showLightBox';
      } else {
        return 'hideLightBox';
      }
    },
    shortcode() {
      let preview = this.isPreview;
      let shortcode = {
        tag: 'colibri_search',
        content: this.content,
        type: '',
        attrs: {
          named: { preview },
        },
      };
      return shortcode;
    },
    iconSvg() {
      let name = this.getLocalProp('iconName');
      if (name !== '') {
        return _.get(this.icons, name, getIconShortcode(name));
      }
      return '';
    },
    content() {
      let layout = this.getProp('layout'),
        placeholderText = this.getLocalProp('placeholderText'),
        buttonType = this.getProp('buttonType'),
        buttonIcon = '',
        buttonText = '';
      if (this.getProp('buttonType') === 'icon') {
        buttonIcon = this.iconSvg;
      } else {
        buttonText = this.getLocalProp('buttonText');
      }
      let searchHtml = `<div class="d-flex">
        ${
          layout !== 'iconWithLightbox'
            ? `<input  class="colibri_search_input search-field" placeholder="${placeholderText}" name="s">`
            : `<input  class="colibri_search_input search-field colibri_logo_hide" placeholder="${placeholderText}" name="s">`
        }
      ${
        layout !== 'inputOnly'
          ? `<button ${
              layout !== 'iconWithLightbox' ? `type="submit"` : `type="button"`
            } class="colibri_search_button search-submit">${
              buttonType === 'icon' ? buttonIcon : `<span>${buttonText}</span>`
            }</button>`
          : ''
      }
    </div>`;

      return searchHtml;
    },

    icons() {
      return this.$store.getters['site/ALL_SVG_ICONS'];
    },
  },
  settings,
};
</script>
