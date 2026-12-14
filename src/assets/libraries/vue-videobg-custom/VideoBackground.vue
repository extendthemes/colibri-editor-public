<template>
  <section
    :style="imageStyle"
    class="VideoBg">
    <video
      ref="video"
      v-bind="videoAttributes"
      muted>
      <source
        v-for="source in videoSources"
        :src="source"
        :type="getMediaType(source)" :key="source">
    </video>
    <div class="VideoBg__content">
      <slot/>background-layer
    </div>
  </section>
</template>


<script>
export default {
    props: {
        sources: {
            type: Array,
            required: true
        },
        img: {
            type: String
        },
        attributes: {
            type: Array,
            default: function() {
                return [];
            }
        }
    },

    data() {
        return {
            videoRatio: null
        };
    },

    computed: {
        videoSources() {
            return this.sources;
        },

        imageStyle() {
            return {
                backgroundImage: `url(${this.img})`,
                height: `100%`
            };
        },
        videoAttributes() {
            let attributes = {};
            this.attributes.forEach(attribute => {
                attributes[attribute] = true;
            });

            return attributes;
        }
    },

    mounted() {
        this.setImageUrl();
        this.setContainerHeight();

        if (this.videoCanPlay()) {
            this.$refs.video.oncanplay = () => {
                if (!this.$refs.video) return;

                this.videoRatio =
                    this.$refs.video.videoWidth / this.$refs.video.videoHeight;
                this.setVideoSize();
                this.$refs.video.style.visibility = 'visible';
            };
        }

        window.addEventListener('resize', this.resize);
    },

    beforeDestroy() {
        window.removeEventListener('resize', this.resize);
    },

    methods: {
        resize() {
            this.setContainerHeight();

            if (this.videoCanPlay()) {
                this.setVideoSize();
            }
        },

        videoCanPlay() {
            return !!this.$refs.video.canPlayType;
        },

        setImageUrl() {},

        setContainerHeight() {},

        setVideoSize() {
            var width,
                height,
                containerRatio = this.$el.offsetWidth / this.$el.offsetHeight;

            if (containerRatio > this.videoRatio) {
                width = this.$el.offsetWidth;
            } else {
                height = this.$el.offsetHeight;
            }

            this.$refs.video.style.width = width ? `${width}px` : 'auto';
            this.$refs.video.style.height = height ? `${height}px` : 'auto';
        },

        getMediaType(src) {
            return 'video/' + src.split('.').pop();
        }
    }
};
</script>


<style>
.VideoBg {
    position: relative;
    background-size: cover;
    background-position: center;
    overflow: hidden;
}

.VideoBg video {
    position: absolute;
    top: 50%;
    left: 50%;
    visibility: hidden;
    transform: translate(-50%, -50%);
}

.VideoBg__content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    /* height: 100%; */
}
</style>
