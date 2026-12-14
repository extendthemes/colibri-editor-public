<template>
  <div
    class="d-flex flex-column justify-content-center align-items-center">
    <span class="template-section-title">Select your structure</span>
    <template-section-picker @change="$emit('change', $event)"/>
    <span
      class="template-sections-close-button"
      @click="$emit('close', null)">&times</span>
  </div>
</template>

<script>
import TemplateSectionPicker from '@/components/controls/TemplateSectionPicker';
import _ from '@/common/utils/lodash';

export default {
  name: 'TemplateSectionsPanel',
  components: { TemplateSectionPicker },
  methods: {
    handleSectionPicked(sectionData) {
      this.$store.dispatch('page/ADD_NODE', _.cloneDeep(sectionData));
      this.$emit('close', null);
    },
  },
};
</script>

<style scoped>
.template-sections-close-button {
  position: absolute;
  right: 20px;
  top: 20px;
  font-size: 34px;
  color: #d5dadf;
  cursor: pointer;
}
.template-sections-close-button:hover {
  color: #6d7882;
}
.template-section-title {
  font-size: 18px;
  font-weight: 600;
  font-family: "Open Sans";
  line-height: normal;
  text-transform: none;
  color: rgb(70, 112, 127);
  letter-spacing: 0;
  font-style: normal;
}
</style>
