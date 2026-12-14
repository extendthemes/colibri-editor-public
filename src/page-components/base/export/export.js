import { updateExport } from '@/page-components/base/export/export-store';
import _ from '@/common/utils/lodash';
import { isSafeObjectPath } from '@/common/utils/remote-content';

const RuntimeComponentAttrName = 'data-colibri-component';

const ExportMixin = {
  methods: {
    updateExport(value, node = {}) {
      if (this.isPreview) {
        updateExport('data', value, node);
      } else {
        if (!window.colibriData) {
          window.colibriData = {};
        }
        let { id } = node;
        if (!isSafeObjectPath(id)) {
          return;
        }
        _.set(window.colibriData, `${id}.data`, value);
      }
    },

    eachRuntimeComponent(name, clb) {
      if (this.isPreview) {
        return;
      }
      this.$nextTick(() => {
        let $nodes = [];
        let sel = `[${RuntimeComponentAttrName}][v-previewid="${_.get(
          this.model,
          'id',
        )}"]`;
        let $el = window.jQuery(this.$el);
        if ($el.is(sel)) {
          $nodes.push($el);
        }
        $nodes = $nodes.concat(
          $el
            .find(sel)
            .toArray()
            .map(el => jQuery(el)),
        );


        _.each($nodes, $node => {
          try {
            clb($node);
          } catch (e) {
            console.error(e);
          }
        });
      });
    },

    destroyComponent(name) {
      if (this.isPreview) {
        return;
      }
      this.eachRuntimeComponent(name, $node => {
        let path = `colibri.${name}`;
        if ($node && $node[path]) {
          $node[path]('stop');
        }
      });
    },

    resetComponent(name, component) {
      if (this.isPreview) {
        return;
      }
      let path = `colibri.${name}`;
      this.eachRuntimeComponent(name, $node => {
        if ($node && $node[path]) {
          try {
            $node[path]('stop');
          } catch (e) {
            console.error(e);
          }

          if (!component || !component.remove) {
            try {
              if (component && !_.isNil(component.data)) {
                $node[path]('updateOpts');
              }
            } catch (e) {
              console.error(e);
            }

            $node[path]('start');
          }
        }
      });
    },
  },

  beforeDestroy() {
    if (this.isPreview) {
      return;
    }
    let components = this.runtimeComponents;
    _.each(components, (component, name) => {
      this.destroyComponent(name);
    });
  },
  computed: {
    componentExport() {
      return {};
    },
    runtimeComponents() {
      return false;
    },
  },
  watch: {
    runtimeComponents: {
      immediate: true,
      handler(components, oldComponents) {
        if (JSON.stringify(components) == JSON.stringify(oldComponents)) {
          return;
        }
        _.each(components, (component, name) => {
          let { id, partialId } = this.model;
          let componentId = id;


          if (this.isPreview) {
            if (component.data) {
              updateExport('data', component.data, {
                id: componentId,
                partialId,
              });
            }
          } else {
            if (!window.colibriData) {
              window.colibriData = {};
            }

            if (component.data && isSafeObjectPath(componentId)) {
              _.set(window.colibriData, `${componentId}.data`, component.data);
            }

            this.resetComponent(name, component);
          }
        });
      },
    },
    componentExport: {
      immediate: true,
      handler(value) {
        if (!this.runtimeComponents) {
          this.updateExport(value, this.model);
        }
      },
    },
  },
};

export default ExportMixin;
