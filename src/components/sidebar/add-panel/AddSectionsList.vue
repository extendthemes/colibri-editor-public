<template>
  <div
    class="sidebar-popover-container add-elements-base-panel-container add-sections-panel-container">
    <div class="add-elements-header">
      <div class="elements-list-search-container elements-container-horizontal-padding category-list-header">
        <div
          class="d-flex align-items-center">
          <el-input
            ref="search"
            v-model="categoriesSearchString"
            class="elements-list-search"
            placeholder="Search block..."/>
        </div>

        <div
          v-show="allCollections.length > 1"
          class="collection-tags d-flex flex-wrap">
          <el-tag
            v-for="item in allCollections"
            :key="item.value"
            :class="tagClasses(item)"
            disable-transitions
            @click.native="setActiveCollection(item)">{{ item.label }}</el-tag>
        </div>

      </div>
    </div>
    <div class="add-elements-content add-elements-base-panel-container">
      <VuePerfectScrollbar
        v-if="!sectionListIsEmpty"
        class="add-elements-list-scroll-area">
        <el-collapse
          v-if="!sectionListIsEmpty"
          v-model="activeCollapsible"
          class="add-elements-el-collapse">

          <el-collapse-item
            v-for="(category) in sectionSearchResultsByCategory"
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
                  v-for="section in category.sections"
                  :key="section.id"
                  :data-id="section.id"
                  :ref="section.id"
                  class="h-col-12 category-list-element align-items-stretch d-flex">
                  <div
                    :title="sectionTitle(section)"
                    :class="getItemClasses(section)"
                    @click="addSection(section)">
                    <colibri-pro-badge v-if="proItemOnFree(section)" />
                    <div class="category-item-overlay justify-content-center align-items-center">
                      <svgicon
                        width="20"
                        height="20"
                        name="font-awesome/plus-circle"/>
                    </div>
                    <template v-if="!isUserSection(section)">
                      <div>
                        <img
                          v-if="section.screenshot"
                          :src="section.screenshot"
                          style="max-width:100%;display:block">
                        <span v-else> No screenshot ({{ section.name }})</span>
                        <template v-if="section.category == 'current-template'">
                          <span>{{ sectionLabel(section) }}</span>
                        </template>
                      </div>
                    </template>
                    <template v-else>
                      <span>{{ section.name }}</span>
                    </template>
                  </div>
                  <close-button
                    v-if="isUserSection(section)"
                    type="danger"
                    class="category-list-element__user-section-delete"
                    @click="deleteUserSection(section)"/>
                </div>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </vueperfectscrollbar>
      <div
        v-if="sectionListIsEmpty"
        class="add-elements-list-no-elements">
        No blocks found
      </div>
    </div>
    <delete-custom-section-dialog
      ref="deleteCustomSectionDialog"
      :value="deleteDialogData"
      @deleted="afterCustomSectionDelete"/>
  </div>
</template>

<script>
import { nextPreviewId, prepareElements } from '@/store/utils';
import _ from '@/common/utils/lodash';

import CloseButton from '@/components/controls/CloseButton';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import InputWithDelay from '@/components/controls/InputWithDelay';
import Fuse from 'fuse.js';
import VuePerfectScrollbar from 'vue-perfect-scrollbar';

import ProMixin from '@/common/mixins/pro-mixin';
import ColibriProBadge from '@/components/controls/ColibriProBadge';
import { AddSectionsUtilsMixin } from '@/page-components/section/mixins/add-sections-utils';
import colibriConditionals from '@/common/utils/colibri-conditionals';
import { ManageSectionsMixin } from '@/components/sidebar/add-panel/manage-sections';
import DeleteCustomSectionDialog from '@/components/sidebar/add-panel/components/DeleteCustomSectionDialog';

const fuseOptions = {
  shouldSort: false,
  threshold: 0.1,
  location: 0,
  distance: 100,
  maxPatternLength: 32,
  minMatchCharLength: 1,
  keys: ['name', 'category'],
};

let renamedCategories = {
  overlappable: 'hero accent',
  cta: 'Call to action',
  'f.a.q': 'FAQ',
};

export default {
  name: 'AddSectionsList',
  components: {
    DeleteCustomSectionDialog,
    ColibriProBadge,
    CloseButton,
    SelectControlOld,
    SidebarLayoutControl,
    InputWithDelay,
    SidebarLayoutContainer,
    VuePerfectScrollbar,
  },
  mixins: [ProMixin, AddSectionsUtilsMixin, ManageSectionsMixin],
  props: {
    state: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      isDev: false,
      categoriesSearchString: '',
      activeCollapsible: [],
      categories: {
        activeCategory: 'all',
      },
      activeCollection: 'all',
      activeCollections: [],
      historyByType: {},
      deleteDialogData: {
        postId: null,
      },
    };
  },
  computed: {
    fuse() {
      return new Fuse(this.selectedCategoryInitialSections, fuseOptions);
    },
    initData() {
      return this.state;
    },
    usersCustomSections() {
      return this.$store.getters['content/userTemplates'];
    },
    initialSections() {
      let filter = this.initData.filter;
      let templates = this.$store.getters['content/templates'];
      templates = templates.concat(this.usersCustomSections);
      let allSections = [].concat(templates);
      allSections = allSections.filter(section => {
        return (
          section.category &&
          this.currentPanelCategoryOrder.includes(section.category)
        );
      });

      if (filter) {
        allSections = _.filter(allSections, filter);
      }

      _.each(allSections, section => {
        if (!section.collections) {
          section.collections = [];
        }
        section.collections = _.difference(section.collections, ['default']);
      });

      return allSections;
    },

    initialSectionsByCategory() {
      return {
        all: this.initialSections,
        ..._.groupBy(this.initialSections, 'category'),
      };
    },

    allCollections() {
      let collections = ['all'];
      let theme_collection = this.$wp.data('content.theme_collection');
      let theme_collections = [];
      let ColectionLabels = {};
      if (theme_collection) {
        theme_collections.push(theme_collection.name);
        ColectionLabels[theme_collection.name] = theme_collection.label;
      }
      _.each(this.initialSections, function(item) {
        collections = collections.concat(_.get(item, 'collections', []));
      });

      collections = _.difference(collections, ['default', '']);
      collections = _.uniq(collections);

      let themes = [];
      let order = ['all']
        .concat(theme_collections)
        .concat(['cards', 'flat', 'modern', 'lines']);

      _.each(collections, collection => {
        let index = order.indexOf(collection);
        if (index == -1) {
          index = 100;
        }
        themes.push({
          label: _.get(ColectionLabels, collection, collection),
          value: collection,
          index,
        });
      });

      themes = _.sortBy(themes, 'index');

      return themes;
    },

    selectedCategoryInitialSections() {
      let activeCategory = this.categories.activeCategory;
      return this.initialSectionsByCategory[activeCategory];
    },

    sectionSearchResultsByCategory() {
      let fromCurrentCollection = _.filter(
        this.categoriesSearchResults,
        item =>
          this.activeCollection == 'all' ||
          _.indexOf(item.collections, this.activeCollection) != -1,
      );
      let categories = _.groupBy(fromCurrentCollection, 'category');
      return this.sortCategories(categories);
    },

    devCategories() {
      if (!this.isDev) {
        return [];
      }
      return ['TEST Gabi', 'OLD'];
    },

    contentCategoryOrder() {
      let cats = [
        'Overlappable',
        'current-template',
        'Hero Accent',
        'About',
        'Features',
        'Content',
        'CTA',
        'Blog',
        'Counters',
        'Portfolio',
        'Photo Gallery',
        'Testimonials',
        'Clients',
        'Team',
        'Contact',
        'F.A.Q.',
        'Pricing',
        'blank',
        'Reusable Sections',
      ];

      return cats;
    },
    headerCategoryOrder() {
      return this.contentCategoryOrder.concat([
        'headers',
        'navigation',
        'hero',
      ]);
    },
    footerCategoryOrder() {
      return this.contentCategoryOrder.concat(['footers', 'Footers']);
    },
    sectionListIsEmpty() {
      return _.isEmpty(this.sectionSearchResultsByCategory);
    },
    currentPanelCategoryOrder() {
      let categories = [];
      let panelType = _.get(this.initData, 'type');
      switch (panelType) {
        case 'header':
          categories = this.headerCategoryOrder;
          break;
        case 'footer':
          categories = this.footerCategoryOrder;
          break;
        case 'content':
        case 'main':
          categories = this.contentCategoryOrder;
          break;
        default:
          categories = ['blank'];
          break;
      }
      categories = categories.concat(this.devCategories);
      return categories;
    },

    categoriesSearchResults() {
      return !this.categoriesSearchString || !this.fuse
        ? this.selectedCategoryInitialSections
        : this.fuse.search(this.categoriesSearchString);
    },
  },

  watch: {
    state(newState, oldState) {
      let props = {
        categoriesSearchString: '',
        activeCollection: 'all',
        activeCollapsible: [],
      };

      let contentType = _.get(newState, 'type');
      let oldContentType = _.get(oldState, 'type');

      if (oldContentType) {
        _.each(props, (defaultValue, key) => {
          this.rememberProperty(oldContentType, key);
        });
      }

      if (_.isEmpty(newState)) {
        return;
      }

      _.each(props, (defaultValue, key) => {
        this.restoreProperty(contentType, key, defaultValue);
      });
    },

    sectionSearchResultsByCategory(newValue, oldValue) {
      let stillValidCategories = _.intersection(
        this.activeCollapsible,
        _.map(newValue, 'name'),
      );
      if (stillValidCategories.length) {
        this.activeCollapsible = stillValidCategories;
        return;
      }
      if (!_.isEqual(newValue, oldValue)) {
        let openCollapsible = [];
        let numberOfOpenedSections = 2;

        _.each(newValue, item => {
          if (item.name) {
            let open = true;

            if (!numberOfOpenedSections) {
              return false;
            }

            if (this.initData.isCategoryOpened) {
              open = this.initData.isCategoryOpened(item);
            }

            if (open) {
              openCollapsible.push(item.name);
              numberOfOpenedSections--;
            }
          }
        });

        this.activeCollapsible = openCollapsible;
      }
    },
  },

  methods: {
    sectionLabel(section) {
      return _.upperFirst(section.name.replace(/-/gi, ' '));
    },
    afterCustomSectionDelete(postId) {
      this.$store.dispatch('content/DELETE_USER_TEMPLATE', postId);
    },
    deleteUserSection(section) {
      this.deleteDialogData.postId = section.id;
      this.$refs.deleteCustomSectionDialog.show();
    },
    isUserSection(section) {
      return section.category === 'Reusable Sections';
    },
    rememberProperty(contentType, propName) {
      _.set(this.historyByType, [contentType, propName], this[propName]);
    },
    restoreProperty(contentType, propName, defaultValue) {
      let prevValue = _.get(
        this.historyByType,
        [contentType, propName],
        defaultValue,
      );
      if (prevValue != this[propName]) {
        this[propName] = prevValue;
      }
    },
    tagClasses(item) {
      return {
        'collection-item-tag': true,
        'collection-item-tag__selected': this.activeCollection === item.value,
      };
    },
    setActiveCollection(item) {
      this.activeCollection = item.value;
    },
    sectionTitle(section) {
      let title = '';
      return title;
    },
    getItemClasses(section) {
      let classes = [
        'category-item',
        'align-items-center',
        'd-flex',
        'justify-content-center',
        'align-items-center',
      ];
      classes = classes.concat(this.proItemOnFreeClass(section));

      return classes;
    },
    sortCategories(value) {
      let newCategories = [];
      let added = {};

      this.currentPanelCategoryOrder.forEach(name => {
        if (value[name]) {
          newCategories.push({
            name,
            sections: _.orderBy(
              value[name],
              ['pro', 'collections[0]', 'index', 'page', 'name'],
              ['desc', 'asc', 'asc', 'asc', 'asc'],
            ),
          });
          added[name] = true;
        }
      });


      return _.filter(newCategories, o => {
        return o.name != 'old';
      });
    },

    categoryLabel(category) {
      if (category && category.match(/\./gi)) {
        return category;
      }
      category = _.get(
        renamedCategories,
        category.toLowerCase(),
        category.toLowerCase(),
      );
      return category != 'undefined'
        ? _.startCase(_.camelCase(category))
        : 'Uncategorized Sections';
    },

    previewNodes(section) {
      let node = JSON.parse(section.value);
      return prepareElements(node, undefined, nextPreviewId);
    },

    updateSelectedCategory(category) {
      this.categories.activeCategory = category;
      this.categoriesSearchString = '';
    },
  },
};
</script>
<style scoped="scoped" lang="scss">
.collection-tags {
  margin-bottom: 7px;
  margin-left: -7px;
}

.collection-item-tag {
  flex-grow: 1;
  padding: 0px;
  border: none;
  cursor: pointer;
  height: 20px;
  background-color: #dce3ee;
  line-height: 20px;
  color: #324b72;
  border-radius: 3px;
  text-align: center;
  margin-left: 7px;
  margin-top: 7px;
  font-family: $sidebar-font-family;
  font-weight: 500;
  &.collection-item-tag__selected {
    background-color: $theme-controls-primary-color;
    color: white;
  }
}
</style>
