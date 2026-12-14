import rowConfig from '@/page-components/row/index';
import verticalAlignConfig from '@/common/node-structure/props/vertical-align';
import columnWidthConfig from '@/page-components/column/styles/column-width';
import { isEmptyMirror } from '@/page-components/mirror/utils';
import _ from '@/common/utils/lodash';
import { getMediaPath } from '@/page-components/body/utils';

const ColumnMixin = {
  computed: {
    allSiblingsAreEmpty() {
      let hasChildren = false;
      _.each(this.parentModel.children, child => {
        let children = _.get(child, 'children', []);
        if (children.length) {
          hasChildren = true;
          return false;
        }
      });
      return !hasChildren;
    },
    vSpaceDynamicStyle() {
      let space = this.getPropByMedia('layout.vSpace', {});
      let obj = {};
      _.each(space, (mediaSpace, media) => {
        if (!_.isUndefined(mediaSpace.value)) {
          obj[media] = { marginBottom: mediaSpace.value + 'px' };
        } else {
          obj[media] = {};
        }
      });
      return obj;
    },
    dynamicStyles() {
      return {
        'v-space': this.vSpaceDynamicStyle,
      };
    },
    outerExtraClasses() {
      return [];
    },
    outerClasses() {
      let classes = ['h-column', 'h-column-container', 'd-flex'];

      classes = classes.concat(
        this.getLayoutClasses(),
        this.rootVerticalAlignClasses,
        this.outerExtraClasses,
      );

      let hide = this.getLocalProp('stickyHide');
      if (hide) {
        classes.push('h-hide-' + hide);
      }
      return classes;
    },

    isEmpty() {
      let children = _.get(this.model, 'children', []);
      return (
        !children.length ||
        (children.length == 1 &&
          children[0].name == 'hop-mirror' &&
          isEmptyMirror(children[0]))
      );
    },

    showEmptyElement() {
      return this.isEmpty && !this.isPreview && !this.disabledUi;
    },

    equalWidth() {
      let parentModelId = this.parentModel.id;
      let equalWidth = this.getProp(
        'layout.equalWidth',
        rowConfig.defaultValue.layout.equalWidth,
        {
          nodeId: parentModelId,
        },
      );
      return equalWidth;
    },

    gridDataByMedia() {
      let parentModelId = this.parentModel.id;
      let gridByMedia = this.getPropByMedia('layout', undefined, {
        nodeId: parentModelId,
      });
      return gridByMedia;
    },

    rowOptions() {
      if (this.model) {
        return {
          nodeId: this.model.parentId,
        };
      }
    },

    innerClasses() {
      let classes = ['d-flex', 'h-flex-basis', this.b('inner')];
      if (this.isEmpty && !this.disabledUi) {
        classes.push('h-ui-empty-state-container');
      }

      classes.push(this.getHorizontalColumnInnerGap());
      classes.push(this.getVerticalColumnInnerGap());
      classes = classes.concat(this.featuredImgBgClasses);
      return classes;
    },

    rootVerticalAlignClasses() {
      let parentModelId = this.parentModel.id;

      let rowStretchByMedia = this.getPropByMedia(
        `layout.equalHeight`,
        undefined,
        {
          nodeId: parentModelId,
        },
      );

      let rowVerticalAlignByMedia = this.getPropByMedia(
        `layout.verticalAlign`,
        undefined,
        {
          nodeId: parentModelId,
        },
      );

      let alignByMedia = {};
      _.each(rowStretchByMedia, (stretch, media) => {
        if (!stretch) {
          alignByMedia[media] = rowVerticalAlignByMedia[media];
        }
      });

      let verticalAlignClasses = verticalAlignConfig.computeVerticalAlignClasses(
        alignByMedia,
        { self: true },
      );

      return verticalAlignClasses;
    },

    wrapperClasses() {
      var classes = ['h-column__content', 'h-column__v-align'];
      classes = classes.concat(this.columnContentFlexBasis);
      if (!this.isEmpty) {
        classes = classes.concat(this.getVerticalAlignClasses());
      }
      return classes;
    },
    columnWidthType() {
      const COLUMN_WIDTH_TYPES = columnWidthConfig.ColumnWidthTypes;
      if (this.equalWidth) {
        return COLUMN_WIDTH_TYPES.EQUAL_WIDTH_COLUMNS;
      }
      let columnWidthType = this.getStyle(
        'columnWidth.type',
        {},
        { styledComponent: 'outer', local: true },
      );

      return columnWidthType;
    },
    columnContentFlexBasis() {
      const COLUMN_WIDTH_TYPES = columnWidthConfig.ColumnWidthTypes;
      switch (this.columnWidthType) {
        case COLUMN_WIDTH_TYPES.FIT_TO_CONTENT:
          return 'flex-basis-auto';
        default:
          return 'flex-basis-100';
      }
    },
  },
  methods: {
    complyStyleOnCreated() {
      if (this.isPreview) {
        return;
      }
      if (this.equalWidth) {
        _.each(['', 'hover'], stateName => {
          let columnWidthByMedia = this.getStyleByMedia(
            'columnWidth',
            {},
            {
              styledComponent: 'outer',
              local: true,
              state: stateName,
              fromRoot: true,
            },
          );
          _.each(columnWidthByMedia, (value, mediaId) => {
            if (!_.isEmpty(value)) {

              this.setLocalStyle('columnWidth', '', {
                unset: true,
                styledComponent: 'outer',
                state: stateName,
                media: mediaId,
              });
            }
          });
        });
      }
    },
    generateGridClasses() {
      let classes = [];
      let mediasById = this.mediasById;
      _.each(this.gridDataByMedia, (gridData, media) => {
        if (gridData) {
          let itemsPerRow = gridData.itemsPerRow;
          let gridPrefix = _.get(mediasById[media], 'gridPrefix', false);
          let maxNumberOfColumns = 12;
          let gridNumber = maxNumberOfColumns / itemsPerRow;

          let gridPrefixString = gridPrefix ? `-${gridPrefix}` : '';
          classes.push(`h-col${gridPrefixString}-${gridNumber}`);
        }
      });
      return classes;
    },

    generateColumnsClasses() {
      let classes = [];
      classes = classes.concat(this.getColumnWidthClasses());
      return classes;
    },

    getColumnWidthClasses() {
      if (!this.canUseHtml) {
        return ['h-col-none'];
      }
      let columnWidthByMedia = this.getStyleByMedia(
        'columnWidth',
        {},
        { styledComponent: 'outer', local: true },
      );
      let classes = columnWidthConfig.computeColumnWidthClasses(
        columnWidthByMedia,
      );

      return classes;
    },

    getLayoutClasses() {
      let equalWidth = this.equalWidth;
      let layoutClasses = {};

      if (equalWidth) {
        layoutClasses = this.generateGridClasses();
      } else {
        layoutClasses = this.generateColumnsClasses();
      }

      return layoutClasses;
    },

    getVerticalAlignClasses({ self = true, flexDirection = 'row' } = {}) {
      let alignByMedia = this.getPropByMedia('verticalAlign');

      let verticalAlignClasses = verticalAlignConfig.computeVerticalAlignClasses(
        alignByMedia,
        { self, flexDirection },
      );

      return verticalAlignClasses;
    },

    getHorizontalColumnInnerGap() {
      let rowGapByMedia = this.getPropByMedia(
        `layout.horizontalInnerGap`,
        {},
        this.rowOptions,
      );

      let columnGapByMedia = this.getPropByMedia(`layout.horizontalInnerGap`);

      columnGapByMedia = _.omitBy(columnGapByMedia, _.isNil);


      let gapByMedia = _.merge({}, rowGapByMedia, columnGapByMedia);


      let columnGapClasses = rowConfig.computeHorizontalColumnsInnerGapClasses(
        gapByMedia,
      );

      return columnGapClasses;
    },
    getVerticalColumnInnerGap() {
      let rowGapByMedia = this.getPropByMedia(
        `layout.verticalInnerGap`,
        {},
        this.rowOptions,
      );
      let columnGapByMedia = this.getPropByMedia(`layout.verticalInnerGap`);
      columnGapByMedia = _.omitBy(columnGapByMedia, _.isNil);

      let gapByMedia = _.merge({}, rowGapByMedia, columnGapByMedia);

      let columnGapClasses = rowConfig.computeVerticalColumnsInnerGapClasses(
        gapByMedia,
      );

      return columnGapClasses;
    },
  },
};

export { ColumnMixin };
