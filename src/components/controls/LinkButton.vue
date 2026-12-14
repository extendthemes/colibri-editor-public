<template>
  <a
    class="sidebar-link-button"
    @click="$emit('click', $event)">
    <slot/>
  </a>
</template>

<script>
export default {
  name: 'LinkButton',
};
</script>
