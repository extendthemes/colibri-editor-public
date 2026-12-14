<template>
  <i :class="[prefix, iconName, 'h-icon-font']"/>
</template>

<script>
export default {
  name: 'FontIconWithClassAndPrefix',
  props: {
    prefix: {
      type: String,
      required: true,
    },
    iconId: {
      type: String,
      required: true,
    },
  },
  computed: {
    iconName() {
      return `${this.$props.prefix}-${this.$props.iconId}`;
    },
  },
};
</script>
