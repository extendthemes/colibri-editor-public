<template>
  <div class="add-elements-base-panel-container add-components-panel-container">
    <div class="add-elements-header">
      <div class="elements-list-search-container elements-container-horizontal-padding">
        <el-input
          ref="search"
          v-model="searchString"
          :autofocus="true"
          class="elements-list-search"
          placeholder="Component search"/>
      </div>
    </div>
    <div
      ref="contentContainer"
      class="add-elements-content add-elements-base-panel-container">
      <VuePerfectScrollbar
        v-if="!elementsListIsEmpty"
        class="add-elements-list-scroll-area">
        <el-collapse
          v-model="activeCollapsible"

          class="add-elements-el-collapse">
          <el-collapse-item
            v-for="(itemCategory, index) in categories"
            :key="itemCategory + '#' + refreshKey"
            :title="itemCategory"
            :name="itemCategory">
            <div
              slot="title"
              class="add-item-collapse-title-container d-flex align-items-center ">
              <div class="d-inline-flex align-items-center">
                <svgicon
                  name="font-awesome/caret-down-solid"
                  width="16"
                  height="16"
                  class="add-item-collapse-icon add-item-icon-down"/>
                <svgicon
                  name="font-awesome/caret-right-solid"
                  width="16"
                  height="16"
                  class="add-item-collapse-icon add-item-icon-right"/>
                <div class="add-item-collapse-title">{{ itemCategory }}</div>
              </div>
            </div>
            <div class="container-element-item-by-category">

              <div class="container-element-item">
                <div
                  v-sortable="options"
                  class="element-card-row">
                  <div
                    v-for="(item) in elementsByCategory[itemCategory]"
                    :key="item.id"
                    :data-id="item.id"
                    :ref="item.id"
                    :class="getElementClasses(item)"
                    @click="handleItemClick(item)">
                    <div :class="getElementCardClasses(item)">
                      <div class="element-card-icon">
                        <i
                          :class="[item.icon,'colibri-icon-default']"
                          class="icon"/>
                      </div>
                      <div class="element-card-title">
                        {{ nameComponent(item.label) }}
                      </div>
                      <colibri-pro-badge v-if="proItemOnFree(item)" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </VuePerfectScrollbar>
      <div
        v-if="elementsListIsEmpty"
        class="add-elements-list-no-elements">
        No components found
      </div>
    </div>
  </div>
</template>

<script>
import { columnGroupOptions } from '@/common/sortable';
import Fuse from 'fuse.js';
import VuePerfectScrollbar from 'vue-perfect-scrollbar';
import _ from '@/common/utils/lodash';
import elementsSvgs from '@/assets/elements-svg';
import ProMixin from '@/common/mixins/pro-mixin';

import SvgStringIcon from '@/common/components/SvgIcon';
import ColibriProBadge from '@/components/controls/ColibriProBadge';
import inserterProFreeList from '@/components/sidebar/add-panel/inserter-pro-free-list.json';

const fuseOptions = {
  shouldSort: true,
  threshold: 0.3,
  location: 0,
  distance: 100,
  maxPatternLength: 32,
  minMatchCharLength: 1,
  keys: ['label'],
};
const sortableIgnoreClass = 'sortable-ignore';
let lastTo;
export default {
  name: 'ElementsList',
  components: {
    ColibriProBadge,
    VuePerfectScrollbar,
    SvgStringIcon,
  },
  mixins: [ProMixin],
  data() {
    return {
      elementsSvgs,
      activeCollapsible: ['Basic', 'Components'],
      refreshKey: 0,
      searchString: '',
      fuseOptions,
      isPostPage: false,
      options: columnGroupOptions({
        sort: false,
        forceFallback: false,
        filter: `.${sortableIgnoreClass}`,
        group: {
          pull: 'clone',
          put: false,
        },
        onMove: evt => {
          if (lastTo) {
            lastTo.classList.remove('h-chosen-parent');
          }
          lastTo = evt.to;
          lastTo.classList.add('h-chosen-parent');
        },
        onStart: evt => {
          this.$store.dispatch('ui/dragging', true);
          var cloneEl = evt.item;
          cloneEl.setAttribute('class', '');
          cloneEl.setAttribute('style', 'position:relative;z-index:9999999999');
          cloneEl.innerHTML = `<div style="width: 100%;position:absolute;z-index:9999999999;height:5px;background-color: #2fc3ff"></div>`;
        },
        onEnd: () => {
          this.$store.dispatch('ui/showAddPanel', false);
          if (lastTo) {
            lastTo.classList.remove('h-chosen-parent');
          }

          this.refreshKey++;

          this.$store.dispatch('ui/dragging', false);

          this.$forceUpdate();




        },
      }),
    };
  },

  computed: {
    defaultActiveCollapsible() {
      return this.categories;
    },
    categories() {
      return Object.keys(this.elementsByCategory);
    },
    useAdvancedUi() {
      return this.$store.getters['ui/useAdvancedUi'];
    },
    showInsertElements() {
      return this.$store.getters['ui/showAddPanel'];
    },
    elementsSearchResults() {
      if (this.searchString === '') {
        return this.elements;
      } else {
        return this.fuse.search(this.searchString);
      }
    },
    elementsByCategory() {
      if (this.searchString === '') {
        return this.elementsCategory;
      }
      return {
        'Components found': this.elementsSearchResults,
      };
    },
    elementsListIsEmpty() {
      let allCategoriesAreEmpty = true;
      _.each(this.elementsByCategory, (elements, categoryName) => {
        if (!allCategoriesAreEmpty) {
          return;
        }
        if (elements.length > 0) {
          allCategoriesAreEmpty = false;
        }
      });
      return !this.elementsByCategory || allCategoriesAreEmpty;
    },
    simpleComponents() {
      return this.$store.getters['ui/simpleComponents'];
    },
    excludedCategories() {
      return [
        'exported',
        'defaults',
        'advanced modules',
        'element sets',
        'ecommerce',
        'widgets',
        'hidden',
        'blog post',
      ];
    },
    filteredElements() {
      let els = this.$store.getters['content/elements'];
      els = _.sortBy(
        [].concat(
          els,
          inserterProFreeList.map(entry => _.extend({}, entry, { pro: true })),
        ),
        item => (item.indexGroup && item.index ? item.indexGroup * 100 + item.index : 1),
      );
      let filteredElements = els.filter(element => {
        let internal = _.get(element, 'internal', false);
        return (
          element.category &&
          !internal &&
          !this.excludedCategories.includes(element.category.toLowerCase()) &&
          this.elementPassesPageRestrictions(element)
        );
      });
      return filteredElements;
    },
    elements() {
      let els = this.filteredElements;
      if (this.useAdvancedUi) {
        return els;
      } else {
        return _.filter(els, item => {
          return this.simpleComponents.indexOf(item.id) != -1;
        });
      }
    },
    elementsCategory() {
      var elem = this.elementsSearchResults;
      var obj = {};
      let categories = [
        'Basic',
        'Components',
        'Site Data',
        'Blog Components',
      ];
      elem = _.sortBy(elem, item => {
        return categories.indexOf(item.category);
      });
      elem.forEach(function(item) {
        let path = `${item.category}`;
        let categoryArray = _.get(obj, path, []);
        categoryArray.push(item);
        _.set(obj, path, categoryArray);
      });

      return obj;
    },
    fuse() {
      return new Fuse(this.elements, this.fuseOptions);
    },
  },
  watch: {
    elementsByCategory(newValue) {
      let categories = Object.keys(newValue);
      if (categories.length) {
        if (this.searchString === '') {
          this.activeCollapsible = this.defaultActiveCollapsible;
        } else {
          this.activeCollapsible = ['Components found'];
        }
      }
    },
    showInsertElements(newValue) {
      if (newValue) {
        this.searchString = '';
        this.$refs.search.focus();
      }
    },
  },
  mounted() {
    this.isPostPage = this.$wp.isPost();
  },
  methods: {
    handleItemClick(item) {
      if (this.proItemOnFree(item)) {
        const node = _.get(this.$refs, `[${item.id}][0]`);
        this.proItemOpenPopup(node, true, {
          message: this.$t('pro.popup.component'),
          usource: `blocks/add/${item.id}`,
        });
      }
    },
    getElementCardClasses(item) {
      let classes = ['element-card', 'd-flex', 'align-items-center'];
      classes = classes.concat(this.proItemOnFreeClass(item));

      return classes;
    },
    getElementClasses(item) {
      let classes = ['element-item'];
      if (this.proItemOnFree(item)) {
        classes.push(sortableIgnoreClass);
      }
      return classes;
    },
    elementPassesPageRestrictions(element) {
      let passed = true;
      if (element.showOnlyOnPostPage && !this.isPostPage) {
        passed = false;
      }

      return passed;
    },
    nameComponent(name) {
      if (name === 'Row') {
        return 'Columns';
      }
      return name;
    },
  },
};
</script>
