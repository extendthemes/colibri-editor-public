<template>
  <div
    :style="blockStyle"
    class="block-message">
    <label
      class="label-title"
      v-html="message"/>
    <sidebar-button
      class="upgrade-to-pro"
      :round="false"
      color="orange"
      @click="upgradeToPro">{{ $t('pro.upgrade.label') }}</sidebar-button>
  </div>
</template>

<script>
import SidebarButton from '@/components/controls/SidebarButton';
import { ProLinkMixin } from '@/common/mixins/pro-link';
export default {
  name: 'AvailableInPro',
  components: { SidebarButton },
  mixins:[ProLinkMixin],
  props: {
    include: Array,
    default() {
      return [];
    },
    title: String,
    msgid: String
  },
  computed: {
    blockStyle() {
      return {
        marginBottom: '20px',
        marginTop: '20px',
      };
    },
    message() {
      let msg =
        this.$slots.title ||
        this.title ||
        this.$t(this.msgid ? this.msgid : 'pro.infobox.default');
      let props = this.include ? this.include.join(', ') : '';
      msg = msg.replace('{{props}}', props);
      msg = msg.replace(/\[pro-link\]([\w]+)\[\/pro-link\]/, '');
      return msg;
    },
  },
  methods: {
    upgradeToPro($event) {
      window.open(this.decorateProLink(this.$t('pro.link')), '_blank');
    },
  },
};
</script>

<style lang="scss" scoped>
.block-message {
  text-align: center;
  border-radius: 3px;
  background-color: rgba(3, 169, 244, 0.05);
  border: solid 1px rgba(3, 169, 244, 0.1);
  padding: 10px;
  line-height: 1.5;
}

.label-title {
  font-family: $sidebar-font-family;
  font-size: 14px;
  font-weight: 500;
  color: #4a4a4a;
  display: block;
  text-align: center;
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

.upgrade-to-pro {
  margin-left: auto;
  margin-right: auto;
  margin-top: 5px;
  padding-top: 5px;
  padding-bottom: 5px;
}
</style>
