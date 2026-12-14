<template>
  <h-component
    :data-colibri-navigation-overlap="getProp('overlap') + ''"
    :class="navigationContainerClasses"
    :root="false"
    :add-visibility-class="true"
    :container="true"
    role="banner"
    name="outer">
    <div
      v-if="getProp('showTopBar')"
      :class="sectionContentClasses">
      <slot name="topBar"/>
    </div>
    <h-component
      :container="false"
      v-observer:attributes="{config : {attributeFilter : ['data-in-sticky-state'], subtree : false, childList : false}, callback : attributesChanged}"
      ref="scriptContainer"
      :class="[navigationClasses]"
      :id="getProp('id')"
      :relative="false"
      :runtime-components="['navigation']">
      <div :class="sectionContentClasses">
        <div
          v-show="showNormalState"
          data-nav-normal>
          <slot/>
        </div>
        <div
          v-show="showStickyState"
          data-nav-sticky>
          <slot name="sticky"/>
        </div>
      </div>
    </h-component>
  </h-component>
</template>

<script>
import DragAndDrop from '@/page-components/section/mixins/drag-and-drop';
import UiMixin from '@/page-components/section/mixins/ui';
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';
import PropertyList from '@/page-components/common/mixins/property-list';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { CComponentNavigation } from '@/page-components/navigation/config';
import menuItems from './data/settings/menu-items';
import _ from '@/common/utils/lodash';
import StickyScriptParamsMixin from './mixins/sticky-script-params';
import { DELETE_NODE } from '@/store/constants';
import SectionMenu from '@/page-components/base/ui/settings-menu/SectionMenu';
import FeaturedImageBgMixin from '@/page-components/common/background/mixins/featured-image-bg';

let background = {
  types: ['none', 'image', 'gradient'],
  image: {
    showParallax: true,
    featuredImage: {
      show: true,
    },
  },
};

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.typographyForContainer,
  STYLE_TAB_ITEMS.boxShadow,
];

let styledComponents = [
  {
    name: 'default',
    value: '',
    default: true,
  },
  {
    name: 'outer',
    value: 'outer',
    internal: true,
    container: true,
  },
];
let settings = {
  isLayout: true,
  background,
  styledComponents,
  overlay: {
    component: 'outer',
  },
  prefixes: {
    sticky: {
      selector: () => {
        return '.h-navigation_sticky';
      },
    },
  },
  styleTabItems,
  states: [],
  nodeStructure: CComponentNavigation.default.structure,
  menuItems,
};

export default {
  name: 'HopNavigation',
  block: 'navigation',
  components: {
    HComponent,
  },
  extends: ComponentBase,
  mixins: [
    PropertyList,
    DragAndDrop,
    UiMixin,
    StickyScriptParamsMixin,
    FeaturedImageBgMixin,
  ],

  data() {
    return {
      ancestor: '',
    };
  },

  computed: {
    navigationContainerClasses() {
      let classes = [];
      const modifiers = {
        outer: true,
        overlap: !!this.getProp('overlap'),
        'container-in-sticky': this.ancestor === 'sticky',
      };

      let bemClasses = this.b(modifiers).split(/\s+/);
      bemClasses.splice(0, 1);

      classes = classes.concat(bemClasses);
      return classes;
    },
    showNormalState() {
      return !this.ancestor || !this.hasStickySlot();
    },

    showStickyState() {
      return this.ancestor == 'sticky' && this.hasStickySlot();
    },
    showTopBar() {
      return !this.ancestor;
    },
    classes() {
      let classes = ['d-flex'];

      return classes;
    },

    sectionContentClasses() {
      let classes = ['h-section-grid-container'];
      classes.push('h-section-fluid-container');
      return classes;
    },

    sticky() {
      return this.getProp('sticky');
    },

    runtimeComponents() {
      let value = {
        sticky: this.stickyExport,
        overlap: this.getProp('overlap'),
      };

      return { navigation: { data: value } };
    },
    navigationClasses() {
      let classes = ['h-section', 'h-navigation'];
      let bemClasses = this.b();
      bemClasses = bemClasses.split(/\s+/);
      classes = classes.concat(bemClasses, this.featuredImgBgClasses);
      if (this.ancestor === 'sticky') {
        classes.push('h-navigation_sticky');
      }
      return classes;
    },

    stickyClass() {
      return this.b({ sticky: true }).split(/\s+/)[1];
    },
    numberOfChildren() {
      return this.model.children.length;
    },
    topBarSlotNrChildren() {
      return _.get(this.model, 'slots.topBar.length', 0);
    },
  },
  watch: {
    numberOfChildren(newValue) {
      if (newValue === '0' || newValue === 0) {
        this.$store.dispatch(`page/${DELETE_NODE}`, {
          id: this.model.id,
        });
      }
    },
    topBarSlotNrChildren(newValue) {
      if (Number(newValue) === 0) {
        if (this.getProp('showTopBar')) {
          this.setProp('showTopBar', false);
        }
      }
    },
  },
  mounted() {
    if (!this.isPreview) {
      this.attributesChanged();
    }
  },

  methods: {
    hasStickySlot() {
      let stickySlot = _.get(this.model, 'slots.sticky', []);
      if (!_.isEmpty(stickySlot)) {
        return true;
      }
    },

    attributesChanged() {
      if (this.isPreview) {
        return;
      }
      let ancestor = '';
      const scriptContainer = this.$refs.scriptContainer;
      if (
        scriptContainer &&
        scriptContainer.hasAttribute('data-in-sticky-state')
      ) {
        ancestor = 'sticky';
      }

      this.$store.dispatch('ui/setAncestorForComponent', {
        id: this.modelId,
        ancestor,
      });

      this.ancestor = ancestor;
    },
    ancestorToSelector(name) {
      return '.' + this.b({ [name]: true }).split(/\s+/)[1];
    },
  },
  ui: {
    menuComponent: SectionMenu,
  },
  settings,
};
</script>
