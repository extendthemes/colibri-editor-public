<template>
  <note message="There are no properties available for this element."/>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import Note from '@/page-components/spacer/control/Note';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import _ from '@/common/utils/lodash';

export default {
  name: 'ContentMain',
  components: { SidebarLayoutControl, Note },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'layoutStrucutre',
    };
  },
  computed: {
    isSidebarVisible() {
      let sidebar = this.$store.getters['page/activePagePartials'].sidebar;

      if (sidebar) {
        let partialId = sidebar.id;
        return this.getSiteGlobal(
          `visible_partials.sidebar.${partialId}`,
          true,
        );
      }

      return true;
    },
  },
  methods: {
    setShowSidebar(value) {
      let sidebar = this.$store.getters['page/activePagePartials'].sidebar;

      if (sidebar) {
        let partialId = sidebar.id;
        this.setSiteGlobal(`visible_partials.sidebar.${partialId}`, value);

        let nodeId = _.get(sidebar, 'json.id', false);

        if (nodeId ) {
          this.setLocalProp('showSidebar', value, {
            nodeId,
          });
        }
      }
    },
  },
};
</script>

<style scoped>
</style>
