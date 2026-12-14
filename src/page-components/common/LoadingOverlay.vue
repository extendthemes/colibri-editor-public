<template>
  <div class="align-content-center align-items-center d-flex justify-content-center loading-overlay">
    <div>
      <span class="loader"/>
      <p class="msg">{{ msg }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoadingOverlay',
  props: {
    msg: {
      type: String,
      default: 'Loading shortcode ...',
    },
  },
};
</script>

<style lang="scss" scoped>
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.loading-overlay {
  position: absolute;
  z-index: 99999999;

  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.9);
  transition: opacity 0.2s;

  text-align: center;

  .msg {
    padding: 8px 16px;
    background: #32a8d9;
    color: #ffffff;
    border-radius: 8px;
    margin-top: 16px;
    font-size: 12px;
    font-family: $sidebar-font-family;
  }

  .loader {
    display: inline-block;
    border: 4px solid #e6e6e6;
    border-top: 4px solid #32a8d9;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    animation: spin 2s linear infinite;
  }
}
</style>
