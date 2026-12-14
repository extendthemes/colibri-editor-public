<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Contact Form Properties"
        name="contactFormProperties">

        <wpmu-plugin-note
          v-if="showForminatorNotice"
          :show-configure-button="true"
          slug="forminator"
          name="Forminator">
          <p slot="default">Colibri recommends <strong>Forminator</strong>, an expandable form builder plugin for WordPress.</p>
          <p slot="active">Colibri recommends <strong>Forminator</strong>, an expandable form builder plugin for
          WordPress.</p>
        </wpmu-plugin-note>

        <sidebar-layout-control
          control-spacing="large">
          <label slot="label">Form Shortcode</label>
          <el-input
            slot="control"
            :value="getLocalProp('shortcode')"
            type="textarea"
            @input="setLocalProp('shortcode',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control label-spacing="extraLarge">
          <label slot="label">Use plugin's style</label>
          <el-switch
            slot="labelRight"
            :value="getLocalProp('useShortcodeStyle')"
            @change="setLocalProp('useShortcodeStyle', $event)"/>
        </sidebar-layout-control>

        <horizontal-text-align

          :layout-config="{last: {labelSpacing: 'medium'}}"
          :justify="false"
          :value="getStyle('textAlign','')"
          label="Form elements align"
          @change="setStyleFromChild('textAlign', $event)"/>

      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import WpmuPluginNote from '@/components/controls/wpmu/WpmuPluginNote';

export default {
  name: 'ContactFormUi',
  components: {
    WpmuPluginNote,
    HorizontalAlign,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'contactFormProperties',
    };
  },
  computed: {
    showForminatorNotice() {
      return this.$wp.data('forminator_is_compatible');
    },
  },
};
</script>
