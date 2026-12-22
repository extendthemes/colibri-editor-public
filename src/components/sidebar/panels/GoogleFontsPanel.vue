<template>
  <div class="wp-colibri-panel-container colibri-global-typography-container">
    <sidebar-layout-container top-spacing="none">
      <el-collapse
        :accordion="true"
        v-model="activeName">
        <el-collapse-item
          title="Google Fonts"
          name="settings">

          <sidebar-layout-control
            label-spacing="large">
            <label slot="label">Load fonts from Google</label>
            <el-switch
              slot="labelRight0"
              :value="!!getValue('googleFonts.loadFromGoogle')"
              @change="setValue('googleFonts.loadFromGoogle', $event)"/>
          </sidebar-layout-control>

          <sidebar-layout-control>
            <note
              slot="control"
              :title="null"
              class="background-video-note"
              message="Off by default: the Google Fonts used in your site are copied to your server and served from there, so visitors' browsers do not contact Google. When it is turned on, visitors' browsers load the fonts from Google's servers, which receive the visitors' IP addresses."/>
          </sidebar-layout-control>

        </el-collapse-item>
      </el-collapse>

    </sidebar-layout-container>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import Note from '@/page-components/spacer/control/Note';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';

export default {
  name: 'GoogleFontsPanel',
  components: {
    SidebarLayoutContainer,
    SidebarLayoutControl,
    Note,
  },
  props: {},
  data() {
    return {
      activeName: 'settings',
    };
  },
  computed: {
    global() {
      let setting = this.$store.getters[`site/THEME_GLOBAL`];
      return setting;
    },
  },
  methods: {
    getValue(path) {
      return _.get(this.global, path);
    },
    setValue(path, value) {
      let obj = {};
      let arg = {};
      _.set(obj, path, value);
      arg.changes = obj;
      this.$store.dispatch(`site/SET_THEME_GLOBAL`, arg);
    },
  },
};
</script>
<style lang='scss'>
</style>
