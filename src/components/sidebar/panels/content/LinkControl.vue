<template>
  <div>
    <sidebar-layout-control
      :label-spacing="getLayoutData('last.labelSpacing')"
      :use-separator="getLayoutData('last.useSeparator')"
      :control-spacing="getLayoutData('last.controlSpacing')">
      <label slot="label">Link</label>
      <el-autocomplete
        slot="control"
        :value="getValue('value')"
        :placeholder="placeholder"
        :disabled="disabled"
        :fetch-suggestions="querySearch"
        @select="handleSelect"
        @focus="onFocusValue"
        @blur="onBlurValue"
        @input="onLinkValueChange($event)">
        <h-button
          v-popover:linkSettings
          slot="append"
          title="Target settings"
          icon="el-icon-setting"/>

        <template slot-scope="{ item }">
          <div class="colibri-link-autocomplete-suggestion">
            <span class="link">{{ item.label }}</span>
            <span class="value">{{ simplifyURL(item.value) }}</span>
          </div>
        </template>
      </el-autocomplete>
    </sidebar-layout-control>
    <el-popover
      ref="linkSettings"
      placement="right-start"
      title=""
      width="300"
      trigger="click"
      popper-class="sidebar-popover-container">
      <sidebar-layout-control
        :control-spacing="getLayoutData('internal.controlSpacing')"
        :label-spacing="getLayoutData('internal.labelSpacing')">
        <label slot="label">Open link in</label>
        <select-control-old
          slot="labelRight"
          :value="getValue('typeOpenLink')"
          :items="items"
          @change="setValue('typeOpenLink', $event)"/>
      </sidebar-layout-control>
      <sidebar-layout-control label-spacing="none">
        <label slot="label"> Add nofollow</label>
        <el-switch
          slot="labelRight0"
          :value="getValue('noFollow')"
          @change="setValue('noFollow', $event)"/>
      </sidebar-layout-control>

    </el-popover>

  </div>
</template>

<script>
import linkControlConfig, {
  getLightboxGroupName,
} from '@/common/node-structure/props/link-control';
import ChildCommunicationMixin from '@/common/mixins/communications/child-communication';
import InputWithDelay from '@/components/controls/InputWithDelay';
import _ from '@/common/utils/lodash';
import HButton from '@/components/controls/Button';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import SelectControlOld from '@/components/controls/SelectOld';
import store from '@/store';
import ResetButton from '@/components/controls/ResetButton';
import { withoutProMoreOptions } from '@/common/utils';

export default {
  name: 'LinkControl',
  components: {
    ResetButton,
    InputWithDelay,
    HButton,
    SelectControlOld,
    SidebarLayoutControl,
  },
  mixins: [ChildCommunicationMixin, SidebarLayoutMixin],
  props: {
    value: {},
    disabled: {
      type: Boolean,
      default: false,
    },
    useLightBox: {
      type: Boolean,
      default: true,
    },
    placeholder: {
      type: String,
      default: 'http://your-link.com',
    },
    layoutConfig: {
      type: Object,
      default() {
        return {
          labelSpacing: 'medium',
          controlSpacing: 'large',
          useSeparator: false,
          internal: {
            labelSpacing: 'large',
          },
        };
      },
    },
  },
  data() {
    return {
      linkControlConfig,
      showTargetOptions: false,
      onLinkValueChangeDebounced: null,
    };
  },
  computed: {
    selectedNode() {
      return store.getters['page/selectedNodeModel'];
    },
    sectionLightboxGroup() {
      if (!this.isLighbox) {
        return null;
      }
      return getLightboxGroupName.call(this, this.selectedNode);
    },
    lightboxGroup() {
      return this.getValue('lightboxGroup', this.sectionLightboxGroup);
    },
    isLighbox() {
      return this.getValue('typeOpenLink') === 'lightbox';
    },
    items() {
      let options = linkControlConfig.linkOpenOptions;
      if (!this.useLightBox) {
        options = options.filter(option => option.value !== 'lightbox');
        options = withoutProMoreOptions(options);
      }
      return options;
    },
    val() {
      return _.merge({}, linkControlConfig.defaultValue, this.value);
    },
    onLinkValueChange() {
      return this.onLinkValueChangeDebounced;
    },
  },
  created() {
    this.onLinkValueChangeDebounced = _.debounce(value => {
      this.setValue('value', value);
    }, 400);
  },
  methods: {
    simplifyURL(value) {
      let base = this.$wp.customizer.preview.data('siteURL');
      let newValue = value.replace(base, '').trim();

      if (!newValue || newValue === '/') {
        return value;
      }

      return newValue.replace(/([^:]\/)\/+/g, '$1');
    },

    queryPageSections(queryString) {
      let nodesByArea = this.$store.getters['page/nodesByArea'];
      let contentArea = _.get(nodesByArea, 'content', false);
      let queryStringTransformed = queryString.toLowerCase().replace(/\s/, '');

      if (contentArea) {
        let sections = _.get(contentArea, 'children', []);
        let result = [];

        for (let i = 0; i < sections.length; i++) {
          let section = sections[i];
          let name = _.get(section, 'props.name', '');
          let id = _.get(section, 'props.attrs.id', '');

          let transformedName = name.toLowerCase().replace(/\s/, '');
          if (transformedName.indexOf(queryStringTransformed) !== -1) {
            let value = new URL(top.CP_Customizer.preview.data('pageURL'));
            value.hash = id;
            result.push({
              label: '[Block] ' + name,
              value: value.toString(),
            });
          }
        }

        return result;
      }

      return [];
    },

    querySearch(queryString, callback) {
      if (
        queryString.length === 0 ||
        queryString.indexOf('http:') === 0 ||
        queryString.indexOf('https:') === 0 ||
        queryString.indexOf('#') === 0
      ) {
        callback([]);
        return;
      }

      let sectionsLinks = this.queryPageSections(queryString);

      this.$service.rest
        .get('/wp/v2/search', {
          search: queryString,
          type: 'post',
          per_page: 20,
          _locale: 'user',
        })
        .then(response => {
          let data = response.map(function(item) {
            return { label: item.title, value: item.url };
          });
          callback(sectionsLinks.concat(data));
        })
        .fail(() => {
          callback(sectionsLinks);
        });
    },

    handleSelect(item) {
      this.setValue('value', item.value);
    },

    onFocusValue() {
      if (this.getValue('value') === '') {
        let prefix = linkControlConfig.urlPrefix;
        this.setValue('value', prefix);
      }
    },
    onBlurValue() {
      let prefix = linkControlConfig.urlPrefix;
      if (this.getValue('value') === prefix) {
        this.setValue('value', '');
      }
    },
  },
};
</script>
