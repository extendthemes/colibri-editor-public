<template>
  <note :message="message"/>
</template>

<script>
import Note from '@/page-components/spacer/control/Note';
export default {
  name: 'EmptyPanel',
  components: { Note },
  props: {
    message: {
      type: String,
      default: 'There are no styling properties available for this element.',
    },
  },
};
</script>

<style scoped>
</style>
