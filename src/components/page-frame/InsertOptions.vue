<template>
  <div 
    class="insert-options-container" >
    <div class="d-flex justify-content-center add-content flex-column insert-options-class">
      <div
        v-show="!showTemplateSections"
        class="d-flex flex-row justify-content-center">
        <el-button
          type="primary"
          class="h-insert-button"
          @click="addBlankSection">Add Blank Block
        </el-button>
        <el-button
          type="primary"
          class="h-insert-button"
          @click="showPredefinedPanel">Add Predefined Block
        </el-button>
      </div>
      <template-sections-panel
        v-show="showTemplateSections"
        @change="handleSectionPicked"
        @close="showTemplateSections = false"/>
    </div>
  </div>
</template>
<script>
import _ from '@/common/utils/lodash';
import TemplateSectionsPanel from './TemplateSectionsPanel';
import { AddSectionsUtilsMixin } from '@/page-components/section/mixins/add-sections-utils';
import { AddPanelMixin } from '@/components/sidebar/add-panel/config';
import ShowAreaSectionsMixin from '@/components/sidebar/add-panel/mixins/show-area-section';

export default {
  name: 'AddSection',
  components: {
    TemplateSectionsPanel,
  },
  mixins: [AddSectionsUtilsMixin, AddPanelMixin, ShowAreaSectionsMixin],
  data() {
    return {
      showTemplateSections: false,
    };
  },
  computed: {
    sectionsListStyle() {
      return {
        height: '300px',
        'overflow-y': 'scroll',
        'overflow-x': 'hidden',
      };
    },
  },

  methods: {
    addBlankSection() {
      this.showTemplateSections = true;
    },
    showPredefinedPanel() {
      this.showAreaSections('content');
    },
    handleSectionPicked(sectionData) {
      this.showTemplateSections = false;

      let parentId = this.$mainStore.getters['page/contentRootId'];

      let promise = this.$store.dispatch(
        'page/ADD_NODE',
        _.extend(_.cloneDeep(sectionData), {
          parentId,
        }),
      );

      promise.then(added => {
        this.alternateSectionBg(added[0]);
        this.$styleManager.updateRulesNow();
      });
    },
  },
};
</script>

<style scoped lang="scss">
.add-content {
  border: 2px dotted #31b1df;
  margin: 60px 10%;
  padding: 40px 0;
}
.insert-options-class {
  position: relative;
  font-family: $sidebar-font-family;
  background-color: white;
}

.h-insert-button {
  font-family: $sidebar-font-family;
  background-color: $layout-color;
  border-color: $theme-controls-primary-color-hover;
  font-size: 13px;
  font-weight: normal;
}
.insert-options-container {
  background-color: #ededed;
}
.h-insert-button span {
  display: inline-block;
}

@media (max-width: 480px) {
  .h-insert-button {
    padding-left: 10px;
    padding-right: 10px;
  }
}
</style>
