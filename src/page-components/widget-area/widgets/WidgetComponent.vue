<template>
  <h-component
    v-show="showWidget"
    :add-classes="false"
    :container="true"
    data-aos-selector=".widget"
    @click="handleLinkClickEvent"/>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';

const settings = {
  overlay: { selector: '.widget' },
};
export default {
  name: 'WidgetComponent',
  components: { HComponent },
  extends: ComponentBase,
  data() {
    return {
      showWidget: false,
      clearShowAnimationTimeout: null,
      showAnimation: false,
    };
  },
  computed: {
    appearanceEffect() {
      return this.getLocalProp('appearanceEffect', null);
    },
    restartAppearanceEffect() {
      return this.getSessionProp('restartAppearanceEffect', false);
    },
    appearanceDuration() {
      const storeOptions = {
        media: 'desktop',
        styledComponent: this.containerStyledComponent,
      };
      const defaultValue = 1000;
      return this.getLocalStyle(
        'animation.duration.value',
        defaultValue,
        storeOptions,
      );
    },
  },
  watch: {
    restartAppearanceEffect(value, oldValue) {
      if (value && value !== oldValue) {
        this.showAnimationFunction();
      }
    },
    appearanceEffect(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.showAnimationFunction();
      }
    },
  },
  methods: {
    showAnimationFunction() {
      clearTimeout(this.clearShowAnimationTimeout);
      this.showAnimation = true;
      this.updateComponent();
      let duration = Number.parseInt(this.appearanceDuration) + 500;
      this.clearShowAnimationTimeout = setTimeout(() => {
        this.showAnimation = false;
      }, duration);
    },

    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },
    componentInstanceClass(name, type) {
      return this.$parent.componentInstanceClass(name, type);
    },

    updateComponent() {
      let selector = `[data-customize-widget-id="${this.propagate.widgetId}"]`;
      let widget = this.$parent.$el.querySelector(selector);
      if (widget) {
        if (this.$el.querySelector(selector)) {
          this.$el.removeChild(this.$el.querySelector(selector));
        }
        let clone = widget.cloneNode(true);

        for (let i = 0; i < clone.attributes.length; i++) {
          let attr = clone.attributes.item(i);

          if (attr.name.indexOf('data-customize-') === 0) {
            clone.removeAttribute(attr.name);
          }
        }

        clone.removeAttribute('id');

        this.$el.appendChild(clone);

        if (!this.getSessionProp('widgetId')) {
        this.setSessionProp('widgetId', this.propagate.widgetId);
        }

        this.afterUpdate();

        const stopAnimationClass = 'colibri-stop-animation';
        if (!this.showAnimation) {
          clone.classList.add(stopAnimationClass);
        } else if (clone.classList.contains(stopAnimationClass)) {
          clone.classList.remove(stopAnimationClass);
        }
      }

      this.showWidget = !!widget;
    },

    afterUpdate() {},
  },
  settings,
};
</script>
