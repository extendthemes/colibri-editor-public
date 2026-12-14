import { ELEMENTS } from '@/page-components/components-list';
import _ from '@/common/utils/lodash';

export default {
  computed: {
    showHeroSettings() {
      if (!this.isInnerPage) {
        return true;
      }
      return !this.heroHasPageTitle();
    },

    isInnerPage() {
      let activePagePartials = this.$store.getters['page/activePagePartials'];
      let headerId = _.get(activePagePartials, 'header.id', false);
      let partialsById = this.$store.getters['partials/byId'];
      let frontPageHeader = _.find(partialsById, { name: 'header_front_page' });
      return headerId != _.get(frontPageHeader, 'id', false);
    },
  },
  methods: {
    heroHasPageTitle() {
      let rows = this.rows;
      let heroHasPagetTitle = false;
      rows.forEach(row => {
        let columns = _.get(row, 'children', []);
        if (heroHasPagetTitle) {
          return;
        }
        columns.forEach(column => {
          if (heroHasPagetTitle) {
            return;
          }
          let columnElements = _.get(column, 'children', []);
          let elementFound = columnElements.some(element => {
            return _.get(element, 'name') === ELEMENTS.PAGE_TITLE;
          });

          heroHasPagetTitle = heroHasPagetTitle || elementFound;
        });
      });

      return heroHasPagetTitle;
    },
  },
};
