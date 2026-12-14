<template>
  <div class="note-container d-flex align-items-center">
    <slot/>
  </div>
</template>

<script>
export default {
  name: 'UnlinkNote',
};
</script>
<style scoped>
.note-container {
  padding-left: 10px;
  padding-right: 10px;
  margin-bottom: 20px;
  width: 100%;
  height: 40px;
  border-radius: 3px;
  background-color: rgba(3, 169, 244, 0.05);
}
</style>
