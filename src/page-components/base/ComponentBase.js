import UiMixin from './ui/ui-mixin';
import BackgroundWrapper from '../common/background/BackgroundWrapper';
import DataModifiers from '@/common/mixins/data-modifiers';
import { states, statesById } from '@/common/node-structure/states';
import NodeMixin from '@/common/mixins/node-modifiers';
import StyleMixin from '@/page-components/base/style/styles';
import DynamicStylesMixin from '@/page-components/base/style/dynamic-styles';
import ExportMixin from '@/page-components/base/export/export';
import { UseDefaultSettingsMixin } from '@/common/mixins/use-default-path-modifiers';
import _ from '@/common/utils/lodash';
import { prefixClasses } from '@/common/node-structure/utils/style';
import LinkMixin from './mixins/link-mixin';
import {
  getNodeMerge,
  getNodeRule,
  mergeNode,
} from '@/common/node-structure/structure';
import { THEME_COLORS } from '@/store/constants';

var ComponentBase = {
  mixins: [
    UiMixin,
    DataModifiers,
    NodeMixin,
    StyleMixin,
    DynamicStylesMixin,
    ExportMixin,
    UseDefaultSettingsMixin,
    LinkMixin,
  ],
  components: { BackgroundWrapper },
  provide() {
    return this.propagate;
  },
  props: {
    previewId: [String, Number],
    isPreview: [Boolean],
    hModel: Object,
    parentModelObj: Object,
    rootModel: Object,
    disabledUi: {
      type: [Boolean, Object],
    },
    propagate: {
      type: Object,
      default() {
        return {};
      },
    },
    prefixParents: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  computed: {
    useAdvancedUi() {
      return this.$store.getters['ui/useAdvancedUi'];
    },
    themeColors() {
      return this.$store.getters[`site/${THEME_COLORS}`];
    },
    canUseHtml() {
      return !this.prefixParents.length;
    },
    componentRoot() {
      return this;
    },
    modelId() {
      return this.previewId;
    },

    previewNodes() {},

    parentModel() {
      return this.parentModelObj || this.getNodeById(this.model.parentId);
    },

    model() {
      return this.getNodeById(this.modelId);
    },

    instanceClasses() {
      return this.updateClasses && this.componentInstanceClasses();
    },

    instanceDescendantsClasses() {
      let desc = this.styledComponentsById;
      let classes = {};
      Object.keys(desc).forEach(name => {
        if (name) {
          classes[name] = this.componentInstanceClasses(name);
        }
      });
      return classes;
    },

    instanceClass() {
      return this.componentInstanceClass();
    },

    baseClass() {
      return '';
    },

    defaultPathNode() {
      return this.modelId;
    },

    states() {
      return states;
    },
  },
  created() {
    this.complyStyleOnCreated();
  },
  methods: {
    __getNodeRule() {
      return getNodeRule(this.model);
    },
    __getNodeMerge(cached = true) {
      return cached ? getNodeMerge(this.model) : mergeNode(this.model);
    },
    complyStyleOnCreated() {},
    resolveShortcode(shortcode) {
      if (this.isPreview) {
        return shortcode;
      }
      if (this.propagate.dynamicListItem) {
        let shortcodeValue = _.get(
          this.propagate.dynamicListItem,
          ['shortcodes', encodeURI(shortcode)],
          {},
        );

        return shortcodeValue.toString();
      }
      return '';
    },
    styledComponentGeneratedClasses(name) {
      return _.get(this.instanceDescendantsClasses, name, []);
    },

    prefixClasses(classes) {
      return prefixClasses(classes);
    },
  },
  watch: {
    themeColors: {
      handler(value, oldValue) {
        if (JSON.stringify(value) !== JSON.stringify(oldValue)) {
          this.updateCss(this.model);
          this.updateClasses++;
        }
      },
    },
    'model.meta.modified': {
      handler(value, oldValue) {
        this.updateCss(this.model);
        this.updateClasses++;
      },
    },

    state(value) {
      this.updateClasses++;
    },
  },
};

export default ComponentBase;
