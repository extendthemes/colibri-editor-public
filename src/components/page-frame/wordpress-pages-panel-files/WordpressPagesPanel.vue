<template>
  <div>
    <div
      ref="popper"
      class="wordpress-panel-popper-container">
      <div
        v-click-outside="hidePanel"
        v-if="showPopper"
        class="sidebar-popover-container select-page-panel add-elements-base-panel-container">
        <div class="add-elements-header">
          <div class="add-elements-title-container">
            <div class="h-row no-gutters">
              <div class="h-col d-flex align-items-center">
                <div class="add-elements-title">
                  Select page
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
            <el-input
              ref="search"
              v-model="searchString"
              class="elements-list-search"
              placeholder="Search page..."/>
          </div>
        </div>
        <div
          class="add-elements-content">
          <VuePerfectScrollbar
            v-if="!listIsEmpty"
            class="add-elements-list-scroll-area">
            <el-collapse
              :accordion="true"
              v-model="activeItem"
              class="add-elements-el-collapse">

              <el-collapse-item
                v-for="(category, index) in searchResultsByCategory"
                :title="category.label"
                :key="category.id"
                :name="category.id">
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
                    <div class="add-item-collapse-title">{{ category.label }}</div>
                  </div>
                </div>
                <div class="element-list-container">
                  <div
                    v-loading="isDuplicateLoading(page)"
                    v-for="(page, index) in category.items"
                    element-loading-spinner="el-icon-loading"
                    class="pages-panel-link__container">
                    <a
                      :key="index"
                      :href="page.url"
                      :class="getPageLinkClasses(page)"
                      @click="handleClickPage(page,$event)">
                      <span class="pages-panel-link__text">{{ page.label }}</span>
                    </a>
                    <svgicon
                      v-if="showDuplicateButton(page)"
                      name="font-awesome/clone"
                      width="14"
                      height="14"
                      class="pages-panel-link__icon"
                      @click="handleDuplicatePage(page, index)"/>
                  </div>
                </div>
              </el-collapse-item>
            </el-collapse>
          </vueperfectscrollbar>
          <div
            v-if="listIsEmpty"
            class=" add-elements-list-no-elements">
            No pages found
          </div>
        </div>
        <div class="add-elements-footer">
          <add-page @edit="handleClickPage($event)"/>
        </div>
      </div>
    </div>
    <duplicate-page-dialog
      ref="duplicatePageDialog"
      @saved="handleAfterDuplicate"/>
    <pages-dialog
      :show-dialog="redirectDialog.visible"
      :value="redirectDialog.data"/>
  </div>
</template>

<script>
import CloseButton from '@/components/controls/CloseButton';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import InputWithDelay from '@/components/controls/InputWithDelay';
import VuePerfectScrollbar from 'vue-perfect-scrollbar';
import _ from '@/common/utils/lodash';
import Fuse from 'fuse.js';
import PagesFilterMixin from './mixins/pages-filter';
import Popper from 'popper.js';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import ClickOutside from 'vue-click-outside';
import AddPage from '@/components/page-frame/wordpress-pages-panel-files/wordpress-pages-panel/AddPage';
import LinkButton from '@/components/controls/LinkButton';
import SidebarButton from '@/components/controls/SidebarButton';
import PagesDialog from '@/components/page-frame/wordpress-pages-panel-files/wordpress-pages-panel/PagesDialog';
import DuplicatePageDialog from '@/components/page-frame/wordpress-pages-panel-files/wordpress-pages-panel/DuplicatePageDialog';

const fuseOptions = {
  shouldSort: false,
  threshold: 0.1,
  location: 0,
  distance: 100,
  maxPatternLength: 32,
  minMatchCharLength: 1,
  keys: ['label'],
};

const dialogDefaults = {
  data: {
    page: {
      url: '',
      label: '',
    },
  },
  visible: false,
};

export default {
  name: 'WordpressPagesPanel',
  components: {
    DuplicatePageDialog,
    PagesDialog,
    SidebarButton,
    LinkButton,
    AddPage,
    SidebarAddButton,
    CloseButton,
    SelectControlOld,
    SidebarLayoutControl,
    InputWithDelay,
    SidebarLayoutContainer,
    VuePerfectScrollbar,
  },
  directives: {
    ClickOutside,
  },
  mixins: [PagesFilterMixin],
  data() {
    return {
      activeItem: 'pages',
      searchString: '',
      searchResults: [],
      allPages: [],
      shouldRender: true,
      popper: null,
      redirectDialog: _.cloneDeep(dialogDefaults),
      duplicateDialog: _.cloneDeep(dialogDefaults),
      duplicateRequestLoading: false,
      duplicatingPostId: null,
    };
  },
  computed: {
    showPopper() {
      return this.$store.getters['ui/showWordpressPagesPanel'];
    },
    listIsEmpty() {
      return _.isEmpty(this.searchResultsByCategory);
    },
    searchResultsByCategory() {
      let pagesByCategory = _.groupBy(this.searchResults, 'category.id');
      let categoriesWithItems = [];
      _.each(pagesByCategory, (pages, categoryId) => {
        let category = _.cloneDeep(_.get(pages, '[0].category', {}));
        _.set(category, 'items', pages);
        categoriesWithItems.push(category);
      });
      return categoriesWithItems;
    },
  },
  watch: {
    showPopper(newValue) {
      if (newValue) {
        this.resetData();
      }
    },
    searchString(searchString) {
      this.updateSearchResults(searchString);
    },
    searchResultsByCategory(newValue) {
      this.activeItem = _.get(newValue, '[0].id');
    },
  },
  beforeDestroy() {
    try {
      this.popper.destroy();
    } catch (e) {}
    const popperDom = this.$refs.popper;
    popperDom.parentNode.removeChild(popperDom);
  },
  mounted() {
    this.moveElementInDom();
    this.loadPages();
    this.initiateFuse();
    this.initPopper();
  },
  methods: {
    handleAfterDuplicate({ newPage, oldPage }) {
      this.updatePageListAfterDuplicate(newPage, oldPage);
    },
    isDuplicateLoading(page) {
      return this.duplicateRequestLoading && this.duplicatingPageId === page.id;
    },
    showDuplicateButton(page) {
      return (
        page.category.id === 'sitePages' &&
        !page.is_blog_page &&
        !page.is_woo_page
      );
    },
    getPageLinkClasses(page) {
      let classes = ['pages-panel-link'];
      if (this.urlIsForCurrentPage(_.get(page, 'url'))) {
        classes.push('pages-panel-link--current_page');
      }
      return classes;
    },
    resetData() {
      this.redirectDialog = _.cloneDeep(dialogDefaults);
    },
    initPopper() {
      const reference = document.querySelector(
        '.sidebar-wordpress-header-button',
      );
      this.popper = new Popper(reference, this.$refs.popper, {
        placement: 'bottom',
      });
    },
    moveElementInDom() {
      document
        .querySelector('.wp-full-overlay-sidebar')
        .appendChild(this.$refs.popper);
    },

    loadPages() {
      let pageList = this.$wp.data('page_list');
      pageList = pageList ? pageList : [];

      let orderedPageList = this.getOrderedPages(pageList);
      this.allPages = orderedPageList;
    },
    getOrderedPages(pageList) {
      let currentPageIndex = _.findIndex(pageList, page => {
        return this.urlIsForCurrentPage(page.url);
      });
      if (currentPageIndex === -1) {
        return pageList;
      }
      this.switchElementsInArray(pageList, 0, currentPageIndex);
      return pageList;
    },
    switchElementsInArray(array, index1, index2) {
      let temp = array[index1];
      array[index1] = array[index2];
      array[index2] = temp;
    },
    redirectToUrl(url) {
      if (url) {
        window.location.href = url;
      }
    },
    handleClickPage(page, $event) {
      if (!this.customizerHasChanges()) {
        this.redirectToUrl(page.url);
        return;
      }
      if (this.$wp.isDraft()) {
        this.$wp.setStatusDraftPublished();
        this.redirectToUrl(page.url);
        return;
      }

      if ($event) {
        $event.preventDefault();
      }

      this.hidePanel();
      this.redirectDialog = {
        visible: true,
        data: {
          page: {
            url: page.url,
            label: page.label,
          },
        },
      };
    },
    updatePageListAfterDuplicate(newPage, oldPage) {
      newPage.category = oldPage.category;
      let oldPageIndex = _.findIndex(
        this.allPages,
        item => item.id === oldPage.id,
      );
      let newPageIndex = oldPageIndex + 1;
      this.allPages.splice(newPageIndex, 0, newPage);
      this.initiateFuse();
    },
    handleDuplicatePage(page) {
      this.$refs.duplicatePageDialog.duplicatePage(page);
    },
    customizerHasChanges() {
      const api = window.wp.customize;
      return !_.isEmpty(api.dirtyValues());
    },
    hidePanel() {
      this.$store.dispatch('ui/showWordpressPagesPanel', false);
    },
    initiateFuse() {
      this.fuse = new Fuse(this.allPages, fuseOptions);
      this.updateSearchResults(this.searchString);
    },
    updateSearchResults(searchString) {
      switch (searchString) {
        case '':
          this.searchResults = this.allPages;
          break;
        default:
          this.searchResults = this.fuse.search(searchString);
          break;
      }
    },
  },
};
</script>
<style lang="scss">
.wordpress-panel-popper-container {
  z-index: 999998;
}
</style>
