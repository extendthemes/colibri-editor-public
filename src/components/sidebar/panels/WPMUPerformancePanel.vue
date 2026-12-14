<template>
  <div class="wp-colibri-panel-container">
    <sidebar-layout-container top-spacing="none">
      <el-collapse
        :accordion="false"
        v-model="activeName">

        <el-collapse-item
          :disabled="true"
          title="Site Optimization"
          name="site-optimization">

          <sidebar-layout-control
            label-spacing="extraLarge">

            <template slot="control">
              <wpmu-plugin-note
                slug="hummingbird"
                name="Hummingbird">
                <p>The following options require the Hummingbird website optimization plugin.</p>
              </wpmu-plugin-note>

              <sidebar-layout-control label-spacing="none">
                <label slot="label">Enable Page Caching</label>
                <el-switch
                  slot="labelRight"
                  :value="getOptionValue('hummingbird','page_cache',false)"
                  :disabled="!isPluginActive('hummingbird')"
                  @change="setOptionValue('hummingbird', 'page_cache',$event )"/>
                <p
                  slot="control"
                  class="description">
                  {{ getOptionDescription('hummingbird','page_cache') }}
                </p>
              </sidebar-layout-control>


              <sidebar-layout-control label-spacing="none">
                <label slot="label">Enable Assets Minification</label>
                <el-switch
                  slot="labelRight"
                  :value="getOptionValue('hummingbird','minify',false)"
                  :disabled="!isPluginActive('hummingbird')"
                  @change="setOptionValue('hummingbird', 'minify',$event )"/>
                <p
                  slot="control"
                  class="description">
                  {{ getOptionDescription('hummingbird','minify') }}
                </p>

              </sidebar-layout-control>

              <a
                :href="isPluginActive('hummingbird') ? getPluginPageURL('hummingbird') : '#'"
                :class="['colibri-button-color--blue el-button plugin-button el-button--primary', {['button-disabled']: !isPluginActive('hummingbird')}]"
                target="_blank">
                Open Hummingbird Settings Page
              </a>

            </template>

          </sidebar-layout-control>

        </el-collapse-item>

        <el-collapse-item
          title="Image Optimization"
          name="image-optimization">

          <sidebar-layout-control
            label-spacing="extraLarge">


            <template slot="control">

              <wpmu-plugin-note
                slug="smush"
                name="Smush">
                <p>The following options require the Smush image optimization plugin.</p>
              </wpmu-plugin-note>

              <sidebar-layout-control label-spacing="none">
                <label slot="label">Enable Lazy Load</label>
                <el-switch
                  slot="labelRight"
                  :value="getOptionValue('smush','lazy_load',false)"
                  :disabled="!isPluginActive('smush')"
                  @change="setOptionValue('smush', 'lazy_load',$event )"/>
                <p
                  slot="control"
                  class="description">
                  {{ getOptionDescription('smush','lazy_load') }}
                </p>
              </sidebar-layout-control>

              <sidebar-layout-control label-spacing="none">
                <label slot="label">Compress images on upload</label>
                <el-switch
                  slot="labelRight"
                  :value="getOptionValue('smush','auto',false)"
                  :disabled="!isPluginActive('smush')"
                  @change="setOptionValue('smush', 'auto',$event )"/>

                <p
                  slot="control"
                  class="description">
                  {{ getOptionDescription('smush','auto') }}
                </p>


              </sidebar-layout-control>
              <sidebar-layout-control label-spacing="none">
                <label slot="label">Enable Image Resize Detection</label>
                <el-switch
                  slot="labelRight"
                  :value="getOptionValue('smush','detection',false)"
                  :disabled="!isPluginActive('smush')"
                  @change="setOptionValue('smush', 'detection',$event )"/>

                <p
                  slot="control"
                  class="description">
                  {{ getOptionDescription('smush','detection') }}
                </p>


              </sidebar-layout-control>

              <a
                :href="isPluginActive('smush') ? getPluginPageURL('smush') : '#'"
                :class="['colibri-button-color--blue el-button plugin-button el-button--primary', {['button-disabled']: !isPluginActive('smush')}]"
                target="_blank">
                Open Smush Settings Page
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
import SidebarButton from '@/components/controls/SidebarButton';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Note from '@/page-components/spacer/control/Note';
import WPMUPanelMixins from '@/components/controls/wpmu/wpmu-panels-mixins';
import WpmuPluginNote from '@/components/controls/wpmu/WpmuPluginNote';

export default {
  name: 'WPMUPerformancePanel',
  components: {
    WpmuPluginNote,
    SidebarLayoutControl,
    SidebarButton,
    SidebarLayoutContainer,
    Note,
  },
  mixins: [WPMUPanelMixins],
  data() {
    return {
      activeName: ['site-optimization', 'image-optimization'],
    };
  },

  methods: {},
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
