<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Post Container"
        name="postContainer">
        <background-control
          :types="getSetting('background.types')"
          :value="getStyle('background', {},{styledComponent: 'postContainer'})"
          label-color="Background color"
          @change="setStyleFromChild('background', $event,{styledComponent: 'postContainer'})"/>
        <sidebar-layout-control :use-separator="true">
          <border
            slot="control"
            :value="getStyle('border', {},{styledComponent: 'postContainer'})"
            @change="setStyleFromChild('border', $event,{styledComponent: 'postContainer'})"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          :use-separator="true">
          <padding
            slot="control"
            :value="getStyle('padding', {},{styledComponent: 'postContainer'})"
            @change="setStyleFromChild('padding', $event,{styledComponent: 'postContainer'})"/>
        </sidebar-layout-control>
        <box-shadow
          :value="getStyle('boxShadow', {},{styledComponent: 'postContainer'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('boxShadow', $event,{styledComponent: 'postContainer'})"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('showImage')"
        title="Featured Image"
        name="featuredImage">
        <sidebar-layout-control :use-separator="true">
          <border
            slot="control"
            :value="getStyle('border', {},{styledComponent: 'postImage'})"
            @change="setStyleFromChild('border', $event,{styledComponent: 'postImage'})"/>
        </sidebar-layout-control>
        <box-shadow
          :value="getStyle('boxShadow', {},{styledComponent: 'postImage'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          :show-position="false"
          @change="setStyleFromChild('boxShadow', $event,{styledComponent: 'postImage'})"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('showTitle')"
        title="Post Title"
        name="postTitle">
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'postTitle'})"
          label="Title color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'postTitle'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'postTitle',state:'hover'})"
          label="Title hover color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'postTitle',state:'hover'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'postTitle'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'postTitle'})"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('showCategory')"
        title="Post Categories"
        name="postCategories">
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'postCategory'})"
          label="Link color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'postCategory'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'postCategory',state:'hover'})"
          label="Link hover color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'postCategory',state:'hover'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'postCategory'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'postCategory'})"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('showExcerpt')"
        title="Post Excerpt"
        name="postExcerpt">
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'postExcerpt'})"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'postExcerpt'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'postExcerpt'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'postExcerpt'})"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('showMetadata')"
        title="Metadata Bar"
        name="metaDataBar">
        <h-color-picker
          :value="getStyle('background.color','',{styledComponent: 'metaDataBar'})"
          label="Background color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: 'metaDataBar'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'metaDataBar'})"
          label="Link color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'metaDataBar'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'metaDataBar',state:'hover'})"
          label="Link hover color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'metaDataBar',state:'hover'})"/>
        <h-color-picker
          :value="getStyle('fill','',{styledComponent: 'metaDataBarIconPath'})"
          label="Icon color"
          @change="setStyleFromChild('fill', $event,{styledComponent: 'metaDataBarIconPath'})"/>
        <slider-with-unit
          :value="getStyle('width',{},{styledComponent: 'metaDataBarIconSvg'})"
          :unit-options="blogPostConfig.dimensionsUnits"
          :min="blogPostConfig.iconSizeOptions.min"
          :max="blogPostConfig.iconSizeOptions.max"
          :step="blogPostConfig.iconSizeOptions.step"
          :show-slider="activeName==='metaDataBar'"
          label="Icon size"
          @change="setStyle('height', $event,{styledComponent: 'metaDataBarIconSvg'});
                   setStyle('width', $event,{styledComponent: 'metaDataBarIconSvg'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'metaDataBar'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'metaDataBar'})"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="showReadMoreButton"
        title="Read More Button"
        name="readMoreButton">
        <background-control
          :types="getSetting('background.types')"
          :value="getStyle('background', {},{styledComponent: 'readMoreButton'})"
          label-color="Background color"
          @change="setStyleFromChild('background', $event,{styledComponent: 'readMoreButton'})"/>
        <color-gradient
          :value="getStyle('background', {},{styledComponent: 'readMoreButton',state:'hover'})"
          :layout-config="{useSeparator: true}"
          label="Hover background"
          @change="setStyleFromChild('background', $event,{styledComponent: 'readMoreButton',state:'hover'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'readMoreButton'})"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'readMoreButton'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'readMoreButton',state:'hover'})"
          label="Hover text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'readMoreButton',state:'hover'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'readMoreButton'})"
          :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'readMoreButton'})"/>
        <sidebar-layout-control :use-separator="true">
          <border
            slot="control"
            :value="getStyle('border', {},{styledComponent: 'readMoreButton'})"
            @change="setStyleFromChild('border', $event,{styledComponent: 'readMoreButton'})"/>
        </sidebar-layout-control>
        <box-shadow
          :value="getStyle('boxShadow', {},{styledComponent: 'readMoreButton'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('boxShadow', $event,{styledComponent: 'readMoreButton'})"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import blogPostConfig from '../index';
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import Border from '@/components/sidebar/panels/style/Border';
import Padding from '@/components/sidebar/panels/style/Padding';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import ColorGradient from '@/components/sidebar/panels/style/ColorGradient';
import SelectControl from '@/components/controls/Select';


export default {
  name: 'BlogPostBasicStyleUi',
  components: {
    SidebarLayoutControl,
    BackgroundControl,
    Border,
    Padding,
    BoxShadow,
    HColorPicker,
    Typography,
    SliderWithUnit,
    ColorGradient,
    SelectControl,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { blogPostConfig, activeName_: 'postContainer' };
  },
  methods: {
    showReadMoreButton() {
      let bool = false;
      this.getProp('metaDataOrder').forEach(function(element) {
        if (element.name === 'readButton' && element.check) {
          bool = true;
        }
      });
      return bool;
    },
  },
};
</script>
