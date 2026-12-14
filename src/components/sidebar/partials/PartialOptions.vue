<template>
  <div class="position-relative">
    <sidebar-layout-control>
      <label slot="label">{{ partialPickerLabel }}</label>

      <el-select
        slot="control"
        ref="selectControl"
        :value="pagePartialIdWithFallback"
        @change="setPagePartial($event)">
        <el-option
          v-for="item in partialsList"
          :key="item.value"
          :value="item.value"
          :label="item.label"
          :class="getPartialPickerOptionClasses(item)">
          <span>{{ item.label }}</span>
          <span v-if="item.isDefault && !showSelectItemPostDefault(item)">(default)</span>
          <span v-if="showSelectItemPostDefault(item)">(post default)</span>
          <colibri-pro-badge v-if="proItemOnFree(item)" />
        </el-option>
      </el-select>
    </sidebar-layout-control>
    <sidebar-layout-control>
      <note
        slot="control"
        :no-spacing="true"
        :title="null"
        :message="nrOfUsagesMessage"/>
    </sidebar-layout-control>

    <sidebar-layout-control/>
    <partial-management-pro-preview
      :type="type"
      :page-type-label="pageTypeLabel"
      :show-set-default="defaultPartialId != pagePartialId && !isSystemPage"
      usource="partial/new"/>


  </div>
</template>

<script>
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import _ from '@/common/utils/lodash';
import HButton from '@/components/controls/Button';
import PartialManagementProPreview from '@/components/sidebar/partials/PartialManagementProPreview';
import Note from '@/page-components/spacer/control/Note';
import SidebarButton from '@/components/controls/SidebarButton';
import Vue from 'vue';
import PartialListMixin from '@/components/sidebar/partials/mixins/partial-list';
import {
  DEFAULT_PARTIALS_BY_TYPE,
  PARTIALS_PAGE_TYPES_LABELS,
} from './partials';
import DisabledOverlay from '@/components/controls/free/DisabledOverlay';
import ColibriProBadge from '@/components/controls/ColibriProBadge';
import ProMixin from '@/common/mixins/pro-mixin';

export default {
  name: 'PartialOptions',
  components: {
    ColibriProBadge,
    DisabledOverlay,
    SidebarButton,
    Note,
    PartialManagementProPreview,
    HButton,
    SidebarLayoutControl,
    SelectControlOld,
  },
  mixins: [PartialListMixin, ProMixin],
  props: {
    type: {
      type: String,
      default: 'header',
    },
  },
  data() {
    return {
      currentPageId: null,
    };
  },
  computed: {
    partialPickerLabel() {
      const type = _.upperFirst(this.type);
      const pageType = this.pageTypeLabel;
      return `Page ${type} for ${pageType}`;
    },

    pageTypeLabel() {
      return PARTIALS_PAGE_TYPES_LABELS[this.pageDefaultMainType];
    },
    nrOfUsagesMessage() {
      let partialOtherPagesTimedUsed = this.pagePartialNrOfTimesUsed - 1;

      if (this.pagePartialIsFallback) {
        return `This is the default ${this.type} fallback from the Post pages`;
      }
      if (this.pagePartialIsDefault) {
        return `This is the default ${this.type} for the ${this.pageTypeLabel}`;
      }
      if (this.pagePartialIsDefaultForSomeCategory) {
        return `This ${
          this.type
        } is used as default for some other types of pages`;
      }
      if (partialOtherPagesTimedUsed > 0) {
        return `This ${
          this.type
        } is used by ${partialOtherPagesTimedUsed} other pages. Changes made to the ${
          this.type
        } and its contents will apply to all pages that use it`;
      } else {
        return `This ${
          this.type
        } is used in this page only. Changes made to the ${
          this.type
        } and its contents will apply only to this page.`;
      }
    },
    pagePartialNrOfTimesUsed() {
      return this.getPagesThatUsePartial(this.pagePartialIdWithFallback).length;
    },

    pagesPerPartial() {
      return _.get(
        this.$store.getters['partials/pagesPerPartial'],
        this.type,
        {},
      );
    },
  },
  created() {
    this.currentPageId = this.$wp.previewData('currentPageId', null);
  },
  methods: {
    getPartialPickerOptionClasses(item) {
      let classes = ['d-flex', 'justify-content-between', 'align-items-center'];
      return classes.concat(this.proItemOnFreeClass(item));
    },
    showSelectItemPostDefault(item) {
      return (
        this.pageDefaultIsFallback && item.value === this.postDefaultPartialId
      );
    },
    partialIsDefault(partial) {
      let defaultPartialAsPost = this.pagePartialIsFallback;
      let isPostDefaultPartial = this.isPostDefaultPartial(partial.value);
      return (
        partial.isDefault || (defaultPartialAsPost && isPostDefaultPartial)
      );
    },

    getPagesThatUsePartial(partialId) {
      return _.get(this.pagesPerPartial, partialId, []);
    },
  },
};
</script>

<style scoped>
.position-relative {
  position: relative;
}
</style>
