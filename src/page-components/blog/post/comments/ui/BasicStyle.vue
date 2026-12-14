<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Comments"
        name="commentsTitle">
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentsTitle'})"
          label="Comments number color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentsTitle'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'commentsTitle'})"
          label="Comments number typography"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'commentsTitle'})"/>

        <slider-with-unit
          :value="getStyle('margin.left', {},{styledComponent: 'commentReplies'})"
          :min="0"
          :max="100"
          :step="1"
          :unit-options="postCommentsConfig.dimensionsUnits"
          :layout-config="{last: {labelSpacing: 'none'}}"
          label="Comment replies offset"
          value-can-be-empty
          @change="setStyleFromChild('margin.left', $event,{styledComponent: 'commentReplies'})"/>
      </el-collapse-item>

      <el-collapse-item
        title="Comment background"
        name="commentsBackground">
        <h-color-picker
          :value="getStyle('background.color','',{styledComponent: 'comment'})"
          label="Odd Comment background color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: 'comment'})"/>
        <h-color-picker
          :value="getStyle('background.color','',{styledComponent: 'alternateComment'})"
          :layout-config="{last:{controlSpacing:'none'}}"
          label="Even comment background color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: 'alternateComment'})"/>
      </el-collapse-item>
      <el-collapse-item
        title="Comment text"
        name="commentsText">
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentInfoContainer'})"
          label="Comment meta text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentInfoContainer'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentInfo',state:'hover'})"
          label="Comment meta hover color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentInfoContainer',state:'hover'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'commentInfo'})"
          :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
          label="Comment details typography"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'commentInfo'})"/>

        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentText'})"
          label="Comment text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentText'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'commentText'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          label="Comment text typography"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'commentText'})"/>
      </el-collapse-item>
      <el-collapse-item
        title="Author info"
        name="authorInfo">
        <slider-with-unit
          :value="getStyle('width', {},{styledComponent: 'commentAvatar'})"
          :min="postCommentsConfig.avatarSizeOptions.min"
          :max="postCommentsConfig.avatarSizeOptions.max"
          :step="postCommentsConfig.avatarSizeOptions.step"
          :unit-options="postCommentsConfig.dimensionsUnits"
          :label="'Avatar size'"
          value-can-be-empty
          @change="setStyleFromChild('width', $event,{styledComponent: 'commentAvatar'});
                   setStyleFromChild('height', $event,{styledComponent: 'commentAvatar'});
                   setLocalProp('avatarSize',$event.value)"/>
        <slider-with-unit
          :value="getStyle('border.top.radius.left',{},{styledComponent: 'commentAvatar'})"
          :min="postCommentsConfig.avatarRoundedCornersOptions.min"
          :max="postCommentsConfig.avatarRoundedCornersOptions.max"
          :step="postCommentsConfig.avatarRoundedCornersOptions.step"
          :unit-options="postCommentsConfig.percentageUnits"
          :label="'Avatar rounded corners'"
          value-can-be-empty
          @change="setStyle('border.top.radius.left', $event,{styledComponent: 'commentAvatar'});
                   setStyle('border.top.radius.right', $event,{styledComponent: 'commentAvatar'});
                   setStyle('border.bottom.radius.left', $event,{styledComponent: 'commentAvatar'});
                   setStyle('border.bottom.radius.right', $event,{styledComponent: 'commentAvatar'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentAuthorName'})"
          label="Author name color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentAuthorName'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'commentAuthorName'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          label="Author name typography"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'commentAuthorName'})"/>
      </el-collapse-item>

      <el-collapse-item
        title="Closed comments"
        name="disabledComments">
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'disabledComments'})"
          label="Color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'disabledComments'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'disabledComments'})"
          :layout-config="{last: {labelSpacing: 'large'}}"
          label="Typography"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'disabledComments'})"/>

        <horizontal-text-align
          :value="getStyle('textAlign','',{styledComponent: 'disabledComments'})"
          label="Horizontal align"
          @change="setStyleFromChild('textAlign', $event, {styledComponent: 'disabledComments'})"/>

      </el-collapse-item>

    </el-collapse>
  </div>
</template>
<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import postCommentsConfig from '../index';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';

export default {
  name: 'PostCommentsBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    SliderWithUnit,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { postCommentsConfig, activeName_: 'comments' };
  },
};
</script>
