import _ from '@/common/utils/lodash';
import { THEME_COLORS, THEME_TYPOGRAPHY } from '@/store/constants';
import { unitValueString } from '@/common/node-structure/styles/typography';
import { getMediaPath } from './utils';
import { mediasById } from '@/common/node-structure/medias';
import { generateGutenbergStyle } from '@/page-components/body/gutenberg-style';
import { generateWoocommerceStyle } from '@/page-components/body/woocommerce-style';
import panelsStyledComponents from './panels-styled-components';

const globalStyleMixin = {
  computed: {
    typography() {
      return this.$store.getters['site/' + THEME_TYPOGRAPHY];
    },
    themeColors() {
      return this.$store.getters[`site/${THEME_COLORS}`];
    },
    themeGlobal() {
      return this.$store.getters['site/THEME_GLOBAL'];
    },

    selectedMedia() {
      let media = this.$store.getters['ui/selectedMedia'];
      return media;
    },
    mediasById() {
      return this.$store.getters['mediasById'];
    },
  },

  watch: {
    themeGlobal: {
      immediate: true,
      deep: true,
      handler(newValue) {
        this.addVerticalSpace(newValue);
        this.addHorizontalSpace(newValue);

        this.addGlobalEffect(newValue);
        this.addGutenbergStyle();
        this.addWoocommerceStyle();

        this.getSectionSpacing(newValue);
        this.addMultilanguageStyle(newValue);
        this.addTemplatesStyle(newValue);
      },
    },
    typography: {
      immediate: true,
      handler(newTypography, oldTypography) {
        if (!_.isEqual(newTypography, oldTypography)) {
          this.updateTypographyStyle(newTypography);
        }
      },
    },
    themeColors(newValue, oldValue) {
      if (!_.isEqual(newValue, oldValue)) {
        this.updateTypographyStyle(this.typography);
        this.addGutenbergStyle();
        this.addWoocommerceStyle();
      }
    },
  },
  methods: {
    addTemplatesStyle(globalStyle) {
      let keys = _.keys(_.get(globalStyle, 'templates', {}));
      _.each(keys, key => {
        this._updateGlobalStyle(globalStyle, `templates.${key}`);
      });
    },
    addMultilanguageStyle(globalStyle) {
      this._updateGlobalStyle(globalStyle, 'multilanguage');
    },
    _updateGlobalStyle(globalStyle, property) {
      const style = _.get(globalStyle, `${property}.style`, {});
      const styledComponents = _.get(panelsStyledComponents, property);
      const node = { type: 'global', styleRef: property };
      this._updateCss(style, node, styledComponents);
    },
    _updateCss(style, node, { styledComponents, rootSelector }) {
      styledComponents.forEach(styledComponent => {
        let currentStyle = null;
        if (styledComponent.default || styledComponent.value === '') {
          currentStyle = _.omit(style, 'descendants');
        } else {
          let path = `descendants.${styledComponent.value}`;
          currentStyle = _.get(style, path);
        }
        if (!currentStyle || _.isEmpty(currentStyle)) {
          return;
        }
        this._addComponentRules(currentStyle, {
          selector: `${rootSelector} ${styledComponent.selector}`,
          descendant: styledComponent.value,
          styledComponents,
          node,
        });
      });
    },
    _addComponentRules(style, options, long = false) {
      if (options.selector === false) {
        return;
      }
      this.$styleManager.addComponentRules(style, options, long);
    },
    addGlobalEffect(newValue) {
      let transitionDuration = _.get(newValue, 'transition.duration', {});
      if (!_.isEmpty(transitionDuration)) {
        transitionDuration = unitValueString(transitionDuration);
        this.$styleManager.addComponentRules(
          { transitionDuration },
          {
            selector:
              '[class*=style-], [class*=local-style-], .h-global-transition, .h-global-transition-all, .h-global-transition-all *',
            node: { type: 'global', styleRef: 'h-element' },
          },
        );
      }
    },

    addGutenbergStyle() {
      generateGutenbergStyle(this.$styleManager, this.themeColors);
    },

    addWoocommerceStyle() {
      generateWoocommerceStyle(this.$styleManager, this.themeColors);
    },

    updateTypographyStyle(typography) {
      let media = {};
      _.each(typography.media, (holders, name) => {
        media[name] = { typography: holders };
      });

      this.$styleManager.addComponentRules(
        {
          typography: {
            ..._.omit(typography, ['media']),
          },
          media: { ...media },
        },
        {
          selector: 'body',
          node: { type: 'global' },
        },
      );
      this.$nextTick(() => {
        this.$styleManager.forceUpdate();
      });
    },
    addHorizontalSpace(themeGlobal) {
      let widgetStyle = {};
      let containerStyle = {};

      _.each(mediasById, (mediaObj, mediaId) => {
        let path = getMediaPath('hSpace', mediaId);
        let mediaValue = _.get(themeGlobal, path, {});
        if (!_.isEmpty(mediaValue)) {
          let halfMargin = unitValueString({
            value: parseInt(mediaValue.value / 2),
            unit: 'px',
          });

          let marginLeft = getMediaPath('marginLeft', mediaId);
          let marginRight = getMediaPath('marginRight', mediaId);

          let paddingLeft = getMediaPath('paddingLeft', mediaId);
          let paddingRight = getMediaPath('paddingRight', mediaId);
          _.set(widgetStyle, paddingLeft, halfMargin);
          _.set(widgetStyle, paddingRight, halfMargin);

          _.set(containerStyle, marginLeft, '-' + halfMargin);
          _.set(containerStyle, marginRight, '-' + halfMargin);
        }
      });

      this.$styleManager.addComponentRules(widgetStyle, {
        selector: '.h-x-container-inner > *',
        node: { type: 'global', styleRef: 'h-element' },
      });

      this.$styleManager.addComponentRules(containerStyle, {
        selector: '.h-x-container-inner',
        node: { type: 'global', styleRef: 'h-element' },
      });
    },

    addVerticalSpace(themeGlobal) {
      let widgetStyle = {};
      let containerStyle = {};

      _.each(mediasById, (mediaObj, mediaId) => {
        let path = getMediaPath('vSpace', mediaId);
        let mediaValue = _.get(themeGlobal, path, {});
        if (!_.isEmpty(mediaValue)) {
          let marginBottom = unitValueString(mediaValue);
          let path = `marginBottom`;
          if (mediaId !== 'desktop') {
            path = `media.${mediaId}.${path}`;
          }
          _.set(widgetStyle, path, marginBottom);
          _.set(containerStyle, path, '-' + marginBottom);
        }
      });

      this.$styleManager.addComponentRules(widgetStyle, {
        selector:
          '.h-y-container > *:not(:last-child), .h-x-container-inner > *',
        node: { type: 'global', styleRef: 'h-element' },
      });

      this.$styleManager.addComponentRules(containerStyle, {
        selector:
          '.h-x-container-inner, .h-column__content > .h-x-container > *:last-child',
        node: { type: 'global', styleRef: 'h-element' },
      });
    },

    getSectionSpacing(themeGlobal) {
      let style = {};
      _.each(mediasById, (mediaValue, mediaId) => {
        let propPath = 'padding';
        let path = getMediaPath('sectionSpacing', mediaId);
        let sectionSpacing = _.get(themeGlobal, path, {});

        let padding = {
          top: sectionSpacing,
          bottom: sectionSpacing,
        };
        if (mediaId !== 'desktop') {
          _.set(style, `media.${mediaId}.${propPath}`, padding);
        } else {
          _.set(style, propPath, padding);
        }
      });

      this.$styleManager.addComponentRules(style, {
        selector: '.h-section-global-spacing',
        node: { type: 'global', styleRef: 'h-element' },
      });
    },
  },
};

export { globalStyleMixin };
