<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="List Layout"
        name="listLayout">

        <sidebar-layout-control v-if="selectedMedia==='desktop'">
          <label slot="label">Posts per row</label>
          <select-control
            slot="control"
            :value="getProp('postsPerRowDesktop')"
            :items="blogPostConfig.postsPerRow"
            @change="setProp('postsPerRowDesktop', $event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control v-if="selectedMedia==='tablet'">
          <label slot="label">Posts per row</label>
          <select-control
            slot="control"
            :value="getProp('postsPerRowTablet')"
            :items="blogPostConfig.postsPerRowTablet"
            @change="setProp('postsPerRowTablet', $event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control label-spacing="large">
          <label slot="label">Number of posts</label>
          <el-input
            slot="labelRight"
            :value="getLocalProp('numberPosts')"
            type="input"
            @input="setLocalProp('numberPosts',$event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control label-spacing="large">
          <label slot="label">Use masonry layout</label>
          <el-switch
            slot="labelRight0"
            :value="getProp('showMasonry')"
            @change="setProp('showMasonry', $event)"/>
        </sidebar-layout-control>


        <column-spacing
          :layout-config="{last: {controlSpacing: 'none'}}"
          :hide-inner="true"
          :value="columnSpacingData"
          @change="onColumnSpacingChange"/>


      </el-collapse-item>
      <el-collapse-item
        title="Post Contents"
        name="postContents">

        <sidebar-layout-control>
          <label slot="label">Content Align</label>
          <select-control
            slot="control"
            :value="getProp('horizontalContentAlign')"
            :items="blogPostConfig.horizontalAlignOptions"
            options-type="svg"
            @change="setProp('horizontalContentAlign',$event)"/>
        </sidebar-layout-control>

        <el-collapse
          v-sortable="sortableOptions"
          v-model="activeNamePostOrder"
          :accordion="true"
          class="contaniner-collapse">
          <el-collapse-item
            v-for="(item) in postOrderArray"
            :key="item.id"
            :name="item.name"
            :class="classCollapseItem(item.name)">
            <div
              slot="title"
              class="container-slot d-flex ">
              <div class="d-inline-flex align-items-center container-drag">
                <svgicon
                  name="font-awesome/grip-vertical"
                  width="14"
                  height="14"
                  class="icon-drag d-inline-block"/>
              </div>
              <span class="blog-post-title">{{ item.value }}</span>
              <el-switch
                :value="getCheckBoxList(item.name)"
                class="container-icons"
                @change="setCheckBoxList(item.name,$event)"/>
            </div>
            <div v-if="item.name==='image'">
              <sidebar-layout-control
                v-if="getProp('showImage')"
                label-spacing="large">
                <label slot="label">Show placeholder</label>
                <el-switch
                  slot="labelRight"
                  :value="getProp('showPlaceholder')"
                  @change="setProp('showPlaceholder', $event)"/>
              </sidebar-layout-control>
              <h-color-picker
                v-if="getProp('showImage') && getProp('showPlaceholder')"
                :value="getProp('placeholderColor')"
                :layout-config="{last:{labelSpacing:'none'}}"
                label="Placeholder color"
                @change="setPropFromChild('placeholderColor', $event)"/>
            </div>
            <div v-if="item.name==='category'">
            </div>
            <div v-if="item.name==='title'">
              <sidebar-layout-control
                v-if="getProp('showTitle')"
                control-spacing="none">
                <label slot="label">Title HTML tag</label>
                <select-control
                  slot="control"
                  :value="getProp('titleType','')"
                  :items="blogPostConfig.headingOptions"
                  @change="setProp('titleType', $event)"/>
              </sidebar-layout-control>
            </div>
            <div v-if="item.name==='excerpt'">
              <sidebar-layout-control
                v-if="getProp('showExcerpt')"
                label-spacing="none">
                <label slot="label">Excerpt length</label>
                <el-input
                  slot="labelRight"
                  :value="getProp('excerptLength')"
                  type="input"
                  @input="setProp('excerptLength',$event)"/>
              </sidebar-layout-control>
            </div>
            <div v-if="item.name==='metaData'">
              <list
                v-if="getProp('showMetadata')"
                :value="getProp('metaDataOrder')"
                @change="setProp('metaDataOrder',$event, {mergeData: false})"/>
              <sidebar-layout-control
                v-if="showReadMoreButtonMetadata"
                label-spacing="large">
                <label slot="label">Button text</label>
                <el-input
                  slot="labelRight"
                  :value="getProp('buttonText')"
                  type="input"
                  @input="setProp('buttonText',$event)"/>
              </sidebar-layout-control>
              <sidebar-layout-control
                v-if="getProp('showMetadata')"
                label-spacing="none">
                <label slot="label">Metadata separator</label>
                <el-input
                  slot="labelRight"
                  :value="getProp('metaDataSeparator')"
                  type="input"
                  @input="setProp('metaDataSeparator',$event)"/>
              </sidebar-layout-control>
            </div>
            <div v-if="item.name==='readButton'">
              <sidebar-layout-control
                label-spacing="none">
                <label slot="label">Button text</label>
                <el-input
                  slot="labelRight"
                  :value="getProp('buttonText')"
                  type="input"
                  @input="setProp('buttonText',$event)"/>
              </sidebar-layout-control>
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-collapse-item>
      <el-collapse-item
        title="Post filtering"
        name="postFiltering">
        <sidebar-layout-control>
          <label slot="label">Order By</label>
          <select-control
            slot="control"
            :value="getLocalProp('orderBy')"
            :items="blogPostConfig.orderByOptions"
            @change="setLocalProp('orderBy',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control :use-separator="true">
          <label slot="label">Order</label>
          <select-control
            slot="control"
            :value="getLocalProp('orderType')"
            :items="blogPostConfig.orderTypeOptions"
            @change="setLocalProp('orderType',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control control-spacing="large">
          <el-select
            slot="control"
            :value="getLocalProp('filter.categories',[])"
            :loading="loading"
            multiple
            filterable
            remote
            reserve-keyword
            placeholder="Choose category"
            @change="setLocalProp('filter.categories',$event, {mergeData : false})">
            <el-option
              v-for="(item) in dataCategory"
              :key="item.id"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </sidebar-layout-control>
        <sidebar-layout-control control-spacing="large">
          <el-select
            slot="control"
            :value="getLocalProp('filter.tags',[])"
            :loading="loading"
            multiple
            filterable
            remote
            reserve-keyword
            placeholder="Choose tags"
            @change="setLocalProp('filter.tags',$event, {mergeData : false})">
            <el-option
              v-for="(item) in dataTags"
              :key="item.value"
              :label="item.name"
              :value="item.name"/>
          </el-select>
        </sidebar-layout-control>
        <sidebar-layout-control control-spacing="none">
          <el-select
            slot="control"
            :value="getLocalProp('filter.authors',[])"
            :loading="loading"
            multiple
            filterable
            remote
            reserve-keyword
            placeholder="Choose authors"
            @change="setLocalProp('filter.authors',$event, {mergeData : false});">
            <el-option
              v-for="(item) in dataAuthors"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </sidebar-layout-control>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import blogPostConfig from '@/page-components/blog-posts/index';
import HColorPicker from '@/components/controls/ColorPicker';
import List from '../control/List';
import { Row } from '@/page-components/row';
import ColumnSpacing from '@/page-components/row/components/ColumnSpacing';
import { GapCustomStyleHelper } from '@/page-components/row/components/column-spacing/index';
import _ from '@/common/utils/lodash';

export default {
  name: 'BlogPostsUi',
  components: {
    ColumnSpacing,
    SliderWithUnit,
    SidebarLayoutControl,
    HColorPicker,
    List,
  },
  extends: ContentBasePanel,
  data() {
    return {
      blogPostConfig,
      activeName_: 'listLayout',
      categories: [],
      tags: [],
      authors: [],
      activeNamePostOrder: '',
      sortableOptions: {
        onUpdate: this.onUpdate,
        ghostClass: 'collapse-item-sortable-ghost',
        handle: '.container-drag',
      },
      loading: false,
    };
  },
  computed: {
    columnSpacingPropData() {
      return this.getPropInMedia('layout', {});
    },
    gapStoreHelperOptions() {
      let outerStyledComponent = 'blogColumn';
      let innerStyledComponent = null;
      return {
        columnsIds: [this.model.id],
        outerStyledComponent,
        innerStyledComponent,
      };
    },
    columnSpacingData() {
      let normalData = this.columnSpacingPropData;
      let storeHelper = new GapCustomStyleHelper(
        this.gapStoreHelperOptions,
        this,
      );
      let data = storeHelper.getControlData(normalData);

      return data;
    },
    showReadMoreButtonMetadata() {
      let bool = false;
      this.getProp('metaDataOrder').forEach(function(element) {
        if (element.name === 'readButton' && element.check) {
          bool = true;
        }
      });
      return bool;
    },
    postOrderArray() {
      return this.getProp('postOrder');
    },
    dataCategory() {
      let array = [];
      this.categories.forEach(function(element) {
        array.push({ name: element.name, value: element.slug, id: element.id });
      });
      return array;
    },
    dataTags() {
      let array = [];
      this.tags.forEach(function(element) {
        array.push({ name: element.name, value: element.id });
      });
      return array;
    },
    dataAuthors() {
      let array = [];
      this.authors.forEach(function(element) {
        array.push({ name: element.name, value: element.id });
      });
      return array;
    },
  },
  created() {
    this.Row = Row;
  },
  mounted() {
    this.getDataTags();
    this.getDataCategories();
    this.getDataAuthors();
  },
  methods: {
    checkNumberOfItemsShow(name) {
      let count = 0;
      if (this.getProp('showImage')) {
        count++;
      }
      if (this.getProp('showCategory')) {
        count++;
      }
      if (this.getProp('showTitle')) {
        count++;
      }
      if (this.getProp('showExcerpt')) {
        count++;
      }
      if (this.getProp('showMetadata')) {
        count++;
      }
      if (this.getProp('showReadMoreButton')) {
        count++;
      }
      if (this.getCheckBoxList(name)) {
        count--;
      }
      return count;
    },
    classCollapseItem(value) {
      let classes = ['container-collapse-item'];
      if (!this.getCheckBoxList(value)) {
        classes.push('event-block');
      }
      if (value === 'category') {
        classes.push('container-collapse-empty');
      }
      return classes;
    },
    getDataCategories() {
      let self = this;
      this.$service.rest.get(`/wp/v2/categories?per_page=100`).done(data => {
        self.categories = data;
      });
    },
    getDataTags() {
      let self = this;
      this.$service.rest.get(`/wp/v2/tags?per_page=100`).done(data => {
        self.tags = data;
      });
    },
    getDataAuthors() {
      let self = this;
      this.$service.rest.get(`/wp/v2/users?per_page=100`).done(data => {
        self.authors = data;
      });
    },
    getCheckBoxList(name) {
      switch (name) {
        case 'image':
          return this.getProp('showImage');
        case 'category':
          return this.getProp('showCategory');
        case 'title':
          return this.getProp('showTitle');
        case 'excerpt':
          return this.getProp('showExcerpt');
        case 'metaData':
          return this.getProp('showMetadata');
        case 'readButton':
          return this.getProp('showReadMoreButton');
      }
    },
    setCheckBoxList(name, value) {
      event.preventDefault();
      event.stopPropagation();
      if (this.checkNumberOfItemsShow(name) >= 1) {
        switch (name) {
          case 'image':
            this.setProp('showImage', value);
            break;
          case 'category':
            this.setProp('showCategory', value);
            break;
          case 'title':
            this.setProp('showTitle', value);
            break;
          case 'excerpt':
            this.setProp('showExcerpt', value);
            break;
          case 'metaData':
            this.setProp('showMetadata', value);
            break;
          case 'readButton':
            this.setProp('showReadMoreButton', value);
            break;
        }
      }
    },
    onUpdate(event) {
      let array = this.getProp('postOrder');
      array.splice(event.newIndex, 0, array.splice(event.oldIndex, 1)[0]);
      this.setProp('postOrder', array, true);
    },
    onColumnSpacingChange($event) {
      let storeHelper = new GapCustomStyleHelper(
        this.gapStoreHelperOptions,
        this,
      );
      storeHelper.updateStyleDataInStore($event);

      let propValues = storeHelper.getNormalValue();

      if (propValues) {
        this.setPropInMedia('layout', propValues);
      }
    },
  },
};
</script>
<style scoped>
.container-collapse-item.container-collapse-empty >>> div[role='tabpanel'] {
  display: none !important;
}

.container-collapse-item.event-block >>> div[role='tabpanel'] {
  display: none;
}

.contaniner-collapse {
  background: white;
  margin: 0;
}

.container-collapse-item {
  border: solid 1px #dcdfe6;
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 10px;
}

.container-collapse-item >>> div[role='tab'] {
  margin-bottom: 0px !important;
}

.container-collapse-item >>> div[role='button'] {
  padding-right: 10px !important;
}

.container-collapse-item >>> div[role='tab'][aria-expanded='true'] {
  overflow: hidden;
}

.container-collapse-item >>> div[role='tabpanel'] {
  margin-bottom: 0px;
}

.container-collapse-item >>> .el-collapse-item__header.is-active {
  background-color: #e6f1fc;
}

.container-collapse-item >>> .el-icon-arrow-right {
  display: none;
}

.container-collapse-item >>> .el-collapse-item__header {
  padding-left: 0;
  padding-right: 20px;
  border-left: 0px;
}

.container-drag {
  width: 20px;
  background-color: rgb(244, 245, 247);
  display: flex;
  justify-content: center;
  cursor: move;
}

.container-collapse-item >>> .is-active .container-drag {
  background-color: #1989fa;
}

.blog-post-title {
  margin-left: 10px;
}

.container-icons {
  display: flex;
  margin: auto;
  margin-right: 10px;
}
</style>
