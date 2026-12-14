import colibriConditionals from '@/common/utils/colibri-conditionals';
import { colibriDecompress } from '@/common/utils/compress';
import { prepareContentImport } from '@/common/node-structure/import';
import Vue from 'vue';
import {
  DEFAULT_PARTIALS_BY_TYPE,
  DEFAULT_PARTIALS_LABELS,
  PARTIALS_PAGE_TYPES_VALUES,
} from '@/components/sidebar/partials/partials';
import PartialsCommonMixin from './partials-common';
import _ from '@/common/utils/lodash';

export default {
  mixins: [PartialsCommonMixin],
  props: {
    type: {
      type: String,
      default: 'header',
    },
  },
  computed: {
    partialsByType() {
      return this.$store.getters['partials/byType'];
    },

    partialsById() {
      return this.$store.getters['partials/byId'];
    },

    activePagePartials() {
      return this.$store.getters['page/activePagePartials'];
    },
    pagePartial() {
      return this.activePagePartials[this.type];
    },
    pagePartialId() {
      return this.pagePartial.id;
    },
    pagePartialIdWithFallback() {
      return this.pagePartialId != -1
        ? this.pagePartial.id
        : this.defaultPartialIdWithFallback;
    },
    pagePartialIsFallback() {
      return this.pageDefaultIsFallback && this.pagePartialIsDefault;
    },
    pageDefaultIsFallback() {
      return this.defaultPartialId == -1;
    },
    pagePartialIsDefault() {
      return (
        this.pagePartialIdWithFallback === this.defaultPartialIdWithFallback
      );
    },
    partialsUsedInDefaults() {
      let partialsUsedInDefaults = [];
      _.each(this.partialsDefaults, (partialId, key) => {
        if (partialId != -1 && !partialsUsedInDefaults.includes(partialId)) {
          partialsUsedInDefaults.push(partialId);
        }
      });

      return partialsUsedInDefaults;
    },
    pagePartialIsDefaultForSomeCategory() {
      return this.partialsUsedInDefaults.includes(
        this.pagePartialIdWithFallback,
      );
    },
    partialsDefaults() {
      return _.cloneDeep(this.$store.getters['partials/defaults'][this.type]);
    },

    pageDefaultMainType() {
      if (this.$wp.isFrontPage()) {
        return PARTIALS_PAGE_TYPES_VALUES.FRONT_PAGE;
      } else if (this.$wp.isArchive()) {
        return PARTIALS_PAGE_TYPES_VALUES.ARCHIVE_POST;
      } else if (this.$wp.isWooArchive()) {
        return PARTIALS_PAGE_TYPES_VALUES.ARCHIVE_PRODUCT;
      } else if (this.$wp.isPage()) {
        return PARTIALS_PAGE_TYPES_VALUES.INNER_PAGE;
      } else if (this.$wp.isSearch() || this.$wp.is404()) {
        return PARTIALS_PAGE_TYPES_VALUES.POST_PAGE;
      } else if (this.$wp.isWooProduct()) {
        return PARTIALS_PAGE_TYPES_VALUES.PRODUCT;
      } else if (this.$wp.isPost()) {
        return PARTIALS_PAGE_TYPES_VALUES.POST_PAGE;
      }
    },

    pageDefaultTypes() {
      return this.$store.getters['page/defaultTypes'];
    },

    defaultPartialId() {
      return _.get(this.partialsDefaults, this.pageDefaultMainType);
    },
    defaultPartialIdWithFallback() {
      return this.defaultPartialId != -1
        ? this.defaultPartialId
        : this.postDefaultPartialId;
    },
    isSystemPage() {
      return this.currentPageId == '-1';
    },
    partials() {
      return this.partialsByType[this.type];
    },
    postDefaultPartialId() {
      return _.get(this.partialsDefaults, PARTIALS_PAGE_TYPES_VALUES.POST_PAGE);
    },
    partialsList() {
      console.error('this.partials', this.partials);
      return _.map(this.partials, partial => {
        let isDefault = this.defaultPartialIdWithFallback == partial.id;
        let label = this.getPartialLabel(partial);
        let isPro = this.pagePartialIdWithFallback !== partial.id;
        return {
          label,
          name: partial.name,
          value: partial.id,
          isDefault,
        };
      });
    },
  },
  methods: {
    isPostDefaultPartial(partialId) {
      return this.postDefaultPartialId === partialId;
    },
    getPartialLabel(partial) {
      let customLabel = _.get(DEFAULT_PARTIALS_LABELS, [
        this.type,
        partial.name,
      ]);

      return customLabel ? customLabel : partial.name;
    },
    setPartialToCurrentPage(newPartialId) {
      this.$store.dispatch('partials/SET_PARTIAL_TO_PAGE', {
        type: this.type,
        pageId: this.currentPageId,
        partialId: newPartialId,
      });
    },

    getPartialData(partialId) {
      if (partialId === -1) {
        partialId = this.postDefaultPartialId;
      }
      let partial = this.partialsById[partialId];
      let partialData = this.getPartialCurrentData(partialId);
      if (partialData) {
        partial.data = colibriDecompress(partialData);
      }
      return partial;
    },
    setPagePartial(partialId, { selectIt = true } = {}) {

      this.setPartialToCurrentPage(partialId);
      let partialData = this.getPartialData(partialId);
      let json = null;
      if (typeof partialData.data.json === 'string') {
        json = JSON.parse(partialData.data.json);
      } else {
        json = partialData.data.json;
      }
      if (json === null) {
        Vue.$app.sidebar.$notify({
          title: 'Error',
          message: 'Could not save the partial please try again later',
          type: 'error',
        });
        return;
      }

      let partialRules = _.get(json, 'rules', false);
      let partialNode = _.get(json, 'node', json);

      let update = { id: partialId, json: partialNode };

      if (partialRules) {
        let { node, rules } = prepareContentImport({
          node: partialNode,
          rules: partialRules,
        });

        _.merge(update, { context: { rules }, json: node });
      }

      if (partialData) {
        update['json'] = partialNode;
      }


      this.$store.dispatch('page/UPDATE_PARTIAL', {
        data: update,
        type: this.type,
      });
      if (this.isSystemPage) {
        this.setDefaultPartial(partialId, this.pageDefaultMainType);
      } else {
        this.$store.dispatch('page/ASSIGN_PARTIAL', {
          data: { id: partialId, type: this.type },
        });
      }
      if (selectIt) {
        this.$store.dispatch(
          'page/SET_SELECTED_NODE',
          this.$store.getters[`page/${this.type}RootId`],
        );
      }
    },
    setDefaultPartial(partialId, defaultFor) {
      let currentPartial = this.partialsList.find(
        partial => partial.value === partialId,
      );
      this.$store
        .dispatch('partials/UPDATE_DEFAULT', {
          type: this.type,
          key: defaultFor,
          id: partialId,
        })
        .then(data => {
          Vue.$app.sidebar.$notify({
            title: 'Success',
            message: `The "${currentPartial.label}" ${
              this.type
            } has been successfully set as default`,
            type: 'success',
          });
        });
    },
  },
};
