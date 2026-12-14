<template>
  <h-component
    :root="true"
    :container="false"
    :class="containerClasses">

    <h-component
      :root="false"
      :container="true"
      :class="ulContainerClasses"
      tag="ul"
      name="list">


      <h-component
        v-for="(item,index) in arrayIconList"
        :key="index"
        :root="false"
        :class="itemContainerClasses"
        tag="li"
        name="li">

        <div
          v-if="index===0"
          :class="dividerClasses.concat('first-el-spacer')">
        </div>


        <link-wrapper
          v-bind="getLinkAttrs(index)"
          :root="false"
          :use-span="true"
          @click="handleLinkClickEvent">
          <div :class="insideListContainerClasses">
            <div class="d-flex">
              <svg-icon
                :class="styledComponentGeneratedClasses('icon')"
                :name="getLocalProp('iconList')[index].icon"
                :type="getLocalProp('iconList')[index].type"/>
            </div>
            <span :class="textClasses">
              <span v-html="getItemText(item)"/>
            </span>
          </div>

        </link-wrapper>


        <div
          v-show="index !== arrayIconList.length -1"
          :class="dividerClasses">
          <div
            v-if="getProp('listDivider')===true"
            class="list-divider"/>
        </div>

        <div
          v-if="index=== arrayIconList.length -1"
          :class="dividerClasses.concat('last-el-spacer')">
        </div>

      </h-component>


    </h-component>


  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import LinkWrapper from '@/page-components/common/LinkWrapper';
import { getLinkAttributes } from '@/common/node-structure/props/link-control';
import iconList from './props/icon-list';
import IconContainer from '../common/icon/IconContainer';
import horizontalAlignConfig from '@/common/node-structure/props/horizontal-align';
import verticalAlignConfig from '@/common/node-structure/props/vertical-align';
import SvgIcon from '@/page-components/common/icon/SvgIcon';
import styledComponents from './styled-components';
import { iconListDefaultStructure as nodeStructure } from '@/page-components/icon-list/data/defaults';
import _ from '@/common/utils/lodash';
import { mediasById } from '@/common/node-structure/medias';
import { quillCleanCustomizerLink } from '@/common/quill/index';


export default {
  name: 'HopIconList',
  components: {
    SvgIcon,
    LinkWrapper,
    HComponent,
    IconContainer,
  },
  extends: ComponentBase,
  data() {
    return {
    };
  },
  computed: {
    containerClasses() {
      let classes = ['icon-list', 'd-flex'];
      return classes.concat(this.horizontalAlignClasses);
    },
    arrayIconList() {
      return this.getLocalProp('iconList', []);
    },
    ulContainerClasses() {
      let classes = ['ul-list-icon'];

      let desktopDirection = this.getProp('listLayout', 'vertical', {
        media: 'desktop',
      });

      _.each(mediasById, (mediaData, media) => {
        let mediaProp = this.getProp('listLayout', desktopDirection, { media });
        classes.push(`${mediaProp}-on-${media}`);
      });
      classes = classes.concat(this.horizontalAlignClasses);
      return classes;
    },
    itemContainerClasses() {
      return ['list-item', 'no-gutters'];
    },

    linkClasses() {
      return ['item-link', 'no-gutters'];
    },

    textClasses() {
      return ['list-text', 'd-block'];
    },

    insideListContainerClasses() {
      let classes = ['d-flex', 'h-col', 'no-gutters'];

      classes = classes.concat(
        this.verticalAlignClasses,
      );

      classes.push('list-item-text-wrapper');
      return classes;
    },
    verticalAlignClasses() {
      let alignByMedia = this.getPropByMedia('iconAndTextAlign');
      return verticalAlignConfig.computeVerticalAlignClasses(alignByMedia);
    },
    dividerClasses() {
      let classes = ['list-container-divider', 'd-flex'];
      classes = classes.concat(this.horizontalAlignClasses);
      return classes;
    },
    horizontalAlignClasses() {
      let alignByMediaWithDefaults = this.getStyleByMedia(
        'horizontalAlign',
        'left',
        { styledComponent: 'list-item' },
      );

      return horizontalAlignConfig.computeHorizontalAlignClasses(
        alignByMediaWithDefaults,
      );
    },
    numberOfItems() {
      return _.get(this.arrayIconList, 'length');
    },
  },
  watch: {
    numberOfItems(value) {
      if (value === 0) {
        this.delete();
      }
    },
  },
  methods: {
    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },

    getLinkAttrs(index) {
      let linkObject = this.getLocalProp(`iconList[${index}].link`);
      let composedLinkObject = getLinkAttributes.call(this, linkObject);

      composedLinkObject.class = (composedLinkObject.class || []).concat(
        this.linkClasses,
      );

      if (!composedLinkObject.href) {
        composedLinkObject = _.omit(composedLinkObject, 'href');
      }

      return composedLinkObject;
    },

    getItemText(item) {
      let text = item.text.replace(/\r?\n/g, '<br />');
      let linkRegex = /href="([^"]*)"/gi;
      return text.replace(linkRegex, (text, group1) => {
        return `href="${quillCleanCustomizerLink(group1)}"`;
      });
    },
  },
  settings: {
    styledComponents,
    presets: true,
    nodeStructure,
  },
};
</script>
