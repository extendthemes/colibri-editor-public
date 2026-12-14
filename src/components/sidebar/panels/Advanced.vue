<template>
  <div>
    <div class="advanced-panel-wrapper">
      <advanced-style-info
        :selection-model="selectionModel"
        :usource="selectedComponentName + '/advanced/style'"/>
      <sidebar-layout-container>
        <el-collapse
          :accordion="true">
          <el-collapse-item
            name="responsive"
            title="Responsive">

            <sidebar-layout-control
              label-spacing="large">
              <label slot="label">Hide on desktop</label>
              <el-switch
                :value="getPropDisplay('hide.desktop')"
                @change="setPropDisplay($event, 'hide.desktop')"
                slot="labelRight0"/>
            </sidebar-layout-control>

            <sidebar-layout-control
              label-spacing="large">
              <label slot="label">Hide on tablet</label>
              <el-switch
                :value="getPropDisplay('hide.tablet')"
                @change="setPropDisplay($event, 'hide.tablet')"
                slot="labelRight0"/>
            </sidebar-layout-control>

            <sidebar-layout-control
              label-spacing="none">
              <label slot="label">Hide on mobile</label>
              <el-switch
                :value="getPropDisplay('hide.mobile')"
                @change="setPropDisplay($event, 'hide.mobile')"
                slot="labelRight0"/>
            </sidebar-layout-control>

          </el-collapse-item>

          <el-collapse-item
            name="manageStyles"
            title="Manage styles">

            <sidebar-layout-control
              label-spacing="large">
              <label slot="label">Custom CSS ID</label>
              <input-with-delay
                :value="getLocalProp('attrs.id','', { media: 'desktop' })"
                @input="setCustomId($event)"
                slot="control"
                type="input"/>
            </sidebar-layout-control>

            <sidebar-layout-control
              label-spacing="large">
              <label slot="label">Custom CSS classes</label>
              <input-with-delay
                :value="getProp('attrs.class','', { media: 'desktop' })"
                @input="setProp('attrs.class',$event, { media: 'desktop' })"
                placeholder="Example: col-md-1 col-sm-4"
                slot="control"
                type="input"/>
            </sidebar-layout-control>

            <sidebar-layout-control control-spacing="none">
              <a
                @click="handleEditCustomCss"
                class="sidebar-link-button typography-left-button"
                slot="control">
                Edit custom CSS
              </a>
            </sidebar-layout-control>

          </el-collapse-item>


        </el-collapse>
        <pro-more-options
          :block="true"
          :usource="selectedComponentName + '/advanced/more-options'"/>
      </sidebar-layout-container>
    </div>

  </div>
</template>

<script>
  import BasePanel from './BasePanel';
  import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
  import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
  import InputWithDelay from '@/components/controls/InputWithDelay';
  import MediaSelector from '@/components/sidebar/panels/common/Media';
  import AdvancedStyleInfo from '@/components/sidebar/panels/AdvancedStyleInfo';
  import ProMoreOptions from '@/components/controls/free/ProMoreOptions';
  import { clipboard } from '@/common/utils/clipboard';


  export default {
    name: 'Advanced',
    components: {
      AdvancedStyleInfo,
      ProMoreOptions,
      Admin: () => {
      },
      MediaSelector,
      InputWithDelay,
      SidebarLayoutControl,
      BasePanel,
      SidebarLayoutContainer
    },
    extends: BasePanel,
    props: {
      selectionModel: {
        type: Object,
        default() {
          return {};
        }
      }
    },
    data() {
      return {
      };
    },
    computed: {
      model() {
        return this.selectionModel;
      },
      selectedComponentName() {
        return _.get(this.model, 'name', '').replace(/hop-/, '');
      },
    },
    methods: {

      handlePaste(where = 'inside') {
       this.pasteFromClipboard(where);
      },

      handleCopy() {
        this.sendToClipboard('copy')
      },

      handleCut() {
        this.sendToClipboard('move')
      },

      handleResetStyle() {
        this.unsetStyle();
        this.unsetLocalStyle();
      },
      setCustomId($event) {
        if ($event === '') {
          this.setLocalProp('attrs.id', $event, {
            media: 'desktop',
            unset: true
          });
        } else {
          this.setLocalProp('attrs.id', $event, { media: 'desktop' });
        }
      },
      handleEditCustomCss() {
        this.$store.dispatch('page/SET_SELECTED_NODE', -1);
        setTimeout(() => {
          top.wp.customize.section('custom_css').focus();
        }, 100);

      },
      getPropDisplay(value) {
        return this.getProp(value, false, { media: 'desktop' }) === true;
      },
      setPropDisplay($event, value) {
        if ($event) {
          if (!this.checkAllDisplay(value)) {
            this.setProp(value, $event, { media: 'desktop' });
          }
        } else {
          this.setProp(value, $event, { media: 'desktop' });
        }
      },
      checkAllDisplay(value) {
        switch (value) {
          case 'hide.desktop':
            return (
              this.getPropDisplay('hide.mobile') &&
              this.getPropDisplay('hide.tablet')
            );
            break;
          case 'hide.tablet':
            return (
              this.getPropDisplay('hide.desktop') &&
              this.getPropDisplay('hide.mobile')
            );
            break;
          case 'hide.mobile':
            return (
              this.getPropDisplay('hide.desktop') &&
              this.getPropDisplay('hide.tablet')
            );
            break;
        }
      }
    }
  };
</script>

<style scoped>
  .advanced-panel-wrapper {
    position: relative;
  }
</style>
