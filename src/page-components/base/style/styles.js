import { statesById } from '@/common/node-structure/states';
import _ from '@/common/utils/lodash';
import { getNodeMerge } from '@/common/node-structure/structure';
import Vue from 'vue';

const StyleMixin = {
  created() {
    if (!this.isPreview || Vue.$app.renderCssOnCreated) {
      this.updateCss(this.hModel, true);
    }
  },

  data() {
    return {
      updateClasses: 1,
    };
  },

  methods: {
    componentLocalInstanceId(type) {
      return type + '-' + this.model.id;
    },
    componentInstanceClass(name, type) {
      let id = this.model.styleRef;
      switch (type) {
        case 'local':
        case 'dynamic':
          id = this.componentLocalInstanceId(type);
          break;
      }
      return 'style-' + id + (name ? '-' + name : '');
    },

    getStyledComponentState(name) {
      let styledComponent = this.styledComponent;
      if (name == styledComponent || (!name && !styledComponent)) {
        return this.state;
      }
      return false;
    },

    componentInstanceClasses(name) {
      let mediasById = this.$store.getters['mediasById'];
      let classes = [];

      let state = this.getStyledComponentState(name);

      let instanceClass = this.componentInstanceClass(name);
      let instanceClassLocal = this.componentInstanceClass(name, 'local');

      for (let media in mediasById) {
        let isDefault = this.isDefaultMedia(media);
        if (isDefault || !this.isPreview) {
          classes = classes.concat([instanceClass, instanceClassLocal]);
        }
      }

      if (!this.isPreview) {
        if (state) {
          classes.push(statesById[state].previewClass);
        }
      }

      classes = _.uniq(classes);
      return classes;
    },

    ancestorToSelector(name) {
      let selector = false;
      let prefixParents = this.prefixParents;
      _.each(prefixParents, prefix => {
        if (prefix && prefix[name]) {
          selector = prefix[name].selector();
        }
      });
      return selector;
    },

    updateCss(model, long = false) {
      if (this.isPreview) {
        this.generateComponentCss(model, long);
        return;
      }
      this.$store._vm.$emit('updateOverlays');
      this.generateComponentCss(model, long);
    },

    generateComponentCss(model, long = false) {
      let { style } = getNodeMerge(model);
      _.each(style, (obj, type) => {
        this._updateCss(model, obj, type, long);
      });
    },

    ancestorPrefix(name, selector) {
      let ancestorSelector =
        name === 'default' ? '' : this.ancestorToSelector(name);

      if (ancestorSelector === false) {
        return false;
      }

      let selectorClass = '.' + selector;

      return ancestorSelector
        ? [
            ancestorSelector + ' ' + selectorClass,
            ancestorSelector + selectorClass,
          ].join(',')
        : selectorClass;
    },

    _updateCss(model, style, type, long = false) {
      if (!style) {
        this.updateClasses++;
        return;
      }

      let styledComponents = this.styledComponents;
      let allowedDescendants = ['default'].concat(
        _.map(styledComponents, 'value'),
      );

      let ancestors = _.merge(
        {},
        { default: _.omit(style, 'ancestor') },
        style.ancestor,
      );

      _.each(ancestors, (ancestor, ancestorName) => {
        let rootStyleOptions = {
          selector: this.ancestorPrefix(
            ancestorName,
            this.componentInstanceClass(undefined, type),
          ),
          descendant: '',
          baseClass: this.baseClass,
          styledComponents: this.styledComponents,
          node: model,
          htmlSupport: this.canUseHtml,
        };

        let skipReset = ancestor !== 'default' && !rootStyleOptions.selector;
        if (!skipReset) {
          this.$styleManager.resetComponentRules(rootStyleOptions);
        }

        let descendants = _.pick(ancestor.descendants, allowedDescendants);

        if (descendants) {
          for (let descendantName in descendants) {
            let descStyle = descendants[descendantName];
            let descData = _.find(styledComponents, { name: descendantName });
            let stateHolder = _.get(descData, 'stateHolder', '');
            if (!descData || !descData.selector) {
              let descOptions = {
                descendant: descendantName,
                stateHolder,
                selector: this.ancestorPrefix(
                  ancestorName,
                  this.componentInstanceClass(descendantName, type),
                ),
                selectorFct: ({ descendantName }) => {
                  return this.ancestorPrefix(
                    ancestorName,
                    this.componentInstanceClass(descendantName, type),
                  );
                },
                styledComponents: this.styledComponents,
                node: model,
                htmlSupport: this.canUseHtml,
              };

              if (!skipReset) {
                this.$styleManager.resetComponentRules(descOptions);
              }

              this._addComponentRules(descStyle, descOptions);
            }
          }
        }

        this._addComponentRules(ancestor, rootStyleOptions, long);
      });
    },

    _addComponentRules(style, options, long = false) {
      if (options.selector === false) {
        return;
      }

      if (this.complyStyle) {
        style = _.cloneDeep(style);
        style = this.complyStyle(style, options);
      }

      this.$styleManager.addComponentRules(style, options, long);
    },
  },
};

export default StyleMixin;
