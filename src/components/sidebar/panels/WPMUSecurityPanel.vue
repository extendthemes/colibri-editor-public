<template>
  <div class="wp-colibri-panel-container">
    <sidebar-layout-container top-spacing="none">
      <el-collapse
        :accordion="false"
        v-model="activeName">

        <el-collapse-item
          :disabled="true"
          title="Website security"
          name="security">

          <sidebar-layout-control
            label-spacing="extraLarge">

            <template slot="control">

              <wpmu-plugin-note
                slug="defender"
                name="Defender">
                <p>The following options require the Defender website security plugin.</p>
              </wpmu-plugin-note>

              <sidebar-layout-control label-spacing="none">
                <label slot="label">Disable File Editor</label>
                <el-switch
                  slot="labelRight"
                  :value="getOptionValue('defender','file_editor',false)"
                  :disabled="!isPluginActive('defender')"
                  @change="setOptionValue('defender', 'file_editor',$event )"/>
                <p
                  slot="control"
                  class="description">
                  {{ getOptionDescription('defender','file_editor') }}
                </p>
              </sidebar-layout-control>


              <sidebar-layout-control label-spacing="none">
                <label slot="label">Disable XML RPC</label>
                <el-switch
                  slot="labelRight"
                  :value="getOptionValue('defender','xml_rpc',false)"
                  :disabled="!isPluginActive('defender')"
                  @change="setOptionValue('defender', 'xml_rpc',$event )"/>
                <p
                  slot="control"
                  class="description">
                  {{ getOptionDescription('defender','xml_rpc') }}
                </p>
              </sidebar-layout-control>


              <sidebar-layout-control label-spacing="none">
                <label slot="label">Disable trackbacks and pingbacks</label>
                <el-switch
                  slot="labelRight"
                  :value="getOptionValue('defender','trackback',false)"
                  :disabled="!isPluginActive('defender')"
                  @change="setOptionValue('defender', 'trackback',$event )"/>
                <p
                  slot="control"
                  class="description">
                  {{ getOptionDescription('defender','trackback') }}
                </p>
              </sidebar-layout-control>

              <a
                :href="isPluginActive('defender') ? getPluginPageURL('defender') : '#'"
                :class="['colibri-button-color--blue el-button plugin-button el-button--primary', {['button-disabled']: !isPluginActive('defender')}]"
                target="_blank">
                Configure Defender Settings
              </a>

            </template>

          </sidebar-layout-control>

        </el-collapse-item>


      </el-collapse>
    </sidebar-layout-container>
  </div>

</template>

<script>
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Note from '@/page-components/spacer/control/Note';
import SidebarButton from '@/components/controls/SidebarButton';
import WPMUPanelMixins from '@/components/controls/wpmu/wpmu-panels-mixins';
import WpmuPluginNote from '@/components/controls/wpmu/WpmuPluginNote';

export default {
  name: 'WPMUSecurityPanel',
  components: {
    WpmuPluginNote,
    Note,
    SidebarLayoutControl,
    SidebarLayoutContainer,
    SidebarButton,
  },
  mixins: [WPMUPanelMixins],
  data() {
    return {
      activeName: 'security',
    };
  },
};
</script>

<style scoped>
.plugin-button {
  color: #ffffff;
  width: 100%;
  text-decoration: none;
  margin-bottom: 10px;
  margin-top: 6px;
}

.plugin-button.button-disabled {
  pointer-events: none;
}

.description {
  font-size: 12px;
  margin-top: 8px;
  margin-bottom: 16px;
}

.plugin-installer-notice {
  margin-bottom: 6px;
}

.position-relative {
  position: relative;
}
</style>
