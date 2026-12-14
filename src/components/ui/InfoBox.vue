<template>
  <div class="block-message">
    <label class="label-title"> <slot name="title"/></label>
    <label class="label-message">
      <slot/>
    </label>
  </div>
</template>

<script>
export default {
  name: 'InfoBox',
};
</script>

<style scoped>
.block-message {
  border-radius: 3px;
  background-color: rgba(3, 169, 244, 0.05);
  border: solid 1px rgba(3, 169, 244, 0.1);
  margin-bottom: 20px;
}

.label-title {
  font-family: $sidebar-font-family;
  font-size: 14px;
  font-weight: 500;
  color: #4a4a4a;
  padding-top: 15px;
  padding-left: 10px;
  padding-bottom: 10px;
  padding-right: 10px;
  display: block;
}
.label-message {
  font-family: $sidebar-font-family;
  font-size: 12px;
  color: #4a4a4a;
  padding-left: 10px;
  padding-bottom: 15px;
  padding-right: 10px;
  display: block;
}
</style>
