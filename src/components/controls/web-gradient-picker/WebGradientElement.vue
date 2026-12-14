<template>
  <div
    :class="itemClasses"
    @click="handleGradientPicked">
    <div
      :style="gradientPreviewStyle"
      class="web-gradient-preview"/>
    <div class="web-gradient-name">{{ gradientName }}</div>
  </div>
</template>
<script>
export default {
  name: 'WebGradientElement',
  props: {
    gradientName: {},

    gradientConfig: {},
  },
  computed: {
    itemClasses() {
      let classes = [
        'web-gradient-element-container',
        'element-card',
        'd-inline-flex',
        'flex-column',
      ];
      return classes;
    },
    gradientValue() {
      let gradientConfig = this.gradientConfig;
      let colors = gradientConfig.colors
        .map(color => `${color.color} ${color.position}`)
        .join(',');

      let gradient = `linear-gradient(${gradientConfig.angle}deg, ${colors})`;
      return gradient;
    },
    gradientPreviewStyle() {
      return {
        'background-image': this.gradientValue,
      };
    },
  },
  methods: {
    handleGradientPicked($event) {
      this.$emit('change', this.formatGradientDataForEmit());
    },

    formatGradientDataForEmit() {
      let gradientConfig = this.gradientConfig;
      let steps = gradientConfig.colors.map(config => {
        return {
          color: config.color,
          position: config.position.replace('%', ''),
        };
      });
      let gradientData = {
        angle: this.gradientConfig.angle,
        steps,
      };

      return gradientData;
    },
  },
};
</script>

<style lang="scss" >
.web-gradient-element-container {
  width: 140px;
  height: 80px;
  position: relative;
  display: inline-block;
  margin: 5px;
  cursor: pointer;

  .colibri-pro-item__badge {
    top: 20% !important;
  }

  &:hover {
    box-shadow: 0 0 11px rgba(33, 33, 33, 0.8);
  }
}

.web-gradient-preview {
  width: 100%;
  height: calc(100% - 18px);
}

.web-gradient-name {
  background-color: black;
  color: white;
  text-align: center;
  width: 100%;
  line-height: 1.5em;
  font-size: 12px;
}
</style>
