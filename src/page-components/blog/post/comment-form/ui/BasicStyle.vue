<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Form"
        name="form">
        <h-color-picker
          :value="getStyle('background.color','',{styledComponent: ''})"
          :layout-config="{useSeparator:true}"
          label="Background color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: ''})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentFormTitle'})"
          label="Title color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentFormTitle'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'commentFormTitle'})"
          :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
          label="Title typography"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'commentFormTitle'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentFormLabels'})"
          label="Form label color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentFormLabels'})"/>
        <h-color-picker
          :value="getStyle('background.color','',{styledComponent: 'commentFormInputs'})"
          label="Form input background color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: 'commentFormInputs'})"/>
        <h-color-picker
          :value="getStyle('border.top.color','',{styledComponent: 'commentFormInputs'})"
          label="Form input border color"
          @change="setStyleFromChild('border.top.color', $event,{styledComponent: 'commentFormInputs'});
                   setStyleFromChild('border.right.color', $event,{styledComponent: 'commentFormInputs'});
                   setStyleFromChild('border.left.color', $event,{styledComponent: 'commentFormInputs'});
                   setStyleFromChild('border.bottom.color', $event,{styledComponent: 'commentFormInputs'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentFormInputs'})"
          label="Form input text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentFormInputs'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'commentFormInputs'})"
          :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
          label="Form input text typography"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'commentFormInputs'})"/>
        <h-color-picker
          :value="getStyle('background.color','',{styledComponent: 'commentFormButton'})"
          label="Submit button color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: 'commentFormButton'})"/>
        <h-color-picker
          :value="getStyle('background.color','',{styledComponent: 'commentFormButton',state:'hover'})"
          label="Submit button hover color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: 'commentFormButton',state:'hover'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentFormButton'})"
          label="Submit button text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentFormButton'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'commentFormButton',state:'hover'})"
          label="Submit button hover text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'commentFormButton',state:'hover'})"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Border from '@/components/sidebar/panels/style/Border';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';

export default {
  name: 'PostCommentFormBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Border,
    Typography,
    SliderWithUnit,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { activeName_: 'form' };
  },
};
</script>
