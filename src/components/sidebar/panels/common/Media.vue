<template>
  <div class="medias">
    <a
      v-for="media in medias"
      :class="mediaClasses(media)"
      :key="media.id"
      @click="selectMedia(media.id)">
      <i class="material-icons media-link-icon">{{ media.icon }}</i>
    </a>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';

export default {
  name: 'MediaSelector',
  data() {
    return {};
  },

  computed: {
    expandMedias() {
      return this.$store.getters['ui/expandMedias'];
    },

    selectedMedia() {
      return this.$store.getters['ui/selectedMedia'];
    },

    medias() {
      let medias = this.$store.getters['medias'];
      return medias;
    },
  },

  methods: {
    selectMedia(media) {
      this.$store.dispatch('ui/selectedMedia', media);
      if (!this.expandMedias) {
        this.$store.dispatch('ui/expandMedias', true);
      }
    },

    mediaClasses(media) {
      return [
        ['media-link', 'align-items-center', 'justify-content-around'],
        {
          'media-link-active': this.selectedMedia == media.id,
          'd-inline-flex': media.show || this.expandMedias,
          'd-none': !media.show || this.expandMedias,
        },
      ];
    },
  },
};
</script>

<style scoped>

.media-link {
  background-color: #e3effd;
  border-radius: 100%;
  height: 25px;
  width: 25px;
  margin-right: 5px;
  cursor: pointer;
  user-select: none;
}

.media-link-active {
  background-color: #c0ccda;
}

.media-link-icon {
  font-size: 10px;
}
</style>
