<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="List Layout"
        name="listLayout">

        <sidebar-layout-control
          v-if="getProp('layout.equalWidth')">
          <label slot="label">Posts per row</label>
          <select-control
            slot="control"
            :value="getPropInMedia('layout.itemsPerRow')"
            :items="Row.Ui.itemsPerRow"
            @change="setPropInMedia('layout.itemsPerRow', $event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control
          v-if="showNumberPosts"
          label-spacing="large">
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

        <sidebar-layout-control control-spacing="none">
          <label slot="label">No posts found text</label>
          <el-input
            slot="control"
            :value="getLocalProp('noPostsFoundText')"
            type="textarea"
            @input="setLocalProp('noPostsFoundText',$event)"/>
        </sidebar-layout-control>
      </el-collapse-item>

      <el-collapse-item
        title="Spacing and alignment"
        name="spacing">
        <column-spacing
          :value="columnSpacingData"
          @change="onColumnSpacingChange"/>
        <vertical-align
          v-if="!getPropInMedia('layout.equalHeight')"
          :value="getPropInMedia('layout.verticalAlign')"
          label="Columns vertical position"
          @change="setPropInMedia('layout.verticalAlign', $event)"/>
        <horizontal-align
          :value="getPropInMedia('layout.horizontalAlign')"
          :layout-config="{last: {controlSpacing: 'none'}}"
          label="Columns horizontal position"
          @change="setPropInMedia('layout.horizontalAlign', $event)"/>
      </el-collapse-item>

      <el-collapse-item
        v-if="showQuery"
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
import blogPostConfig from '@/page-components/blog/blog-posts/config';
import HColorPicker from '@/components/controls/ColorPicker';
import { Row } from '@/page-components/row/index';
import ColumnSpacing from '@/page-components/row/components/ColumnSpacing';
import _ from '@/common/utils/lodash';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import { QueryMixin } from '@/page-components/blog/blog-posts/ui/mixins/query';
import { ColumnSpacingForRowMixin } from '@/page-components/row/ui/mixins/column-spacing';

export default {
  name: 'BlogLoopUi',
  components: {
    HorizontalAlign,
    VerticalAlign,
    ColumnSpacing,
    SliderWithUnit,
    SidebarLayoutControl,
    HColorPicker,
  },
  extends: ContentBasePanel,
  mixins: [ColumnSpacingForRowMixin, QueryMixin],
  data() {
    return {
      blogPostConfig,
      activeName_: 'listLayout',
      loading: false,
    };
  },
  computed: {
    columns() {
      return _.get(this.model, 'slots.item', []);
    },
    showNumberPosts() {
      return false;
    },
  },
  created() {
    this.Row = Row;
  },
};
</script>
