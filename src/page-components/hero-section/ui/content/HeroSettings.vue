<template>
  <div>
    <sidebar-layout-control :use-separator="heroLayoutSeparator">
      <label slot="label">Hero layout</label>
      <select-with-icon
        slot="control"
        :items="heroTypeItems"
        :value="layoutType"
        @change="handleChangeLayoutType"/>
    </sidebar-layout-control>
    <sidebar-layout-control
      v-if="mediaNode"
      :use-separator="true">
      <label slot="label">Media type</label>
      <select-control-old
        slot="control"
        :items="mediaTypeItems"
        :value="heroMediaValue"
        @change="handleChangeMediaValue"/>
    </sidebar-layout-control>
  </div>
</template>
<script>
import BasePanel from '@/components/sidebar/panels/BasePanel';
import { properties } from '@/page-components/hero-section';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import _ from '@/common/utils/lodash';
import columnWidth from '@/page-components/column/styles/column-width';
import {
  getColumnData,
  defaultTextColumnContent,
} from '@/page-components/hero-section/data/default-content';
import { defaultNodeStructure } from '@/common/node-structure';
import SelectWithIcon from '@/components/controls/SelectWithIcon';
import { isProMoreOptionsItem } from '@/common/utils';
import { insertElement } from '@/store/utils';

const COLUMN_PROPS = properties.COLUMN_PROPS;
const COLUMN_TYPE_VALUES = COLUMN_PROPS.internal.heroSection.type.VALUES;

const COLUMN_WIDTH_TYPES_VALUES = columnWidth.ColumnWidthTypes;
const PROPS = properties.PROPS;
const LAYOUT_VALUES = PROPS.heroSection.layout.VALUES;
const MEDIA_TYPE_VALUES = PROPS.heroSection.mediaType.VALUES;

const MEDIA_COLUMN_BASE = {
  name: 'hop-column',
  children: [{ name: 'hop-image' }],
};
const MEDIA_COLUMN_TOP_BOTTOM = {
  ...MEDIA_COLUMN_BASE,
  ...getColumnData({
    heroType: COLUMN_TYPE_VALUES.MEDIA,
    columnWidthAsPercentage: 80,
  }),
};
const MEDIA_COLUMN_LEFT_RIGHT = {
  ...MEDIA_COLUMN_BASE,
  ...getColumnData({
    heroType: COLUMN_TYPE_VALUES.MEDIA,
    columnWidthAsPercentage: 100,
  }),
};
const TEXT_COLUMN = {
  name: 'hop-column',
  ...getColumnData({ heroType: COLUMN_TYPE_VALUES.TEXT }),
  children: defaultTextColumnContent,
};

const IMAGE_ELEMENT = {
  name: 'hop-image',
};

const COLUMN_SIZES_BY_MEDIA = {
  ONE_PER_ROW: {
    desktop: { value: 80, unit: '%' },
    tablet: { value: 80, unit: '%' },
    mobile: { value: 100, unit: '%' },
  },
  TWO_PER_ROW: {
    desktop: { value: 50, unit: '%' },
    tablet: { value: 80, unit: '%' },
    mobile: { value: 100, unit: '%' },
  },
};
export default {
  name: 'HeroSettings',
  components: { SelectWithIcon, SelectControlOld, SidebarLayoutControl },
  extends: BasePanel,
  data() {
    return {
      PROPS_CONFIG: properties.PROPS,
      columnTypePath: 'internal.heroSection.type',
    };
  },
  computed: {
    heroLayoutSeparator() {
      if (this.mediaNode) {
        return false;
      }
      return true;
    },
    heroTypeItems() {
      const LAYOUT_DATA = this.PROPS_CONFIG.heroSection.layout;
      let options = _.cloneDeep(LAYOUT_DATA.OPTIONS);
      const VALUES = LAYOUT_DATA.VALUES;
      if (this.layoutType !== VALUES.CUSTOM) {
        options = options.filter(option => option.value !== VALUES.CUSTOM);
      }
      return options.filter(item => {
        if (isProMoreOptionsItem(item)) {
          return true;
        }
        return _.get(item.visibilityByMedia, this.selectedMedia);
      });
    },
    mediaTypeItems() {
      const MEDIA_DATA = this.PROPS_CONFIG.heroSection.mediaType;
      let options = _.cloneDeep(MEDIA_DATA.OPTIONS);
      const VALUES = MEDIA_DATA.VALUES;
      if (this.heroMediaValue !== VALUES.CUSTOM) {
        options = options.filter(option => option.value !== VALUES.CUSTOM);
      }

      return options;
    },

    layoutType() {
      if (this.isCustomLayout) {
        return LAYOUT_VALUES.CUSTOM;
      }
      if (this.textNode && !this.mediaNode) {
        return LAYOUT_VALUES.TEXT_ONLY;
      }

      if (!this.textNode || !this.mediaNode) {
        return LAYOUT_VALUES.CUSTOM;
      }

      if (!this.columnsAreOnTheSameRow) {
        if (this.textNodeIsFirst) {
          return LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW;
        } else {
          return LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE;
        }
      }

      if (this.columnsAreOnTheSameRow) {
        if (this.textNodeIsFirst) {
          return LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT;
        } else {
          return LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT;
        }
      }
    },
    columnsAreOnTheSameRow() {
      const textWidth = this.getColumnWidth(_.get(this.textNode, 'id'));

      const mediaNodeId = this.mediaNodeId;
      if (!mediaNodeId) {
        return true;
      }

      const mediaWidth = this.getColumnWidth(mediaNodeId);
      if (!textWidth || !mediaWidth) {
        return false;
      }

      const rowWidthPercentage = 100;
      return Number(mediaWidth) + Number(textWidth) <= rowWidthPercentage;
    },
    row() {
      let rows = this.model.children;
      let textNodeRowId = _.get(this.textNode, 'parentId', null);
      let mediaNodeRowId = _.get(this.mediaNode, 'parentId', null);
      let activeRow = null;

      if (textNodeRowId) {
        activeRow = this.allNodesById[textNodeRowId];
      }
      if (!activeRow && mediaNodeRowId) {
        activeRow = this.allNodesById[mediaNodeRowId];
      }
      if (!activeRow) {
        activeRow = rows[0];
      }

      return activeRow;
    },
    rowId() {
      return this.row.id;
    },
    rowChildren() {
      return this.row.children ? this.row.children : [];
    },
    textNode() {
      let textNode = null;
      const findTextNode = node => {
        let getOptions = { nodeId: node.id };
        if (
          this.getLocalProp(this.columnTypePath, '', getOptions) ===
          COLUMN_TYPE_VALUES.TEXT
        ) {
          textNode = node;
        }
      };
      if (this.isCustomLayout) {
        this.model.children.forEach(row => {
          row.children.forEach(findTextNode);
        });
      } else {
        let row = this.model.children[0];
        row.children.forEach(findTextNode);
      }

      return _.cloneDeep(textNode);
    },
    textNodeId() {
      return _.get(this.textNode, 'id');
    },
    textNodeIsFirst() {
      let node = this.rowChildren[0];
      let getOptions = { nodeId: node.id };
      if (
        this.getLocalProp(this.columnTypePath, '', getOptions) ===
        COLUMN_TYPE_VALUES.TEXT
      ) {
        return true;
      }
      return false;
    },
    mediaNode() {
      let mediaNode = null;
      let findMediaNode = node => {
        let getOptions = { nodeId: node.id };

        if (
          this.getLocalProp(this.columnTypePath, '', getOptions) ===
          COLUMN_TYPE_VALUES.MEDIA
        ) {
          mediaNode = node;
        }
      };
      if (this.isCustomLayout) {
        this.model.children.forEach(row => {
          row.children.forEach(findMediaNode);
        });
      } else {
        let row = this.model.children[0];
        row.children.forEach(findMediaNode);
      }

      return _.cloneDeep(mediaNode);
    },
    mediaNodeId() {
      return _.get(this.mediaNode, 'id');
    },
    isCustomLayout() {
      if (this.model.children.length !== 1) {
        return true;
      }
      let row = this.model.children[0];
      let extraColumns = false;
      row.children.forEach(node => {
        let getOptions = { nodeId: node.id };
        let heroColumnType = this.getLocalProp(
          this.columnTypePath,
          null,
          getOptions,
        );
        if (!heroColumnType) {
          extraColumns = true;
        }
      });

      if (extraColumns) {
        return true;
      }

      return false;
    },
    heroMediaValue() {
      if (this.mediaNode.children.length !== 1) {
        return MEDIA_TYPE_VALUES.CUSTOM;
      }

      let mediaNodeChild = this.mediaNode.children[0];
      switch (mediaNodeChild.name) {
        case 'hop-image':
          return MEDIA_TYPE_VALUES.IMAGE;
        case 'hop-video':
          return MEDIA_TYPE_VALUES.VIDEO;
        case 'hop-multiple-image':
          return MEDIA_TYPE_VALUES.IMAGE_SET;
        default:
          return MEDIA_TYPE_VALUES.CUSTOM;
      }
    },
    allNodesById() {
      return this.$store.getters['page/allNodesById'];
    },
  },
  methods: {
    setOneColumnPerRowWidth(storeOptions) {
      this.setColumnWidth(COLUMN_SIZES_BY_MEDIA.ONE_PER_ROW, storeOptions);
    },
    setTwoColumnsPerRowWidth(storeOptions) {
      this.setColumnWidth(COLUMN_SIZES_BY_MEDIA.TWO_PER_ROW, storeOptions);
    },
    setColumnWidth(widthByMedia, storeOptions) {
      this.setProp('layout.equalWidth', false, { nodeId: this.rowId });
      _.each(widthByMedia, (width, media) => {
        let columnWidth = {
          type: COLUMN_WIDTH_TYPES_VALUES.CUSTOM,
          custom: width,
        };
        this.setStyle('columnWidth', columnWidth, {
          ...storeOptions,
          media,
        });
      });
    },
    getColumnWidth(nodeId) {
      const options = {
        styledComponent: 'outer',
        local: true,
        nodeId,
      };

      return this.getStyle('columnWidth.custom.value', null, options);
    },
    handleChangeLayoutType(newLayoutType) {
      let oldLayoutType = this.layoutType;
      switch (oldLayoutType) {
        case LAYOUT_VALUES.TEXT_ONLY:
          if (this.layoutIsTextWithMedia(newLayoutType)) {
            this.changeLayoutTextToMediaAndText(newLayoutType, oldLayoutType);
          }
          break;
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT:
          if (this.layoutIsTextWithMedia(newLayoutType)) {
            this.changeLayoutMoveElements(newLayoutType, oldLayoutType);
          }
          if (newLayoutType === LAYOUT_VALUES.TEXT_ONLY) {
            this.fromMediaToTextOnly();
          }
          break;
        case LAYOUT_VALUES.CUSTOM:
          this.changeLayoutFromCustom(newLayoutType, oldLayoutType);
          break;
      }
    },

    layoutIsTextWithMedia(value) {
      switch (value) {
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT:
          return true;
        default:
          return false;
      }
    },
    changeLayoutMoveElements(newLayout, oldLayout) {
      let rowId = this.rowId;
      let textNode = this.textNode;
      let mediaNode = this.mediaNode;

      if (!(textNode && mediaNode)) {
        return;
      }
      switch (newLayout) {
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW:
          if (this.textNodeId) {
            this.$store.dispatch('page/MOVE_NODE', {
              element: this.textNodeId,
              parentId: rowId,
              index: 0,
            });
          }
          break;
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE:
          if (this.mediaNodeId) {
            this.$store.dispatch('page/MOVE_NODE', {
              element: this.mediaNodeId,
              parentId: rowId,
              index: 0,
            });
          }
          break;
      }

      this.updateTextAndMediaWidth(newLayout, oldLayout);
    },
    updateTextAndMediaWidth(newLayout, oldLayout) {
      let setTextOptions = {
        nodeId: _.get(this.textNode, 'id'),
        styledComponent: 'outer',
        local: true,
      };
      let setMediaOptions = {
        nodeId: _.get(this.mediaNode, 'id'),
        styledComponent: 'outer',
        local: true,
      };

      switch (newLayout) {
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW:
          this.setOneColumnPerRowWidth(setTextOptions);
          this.setOneColumnPerRowWidth(setMediaOptions);
          break;
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT:
          if (
            oldLayout === LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE ||
            oldLayout === LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW ||
            oldLayout === LAYOUT_VALUES.TEXT_ONLY ||
            oldLayout === LAYOUT_VALUES.CUSTOM
          ) {
            this.setTwoColumnsPerRowWidth(setTextOptions);
            this.setTwoColumnsPerRowWidth(setMediaOptions);
          }
          break;
        case LAYOUT_VALUES.TEXT_ONLY:
          this.setOneColumnPerRowWidth(setTextOptions);
          break;
      }
    },
    updateRowProps() {
      this.setProp('layout.equalWidth', false, { nodeId: this.rowId });
    },
    fromMediaToTextOnly() {
      let setTextOptions = {
        nodeId: _.get(this.textNode, 'id'),
        styledComponent: 'outer',
        local: true,
      };

      this.setOneColumnPerRowWidth(setTextOptions);

      if (this.mediaNode) {
        this.$store.dispatch('page/DELETE_NODE', {
          id: _.get(this.mediaNode, 'id'),
        });
      }
    },
    getMediaColumnByLayout(layout) {
      let column = null;
      switch (layout) {
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT:
          column = MEDIA_COLUMN_LEFT_RIGHT;
          break;
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE:
          column = MEDIA_COLUMN_TOP_BOTTOM;
          break;
      }
      return column;
    },
    changeLayoutTextToMediaAndText(newLayout, oldLayout) {
      let column = this.getMediaColumnByLayout(newLayout);

      let index = 0;
      switch (newLayout) {
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW:
          index = 1;
          break;
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE:
          index = 0;
          break;
      }

      this.$store.dispatch('page/ADD_NODE', {
        element: column,
        parentId: this.rowId,
        index,
      });

      this.updateTextAndMediaWidth(newLayout, oldLayout);
    },
    handleChangeMediaValue(newMedia) {
      let oldMedia = this.heroMediaValue;
      switch (oldMedia) {
        case MEDIA_TYPE_VALUES.IMAGE:
        case MEDIA_TYPE_VALUES.VIDEO:
        case MEDIA_TYPE_VALUES.IMAGE_SET:
          if (newMedia !== MEDIA_TYPE_VALUES.CUSTOM) {
            this.updateMediaTypeNoCustom(newMedia, oldMedia);
          }
          break;
        case MEDIA_TYPE_VALUES.CUSTOM:
          this.updateMediaTypeCustom(newMedia, oldMedia);
          break;
      }
    },
    changeLayoutFromCustom(newLayout, oldLayout) {
      let textNode = this.textNode;
      let mediaNode = this.mediaNode;

      let model = _.cloneDeep(this.model);
      let rows = model.children;

      let activeNodeRowId = this.rowId;

      let activeRow = rows.find(row => row.id === activeNodeRowId);

      if (!textNode) {
        textNode = TEXT_COLUMN;
      }

      if (!mediaNode) {
        mediaNode = this.getMediaColumnByLayout(newLayout);
      }

      switch (newLayout) {
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_BELOW:
          activeRow.children = [textNode, mediaNode];
          break;
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT:
        case LAYOUT_VALUES.TEXT_WITH_MEDIA_ABOVE:
          activeRow.children = [mediaNode, textNode];
          break;
        case LAYOUT_VALUES.TEXT_ONLY:
          activeRow.children = [textNode];
      }

      rows.forEach(row => {
        this.$store.dispatch('page/DELETE_NODE', {
          id: _.get(row, 'id'),
        });
      });

      this.$store.dispatch('page/ADD_NODE', {
        element: activeRow,
        parentId: model.id,
      });

      this.updateTextAndMediaWidth(newLayout, oldLayout);
    },
    updateMediaTypeNoCustom(newMedia, oldMedia) {
      let column = _.cloneDeep(this.mediaNode);
      let element;
      switch (newMedia) {
        case MEDIA_TYPE_VALUES.IMAGE:
          element = IMAGE_ELEMENT;
          break;
      }

      column.children.forEach(columnChild => {
        if (columnChild.name === oldMedia) {
          insertElement(
            element,
            {
              parentId: columnChild.parentId,
              after: columnChild.id,
            },
            () => {
              this.$store.dispatch('page/DELETE_NODE', {
                id: columnChild.id,
              });
            },
          );
        }
      });
    },
    updateMediaTypeCustom(newMediaElementName, oldMediaElementName) {
      let mediaColumn = _.cloneDeep(this.mediaNode);

      let element;
      mediaColumn.children.forEach(columnChild => {
        if (columnChild.name === newMediaElementName) {
          element = columnChild;
        }
      });
      if (!element) {
        switch (newMediaElementName) {
          case MEDIA_TYPE_VALUES.IMAGE:
            element = IMAGE_ELEMENT;
            break;
        }
      }

      let rowChildren = this.rowChildren;
      let mediaColumnIndex = 0;
      rowChildren.forEach((rowChild, index) => {
        if (rowChild.id === mediaColumn.id) {
          mediaColumnIndex = index;
        }
      });

      mediaColumn.children = [element];

      this.$store.dispatch('page/DELETE_NODE', {
        id: mediaColumn.id,
      });

      this.$store.dispatch('page/ADD_NODE', {
        element: mediaColumn,
        parentId: mediaColumn.parentId,
        index: mediaColumnIndex,
      });
    },
  },
};
</script>
