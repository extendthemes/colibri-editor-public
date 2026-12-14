<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Form Container"
        name="contactForm">
        <h-color-picker
          :value="getStyle('background.color','', {styledComponent: ''})"
          label="Background color"
          @change="setStyleFromChild('background.color',$event, {styledComponent: ''})"/>
        <padding
          :value="getStyle('padding', {}, {styledComponent: ''})"
          @change="setStyleFromChild('padding', $event, {styledComponent: ''})"/>

      </el-collapse-item>

      <el-collapse-item
        title="Labels"
        name="labels">
        <h-color-picker
          :value="getStyle('typography.color','', {styledComponent: 'labels'})"
          label="Text color"
          @change="setStyleFromChild('typography.color',$event, {styledComponent: 'labels'})"/>
        <typography
          :value="getStyle('typography', {}, {styledComponent: 'labels'})"
          @change="setStyleFromChild('typography', $event, {styledComponent: 'labels'})"/>

        <text-align-ui-wrapper
          :options="{styledComponent: 'labels'}"
          label="Text Align"/>
      </el-collapse-item>


      <el-collapse-item
        title="Fields"
        name="input">

        <sidebar-layout-control label-spacing="medium">
          <select-control
            slot="control"
            :value="fieldsLocalState"
            :items="fieldsStatesMap"
            @change="setFieldsLocalState"/>
        </sidebar-layout-control>

        <template>

          <h-color-picker
            :value="getStyle('typography.color','', {styledComponent: 'inputs',state:fieldsLocalState})"
            :label="perStateTextColorLabel(fieldsLocalState)"
            @change="setStyleFromChild('typography.color',$event, {styledComponent: 'inputs',state:fieldsLocalState})"/>

          <h-color-picker
            :value="getStyle('background.color','', {styledComponent: 'inputs',state:fieldsLocalState})"
            :label="perStateBackgroundColorLabel(fieldsLocalState)"
            @change="setStyleFromChild('background.color',$event, {styledComponent: 'inputs',state:fieldsLocalState})"/>

          <h-color-picker
            :value="getStyle('border.top.color','', {styledComponent: 'inputs',state:fieldsLocalState})"
            :label="perStateBorderColorLabel(fieldsLocalState)"
            :layout-config="{useSeparator:true}"
            @change="setBorderColor($event,{
              styledComponent: 'inputs',
              state: fieldsLocalState,
          })"/>

        </template>

        <slider-with-unit
          :unit-options="[{ label: 'PX', value: 'px' }]"
          :value="getStyle('margin.top', {}, {styledComponent: 'inputs'})"
          label="Space Top"
          @reset="handleReset('margin.top')"
          @change="setStyle('margin.top', $event, {styledComponent: 'inputs'})"/>

        <slider-with-unit
          :unit-options="[{ label: 'PX', value: 'px' }]"
          :value="getStyle('margin.bottom', {}, {styledComponent: 'inputs'})"
          :layout-config="{last:{labelSpacing:'medium'},useSeparator:true}"
          label="Space Bottom"
          @reset="handleReset('margin.bottom')"
          @change="setStyle('margin.bottom', $event, {styledComponent: 'inputs'})"/>

        <typography
          :value="getStyle('typography', {}, {styledComponent: 'inputs'})"
          :layout-config="{last:{labelSpacing:'large'},useSeparator:true}"
          @change="setStyleFromChild('typography', $event, {styledComponent: 'inputs'})"/>

        <padding
          :value="getStyle('padding', {}, {styledComponent: 'inputs'})"
          :layout-config="{last:{labelSpacing:'large'},useSeparator:true}"
          @change="setStyleFromChild('padding', $event, {styledComponent: 'inputs'})"/>

        <border
          :value="getStyle('border', {}, {styledComponent: 'inputs'})"
          :layout-config="{useSeparator:true}"
          :show-color="false"
          @change="setStyleFromChild('border', $event, {styledComponent: 'inputs'})"/>


      </el-collapse-item>

      <el-collapse-item
        title="Submit Button"
        name="submitButton">

        <sidebar-layout-control label-spacing="medium">

          <select-control
            slot="control"
            :value="buttonLocalState"
            :items="buttonStatesMap"
            @change="setButtonLocalState"/>

        </sidebar-layout-control>

        <h-color-picker
          :value="getStyle('typography.color','', {styledComponent: 'submit-button',state:buttonLocalState})"
          :label="perStateTextColorLabel(buttonLocalState)"
          @change="setStyleFromChild('typography.color',$event, {styledComponent: 'submit-button',state:buttonLocalState})"/>

        <h-color-picker
          :value="getStyle('background.color','', {styledComponent: 'submit-button',state:buttonLocalState})"
          :label="perStateBackgroundColorLabel(buttonLocalState)"
          :layout-config="{useSeparator:true}"
          @change="setStyleFromChild('background.color',$event, {styledComponent: 'submit-button',state:buttonLocalState})"/>

        <padding
          :value="getStyle('padding', {}, {styledComponent: 'submit-button'})"
          @change="setStyleFromChild('padding', $event, {styledComponent: 'submit-button'})"/>

        <typography
          :value="getStyle('typography', {}, {styledComponent: 'submit-button'})"
          :layout-config="{last:{labelSpacing:'large'},useSeparator:true}"
          @change="setStyleFromChild('typography', $event, {styledComponent: 'submit-button'})"/>

        <horizontal-text-align
          :value="getLocalProp('buttonAlign', 'left')"
          :justify="false"
          label="Button align"
          @change="setButtonAlign"/>

      </el-collapse-item>

      <el-collapse-item
        title="Notices"
        name="notices">

        <sidebar-layout-control label-spacing="medium">

          <select-control
            slot="control"
            :value="currentNoticeState"
            :items="notices"
            @change="setNoticeState"/>
        </sidebar-layout-control>

        <div class="position-relative">
          <sidebar-layout-control label-spacing="medium">
            <template slot="control">
              <h-color-picker
                :value="getStyle('background.color','', {styledComponent: noticeStyledComponent(currentNoticeState)})"
                :label="perStateNoticeBackgroundLabel(currentNoticeState)"
                @change="setStyleFromChild('background.color',$event, {styledComponent: noticeStyledComponent(currentNoticeState)})"/>

              <h-color-picker
                :value="getStyle('typography.color','', {styledComponent:noticeStyledComponent(currentNoticeState)})"
                :label="perStateNoticeTextColorLabel(currentNoticeState)"
                @change="setStyleFromChild('typography.color',$event, {styledComponent: noticeStyledComponent(currentNoticeState)})"/>

              <h-color-picker
                :value="getStyle('border.top.color','', {styledComponent:noticeStyledComponent(currentNoticeState)})"
                :label="perStateNoticeBorderColorLabel(currentNoticeState)"
                :layout-config="{useSeparator:true}"
                @change="setBorderColor($event,{styledComponent: noticeStyledComponent(currentNoticeState)})"/>

            </template>
          </sidebar-layout-control>

          <sidebar-layout-control label-spacing="medium">
            <border
              slot="control"
              :value="getStyle('border', {}, {styledComponent: `${currentNoticeState}-notice`})"
              :layout-config="{useSeparator:true}"
              :show-color="false"
              @change="setStyleFromChild('border', $event, {styledComponent: `${currentNoticeState}-notice`})"/>
          </sidebar-layout-control>

          <sidebar-layout-control label-spacing="medium">
            <padding
              slot="control"
              :value="getStyle('padding', {}, {styledComponent: `${currentNoticeState}-notice`})"
              @change="setStyleFromChild('padding', $event, {styledComponent: `${currentNoticeState}-notice`})"/>
          </sidebar-layout-control>

          <sidebar-layout-control label-spacing="medium">
            <typography
              slot="control"
              :value="getStyle('typography', {}, {styledComponent: `${currentNoticeState}-notice`})"
              @change="setStyleFromChild('typography', $event, {styledComponent: `${currentNoticeState}-notice`})"/>
          </sidebar-layout-control>

          <div
            v-show="showCFUnsupportedOverlay()"
            class="position-absolute cf-overlay">
            <span>This properties are not supported by current form type</span>
          </div>
        </div>


      </el-collapse-item>
      <el-collapse-item
        v-if="formIs.forminator"
        name="validationErrors"
        title="Validation Errors">
        <h-color-picker
          :value="getStyle('background.color','', {styledComponent: 'validationErrors'})"
          label="Background color"
          @change="setStyleFromChild('background.color',$event, {styledComponent: 'validationErrors'})"/>
        <padding
          :value="getStyle('padding', {}, {styledComponent: 'validationErrors'})"
          @change="setStyleFromChild('padding', $event, {styledComponent: 'validationErrors'})"/>

        <margin
          :value="getStyle('margin', {}, {styledComponent: 'validationErrors'})"
          @change="setStyleFromChild('margin', $event, {styledComponent: 'validationErrors'})"/>

        <h-color-picker
          :value="getStyle('typography.color','', {styledComponent: 'validationErrors'})"
          label="Text Color"
          @change="setStyleFromChild('typography.color',$event, {styledComponent: 'validationErrors'})"/>

        <typography
          :value="getStyle('typography', {}, {styledComponent: 'validationErrors'})"
          :layout-config="{last:{labelSpacing:'none'}}"
          @change="setStyleFromChild('typography', $event, {styledComponent: 'validationErrors'})"/>

      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import Border from '@/components/sidebar/panels/style/Border';
import Padding from '@/components/sidebar/panels/style/Padding';
import STATES from '@/common/node-structure/states';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import CONFIG from '@/page-components/contact-form/index';
import formTypeMixin from '@/page-components/contact-form/mixins/form-type';
import Margin from '@/components/sidebar/panels/style/Margin';

const fieldsStatesMap = [
  { label: 'Normal', value: STATES.NORMAL },
  { label: 'Hover', value: STATES.HOVER },
  { label: 'Focus', value: STATES.FOCUS },
];

const buttonStatesMap = [
  { label: 'Normal', value: STATES.NORMAL },
  { label: 'Hover', value: STATES.HOVER },
];

const notices = [
  { label: 'Info', value: 'info' },
  { label: 'Error', value: 'error' },
  { label: 'Success', value: 'success' },
];

export default {
  name: 'ContactFormBasicStyleUi',
  components: {
    Margin,
    SliderWithUnit,
    TextAlignUiWrapper,
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    Border,
    Padding,
  },
  extends: BasicStyleBasePanel,
  mixins: [formTypeMixin],
  data() {
    return {
      activeName_: 'contactForm',
      STATES,
      notices,
      fieldsStatesMap,
      buttonStatesMap,
    };
  },

  computed: {
    fieldsLocalState() {
      return this.getSessionProp('fieldsLocalState', STATES.NORMAL);
    },

    buttonLocalState() {
      return this.getSessionProp('buttonLocalState', STATES.NORMAL);
    },

    currentNoticeState() {
      return this.getSessionProp('currentNoticeState', 'info');
    },
  },

  watch: {
    activeName(newValue, oldValue) {
      if (
        newValue === 'validationErrors' &&
        oldValue !== 'validationErrors' &&
        this.currentNoticeState !== 'error'
      ) {
        this.setNoticeState('error');
      }
    },
  },

  methods: {
    isWPForms() {
      return (
        this.getLocalProp('shortcode')
          .trim()
          .indexOf('wpforms') !== -1
      );
    },

    setBorderColor($event, options) {
      let border = {
        path: '',
        value: {
          top: {
            color: $event.value,
          },
          left: {
            color: $event.value,
          },
          right: {
            color: $event.value,
          },
          bottom: {
            color: $event.value,
          },
        },
      };
      this.setStyleFromChild('border', border, options);
    },
    setFieldsLocalState(value) {
      this.setSessionProp('fieldsLocalState', value);
    },
    setButtonLocalState(value) {
      this.setSessionProp('buttonLocalState', value);
    },

    setNoticeState(value) {
      this.setSessionProp('currentNoticeState', value);
    },

    perStateBackgroundColorLabel(value) {
      let label = 'Background color';
      switch (value) {
        case STATES.HOVER:
          label = 'Hover Background color';
          break;
        case STATES.FOCUS:
          label = 'Focus Background color';
          break;
      }

      return label;
    },

    perStateBorderColorLabel(value) {
      let label = 'Border color';
      switch (value) {
        case STATES.HOVER:
          label = 'Hover Border color';
          break;
        case STATES.FOCUS:
          label = 'Focus Border color';
          break;
      }

      return label;
    },

    perStateTextColorLabel(value) {
      let label = 'Text color';
      switch (value) {
        case STATES.HOVER:
          label = 'Hover Text color';
          break;
        case STATES.FOCUS:
          label = 'Focus Text color';
          break;
      }

      return label;
    },

    setButtonAlign(align) {
      this.setLocalProp('buttonAlign', align.value);
      switch (align.value) {
        case 'left':
          this.setStyle('margin-left', '0', {
            styledComponent: 'submit-button',
          });
          this.setStyle('margin-right', 'auto', {
            styledComponent: 'submit-button',
          });
          break;
        case 'center':
          this.setStyle('margin-left', 'auto', {
            styledComponent: 'submit-button',
          });
          this.setStyle('margin-right', 'auto', {
            styledComponent: 'submit-button',
          });
          break;

        case 'right':
          this.setStyle('margin-left', 'auto', {
            styledComponent: 'submit-button',
          });
          this.setStyle('margin-right', '0', {
            styledComponent: 'submit-button',
          });
          break;
      }
    },

    perStateNoticeBackgroundLabel(value) {
      let label = 'Success Background Color';
      switch (value) {
        case 'info':
          label = 'Info Background Color';
          break;
        case 'error':
          label = 'Error Background Color';
          break;
      }

      return label;
    },
    perStateNoticeTextColorLabel(value) {
      let label = 'Success Text Color';
      switch (value) {
        case 'info':
          label = 'Info Text Color';
          break;
        case 'error':
          label = 'Error Text Color';
          break;
      }
      return label;
    },
    perStateNoticeBorderColorLabel(value) {
      let label = 'Success Border Color';
      switch (value) {
        case 'info':
          label = 'Info Border Color';
          break;
        case 'error':
          label = 'Error Border Color';
          break;
      }
      return label;
    },

    noticeStyledComponent(state) {
      return `${state}-notice`;
    },

    showCFUnsupportedOverlay() {
      let isWPFormUnsupportedState =
        this.formIs.wpForm &&
        this.getSessionProp('currentNoticeState', 'info') !== 'success';

      return isWPFormUnsupportedState;
    },
  },
};
</script>

<style scoped>
.position-relative {
  position: relative;
}

.position-absolute {
  position: absolute;
}

.cf-overlay {
  top: -10px;
  left: -20px;
  height: 100%;
  width: calc(100% + 40px);
  z-index: 1000;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px;
  text-align: center;
  font-size: 18px;
}
</style>
