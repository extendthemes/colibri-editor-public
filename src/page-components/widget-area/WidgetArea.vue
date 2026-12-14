<template>
  <h-component
    :runtime-components="['widget-area']"
    class="h-widget-area">
    <hop-shortcode
      v-show="!items.length"
      ref="widgetAreaContent"
      :shortcode="shortcode"
      class="widget-shortcode"
      @shortcodeLoaded="shortcodeLoaded"/>

    <slot v-show="false"/>

    <template
      v-for="item in items">
      <model-renderer
        v-if="!isPreview"
        :key="item.uuid"
        :data-colibri-widget-id="item.widgetId"
        :propagate="{'widgetId' : item.widgetId}"
        :model="item"/>
    </template>

  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { widgetAreaDefaultStructure as nodeStructure } from './defaults';
import styledComponents from './styled-components';
import VueCustomizerBinds from '@/common/mixins/vue-customizer-binds';
import {
  WIDGET_COMPONENT_MAP,
  COMPONENT_TO_CLASS_MAP,
} from '@/page-components/widget-area/constants';
import { selectWidgetMixin } from '@/page-components/widget-area/mixins';
import ModelRenderer from '@/page-components/common/ModelRenderer';
import TopSettingsMenu from '@/page-components/base/ui/settings-menu/TopSettingsMenu';
import _ from '@/common/utils/lodash';

const settings = {
  nodeStructure,
  styledComponents,
  presets: true,
};

export default {
  name: 'WidgetArea',
  components: {
    ModelRenderer,
    HComponent,
    HopShortcode,
  },
  extends: ComponentBase,
  mixins: [VueCustomizerBinds, selectWidgetMixin],
  data() {
    return {
      wpCustomizerPartialRefreshes: [],
      items: [],
    };
  },
  computed: {
    widgets() {
      return _.get(this.model, 'children', []);
    },
    runtimeComponents() {
      let value = {
        componentsWithEffects: this.appearanceEffectData,
      };

      return { 'widget-area': { data: value } };
    },
    appearanceEffectData() {
      if (!this.isPreview) {
        return;
      }
      let widgets = this.widgets;
      let widgetsData = [];
      widgets.forEach(widget => {
        let appearanceEffect = this.getLocalProp('appearanceEffect', null, {
          nodeId: widget.id,
        });
        if (!appearanceEffect) {
          return;
        }
        let widgetClass = COMPONENT_TO_CLASS_MAP[widget.name];
        let selector = `.${widgetClass}`;

        widgetsData.push({
          selector,
          effect: appearanceEffect,
        });
      });

      return widgetsData;
    },
    shortcode() {
      let embed = {
        tag: 'colibri_widget_area',
        attrs: {
          named: {
            id: this.getLocalProp('widgetAreaId', ''),
          },
        },
      };
      return embed;
    },
  },
  created() {
    if (this.isPreview) {
      return;
    }

    let areaId = `colibri-${this.getLocalProp('widgetAreaId', '')}`;
    let sidebarId = `sidebars_widgets[${areaId}]`;

    this.wpCustomizerPartialRefreshes.push({
      match: (wpCustomize, keys) => {
        if (keys.indexOf(sidebarId) !== -1) {
          return true;
        }

        for (let i = 0; i < keys.length; i++) {
          if (keys[i].indexOf('widget_') !== -1) {
            return true;
          }
        }

        return false;
      },
      handle: _.debounce(this.updateChildren, 100),
    });

    this.wpCustomizerSettings.push({
      setting: sidebarId,
      handle: this.customizerSettingChanged,
    });
  },

  mounted() {
    if (this.isPreview) {
      return;
    }
    this.$el.addEventListener(
      'click',
      event => {
        let element = event.target;

        if (!element.classList.contains('widget')) {
          element = element.closest('.widget');
        }

        if (element) {
          let widget = _.filter(element.classList, function(item) {
            return item.indexOf('widget_') !== -1;
          }).reduce((accumulator, item) => {
            if (!accumulator) {
              return item;
            }

            if (item === 'widget_custom_html') {
              accumulator = item;
            }

            return accumulator;
          }, '');

          if (widget) {
            this.selectWidget(WIDGET_COMPONENT_MAP[widget]);
            event.preventDefault();
            event.stopPropagation();
          }
        }
      },
      true,
    );
  },
  methods: {
    shortcodeLoaded() {
      this.activeSection();
      this.$nextTick(() => {
        this.updateChildren();
      });
    },

    findWidgetModel(widget) {
      let children = _.get(
        this.$store.getters['page/allNodesById'],
        `${this.model.id}.children`,
      );
      return _.find(children, {
        name: WIDGET_COMPONENT_MAP[widget],
      });
    },

    updateChildren() {
      let widgets = _.map(
        this.$refs.widgetAreaContent.$el.querySelectorAll('.widget'),
        function(item) {
          let selector = _.filter(item.classList, function(item) {
            return item.indexOf('widget_') !== -1;
          }).reduce((accumulator, item) => {
            if (!accumulator) {
              return item;
            }

            if (item === 'widget_custom_html') {
              accumulator = item;
            }

            return accumulator;
          }, '');

          return {
            item,
            selector,
          };
        },
      );
      this.items = [];

      _.each(widgets, (widget, index) => {
        if (!WIDGET_COMPONENT_MAP[widget.selector]) {
          return;
        }
        let foundModel = this.findWidgetModel(widget.selector);

        let found = !!foundModel;
        if (!found) {
          this.addChild(WIDGET_COMPONENT_MAP[widget.selector], {
            silent: true,
          });
        }

        let item = _.clone(this.findWidgetModel(widget.selector));

        if (item) {
          item = _.extend(item, {
            uuid: item.id + '-' + index,
            widgetId: widget.item.dataset['customizeWidgetId'],
          });
          this.items.push(item);
        }
      });

      this.updateWidgetsContent();
    },

    customizerSettingChanged() {
      this.$nextTick(() => {
        this.updateChildren();
      });
    },

    updateWidgetsContent() {
      this.$nextTick(() => {
        this.items.forEach(item => {
          let node = this.$el.querySelector(
            `[data-colibri-widget-id=${item.widgetId}]`,
          );

          if (node && node.__vue__) {
            node.__vue__.updateComponent();
          }
        });
      });
    },

    activeSection() {
      try {
        top.wp.customize
          .section(
            'sidebar-widgets-colibri-' + this.getLocalProp('widgetAreaId', ''),
          )
          .activate();
      } catch (e) {
        console.error('WidgetArea', e);
      }
    },
  },
  settings,
};
</script>

<style>
.customize-partial-edit-shortcut {
  display: none;
}

.colibri-empty-widget-area {
  min-height: 300px;
  background: #f2fafe;
  border: 1px solid #ace2fb;
}

.colibri-empty-widget-area p {
  color: #03a9f4 !important;
  font-size: 14px !important;
}
</style>
