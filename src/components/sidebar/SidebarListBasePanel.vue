<template>
  <div
    v-click-outside="hidePanel"
    class="sidebar-popover-container add-elements-base-panel-container add-elements-base-panel-position
    add-sections-panel-container">
    <div class="add-elements-header">
      <div class="add-elements-title-container">
        <div class="h-row no-gutters">
          <div class="h-col d-flex align-items-center">
            <div class="add-elements-title">
              {{ title }}
            </div>
          </div>
          <div class="h-col-auto d-flex align-items-center">
            <svgicon
              class="add-element-close-container"
              name="font-awesome/times-circle"
              width="16"
              height="16"
              @click="hidePanel"/>
          </div>
        </div>
      </div>
      <div class="elements-list-search-container elements-container-horizontal-padding category-list-header">
        <div
          class="d-flex align-items-center">
          <el-select
            v-if="allCollections.length"
            v-model="activeCollection"
            size="small"
            class="elements-list-search"
            filterable
            placeholder="Collection">
            <el-option
              v-for="item in allCollections"
              :key="item.value"
              :label="item.label"
              :value="item.value"/>
          </el-select>

          <el-input
            ref="search"
            v-model="categoriesSearchString"
            :placeholder="searchPlaceholder"
            class="elements-list-search"/>
        </div>
      </div>
    </div>
    <div class="add-elements-content">
      <VuePerfectScrollbar
        v-if="!noItems"
        class="add-elements-list-scroll-area">
        <el-collapse
          v-if="!noItems"
          v-model="activeCollapsible"
          class="add-elements-el-collapse">

          <el-collapse-item
            v-for="(category) in itemsByCategory"
            :key="category.name"
            :title="categoryLabel(category.name)"
            :name="category.name">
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
                <div class="add-item-collapse-title">{{ categoryLabel(category.name) }}</div>
              </div>
            </div>
            <div class="category-list-container">
              <div class="h-row no-gutters category-list-element-row">
                <div
                  v-for="item in category.items"
                  :key="item.id"
                  :data-id="item.id"
                  :ref="item.id"
                  class="h-col-12 category-list-element align-items-stretch d-flex">
                  <div
                    :title="item.name"
                    :class="getItemClasses(item)"
                    @click="onItemClick(item)">
                    <colibri-pro-badge v-if="proItemOnFree(item)" />
                    <div class="category-item-overlay justify-content-center align-items-center">
                      <svgicon
                        width="20"
                        height="20"
                        name="font-awesome/plus-circle"/>
                    </div>
                    <img
                      v-if="item.screenshot"
                      :src="item.screenshot"
                      style="max-width:100%">
                    <span v-else> No screenshot</span>
                  </div>
                </div>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </vueperfectscrollbar>
      <div
        v-if="noItems"
        class="add-elements-list-no-elements">
        {{ notItemsTitle }}
      </div>
    </div>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import ClickOutside from 'vue-click-outside';
import CloseButton from '@/components/controls/CloseButton';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import InputWithDelay from '@/components/controls/InputWithDelay';
import Fuse from 'fuse.js';
import VuePerfectScrollbar from 'vue-perfect-scrollbar';
import ProMixin from '@/common/mixins/pro-mixin';
import ColibriProBadge from '@/components/controls/ColibriProBadge';

const fuseOptions = {
  shouldSort: false,
  threshold: 0.1,
  location: 0,
  distance: 100,
  maxPatternLength: 32,
  minMatchCharLength: 1,
  keys: ['name', 'category'],
};

export default {
  name: 'SidebarListBasePanel',
  directives: {
    ClickOutside,
  },
  components: {
    ColibriProBadge,
    CloseButton,
    SelectControlOld,
    SidebarLayoutControl,
    InputWithDelay,
    SidebarLayoutContainer,
    VuePerfectScrollbar,
  },
  mixins: [ProMixin],
  data() {
    return {
      isDev: false,
      categoriesSearchString: '',
      fuse: null,
      activeCollapsible: [],
      categories: {
        activeCategory: 'all',
        categoriesSearchResults: [],
      },
      activeCollections: [],
    };
  },
  computed: {
    activeCollection() {
      return null;
    },
    storeKey() {
      return '';
    },

    initData() {
      return this.storeKey ? this.$store.getters[this.storeKey] : false;
    },

    title() {
      return 'Items';
    },

    notItemsTitle() {
      return 'No blocks found';
    },

    itemType() {
      return 'item';
    },

    items() {
      return [];
    },

    searchPlaceholder() {
      return `Search ${this.itemType}...`;
    },

    initialItems() {
      let filter = _.get(this, 'initData.filter', false);
      let allItems = [].concat(this.items);

      allItems = this.filterItems(allItems);

      if (filter) {
        allItems = _.filter(allItems, filter);
      }

      _.each(allItems, item => {
        this.parseItem(item);
      });

      return allItems;
    },

    initialItemsByCategory() {
      return {
        all: this.initialItems,
        ..._.groupBy(this.initialItems, 'category'),
      };
    },

    allCollections() {
      let collections = [];
      _.each(this.initialItems, function(item) {
        collections = collections.concat(_.get(item, 'collections', []));
      });

      collections = _.uniq(collections);

      let themes = [];
      _.each(collections, theme => {
        themes.push({
          label: theme,
          value: theme,
        });
      });
      return themes;
    },

    selectedCategoryInitialItems() {
      let activeCategory = this.categories.activeCategory;
      return this.initialItemsByCategory[activeCategory];
    },

    itemsByCategory() {
      let fromCurrentCollection = _.filter(
        this.categories.categoriesSearchResults,
        item =>
          !this.activeCollection ||
          _.indexOf(item.collections, this.activeCollection) != -1,
      );
      let categories = _.groupBy(fromCurrentCollection, 'category');
      return this.sortCategories(categories);
    },

    noItems() {
      return _.isEmpty(this.itemsByCategory);
    },

    categoryOrder() {
      let categories = [];
      return categories;
    },
  },

  watch: {
    categoriesSearchString(categoriesSearchString) {
      this.updateSearchResults(categoriesSearchString);
    },

    initData() {
      this.fuse = new Fuse(this.selectedCategoryInitialItems, fuseOptions);
      this.updateSearchResults(this.categoriesSearchString);
    },

    itemsByCategory(newValue, oldValue) {
      if (!_.isEqual(newValue, oldValue)) {
        let openCollapsible = [];
        let maxNumberOfOpenCollapsible = 2;
        for (
          let i = 0;
          i < newValue.length && i < maxNumberOfOpenCollapsible;
          i++
        ) {
          let name = _.get(newValue[i], 'name');
          if (name) {
            openCollapsible.push(name);
          }
        }
        this.activeCollapsible = openCollapsible;
      }
    },
  },
  mounted() {
    this.fuse = new Fuse(this.selectedCategoryInitialItems, fuseOptions);
    this.updateSearchResults(this.categoriesSearchString);
    document.querySelector('.wp-full-overlay-sidebar').appendChild(this.$el);
  },
  methods: {
    onItemClick(item) {
    },
    parseItem(item) {
      return item;
    },
    filterItems(items) {
      return items;
    },
    getItemClasses(item) {
      let classes = [
        'category-item',
        'align-items-center',
        'd-flex',
        'justify-content-center',
        'align-items-center',
      ];
      classes = classes.concat(this.proItemOnFreeClass(item));
      return classes;
    },

    sortCategories(value) {
      let newCategories = [];
      let added = {};
      let sortedCategories = _.union(this.categoryOrder, _.keys(value));
      sortedCategories.forEach(name => {
        if (value[name]) {
          newCategories.push({
            name,
            items: _.sortBy(value[name], 'name'),
          });
          added[name] = true;
        }
      });
      return _.filter(newCategories, o => {
        return o.name != 'old';
      });
    },

    categoryLabel(category) {
      return category != 'undefined'
        ? _.startCase(_.camelCase(category))
        : 'Uncategorized';
    },

    hidePanel() {
      if (this.storeKey) {
        this.$store.dispatch(this.storeKey, false);
      }
    },

    updateSelectedCategory(category) {
      this.categories.activeCategory = category;
      this.categoriesSearchString = '';
      this.updateSearchResults('');
    },

    updateSearchResults(categoriesSearchString) {
      switch (categoriesSearchString) {
        case '':
          this.categories.categoriesSearchResults = this.selectedCategoryInitialItems;
          break;
        default:
          this.categories.categoriesSearchResults = this.fuse.search(
            categoriesSearchString,
          );
          break;
      }
    },
  },
};
</script>
