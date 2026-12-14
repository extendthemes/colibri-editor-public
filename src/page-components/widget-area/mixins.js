import _ from '@/common/utils/lodash';

let selectWidgetMixin = {
  methods: {
    selectWidget(name) {
      let child = _.find(this.model.children, { name });

      if (child) {
        this.$store.dispatch('page/SET_SELECTED_NODE', child.id);
      }
    },
  },
};

let getAreaMergedStyle = {
  methods: {
    getAreaMergedStyle(prop, options = {}) {
      options = _.extend(
        {
          areaStyledComponent: '',
          localStyledComponent: '',
          state: '',
          object: true,
        },
        options,
      );
      let localStyle = this.getStyle(
        prop,
        {},
        { styledComponent: options.localStyledComponent, state: options.state },
      );
      let parentStyle = this.getStyle(
        prop,
        {},
        {
          nodeId: this.model.parentId,
          styledComponent: options.areaStyledComponent,
          state: options.state,
        },
      );
      if (options.object) {
        return _.merge({}, parentStyle, localStyle);
      } else {
        return _.merge({}, { value: parentStyle }, { value: localStyle }).value;
      }
    },
  },
};

export { selectWidgetMixin, getAreaMergedStyle };
