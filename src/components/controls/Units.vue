<template>
  <div class="h-row no-gutters">
    <div class="h-col">
      <a
        v-for="(unit, index) in items"
        :key="unit.value"
        :class="getUnitClasses(unit.value)"
        @click="handleUnitPicked(unit.value)">
        {{ unit.label }}
      </a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Units',
  props: {
    value: {
      type: String,
    },

    items: {
      type: Array,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    getUnitClasses(unitValue) {
      let classes = ['sidebar-unit'];

      if (unitValue === this.$props.value) {
        classes.push('is-selected');
      }

      return classes;
    },
    handleUnitPicked(value) {
      if (this.disabled) {
        return;
      }
      if (this.$props.value !== value) {
        this.$emit('change', value);
      }
    },
  },
};
</script>
<style scoped>
</style>
