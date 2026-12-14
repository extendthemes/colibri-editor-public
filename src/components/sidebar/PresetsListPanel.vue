<script>
import SidebarListBasePanel from '@/components/sidebar/SidebarListBasePanel';
import { applyPreset } from '@/common/node-structure/presets';
import { getNodeById } from '@/store/utils';

export default {
  name: 'SidebarPresetsList',
  extends: SidebarListBasePanel,
  computed: {
    storeKey() {
      return 'ui/showPresetsPanel';
    },
    title() {
      return 'Presets';
    },
    itemType() {
      return 'preset';
    },
    notItemsTitle() {
      return 'No preset found';
    },
    items() {
      return this.initData.items;
    },
  },
  methods: {
    onItemClick(item) {
      if (this.proItemOnFree(item)) {
        const node = _.get(this.$refs, `[${item.id}][0]`);
        this.proItemOpenPopup(node, true, {
          usource : `presets/apply/${item.id}`
        });
      } else {
        this.applyPreset(item);
      }
    },
    applyPreset(presetObj) {
      let preset = JSON.parse(presetObj.value);
      applyPreset(getNodeById(this.initData.selectionId), preset);
    },
  },
};
</script>

<style scoped>
</style>
