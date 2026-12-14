<template>
  <h-component
    :container="false"
    :class="containerClasses"
    @click="handleClick">
    <h-component
      :container="true"
      :root="false"
      class="h-heading__outer">
      <div
        v-click-outside="handleLeave"
        v-if="editing && !isPreview"
        class="h-ui-text-editing-overlay"/>

      <link-wrapper
        v-if="!editing/* && !waitForContentUpdate*/"
        v-bind="linkAttributes"
        @click="handleLinkClickEvent">
        <component
          :is="headingTag"
          :class="{'customizer-text-container': !isPreview}"
          v-html="htmlContent"/>
      </link-wrapper>


      <quill-editor
        v-if="!isPreview && (editing /*|| waitForContentUpdate*/)"
        ref="textEditor"
        :disabled="!editing"
        :content="quillContent"
        :options="editorOption"
        @mouseupa.native="focusEditor"
        @change="onEditorChange"
        @contextmenu.native="handleContext"
        @ready="initQuill"/>
    </h-component>
  </h-component>
</template>

<script>
import escapeStringRegexp from 'escape-string-regexp';
import _ from '@/common/utils/lodash';
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import LinkWrapper from '@/page-components/common/LinkWrapper';
import svgFancyTitle from './scripts/svg-fancy-title';
import { QuillMixin } from '@/page-components/common/mixins/quill-mixin';
import settings from './settings';

export default {
  name: 'HopHeading',
  components: {
    HComponent,
    LinkWrapper,
  },
  extends: ComponentBase,
  mixins: [QuillMixin],
  data() {
    return {
      editorOption: {
        theme: 'snow',
        placeholder: 'Empty text area, click to edit.',
        toolbar: false,
      },
      editingState: false,
      isSelected: false,
      range: null,
      quill: null,
      showTag: false,

      waitForContentUpdate: false,
      contentToBeSaved: '',
    };
  },
  computed: {
    containerClasses() {
      return [
        'h-global-transition-all',
        {
          'h-ui-heading': !this.isPreview,
          'h-ui-text-editing': !this.isPreview && this.editing,
        },
      ];
    },
    headingTag() {
      return 'h' + this.headerType;
    },
    classes() {
      let classes = ['h-heading'];
      return classes;
    },

    typeAnimation() {
      if (this.getProp('fancy.typeStyle') !== 'highlighted') {
        return this.getProp('fancy.typeAnimation');
      } else {
        return 'none';
      }
    },

    svgProps() {
      return {
        svg: svgFancyTitle.svgFancyTitle[this.getProp('fancy.typeShape')],
      };
    },

    quillContent() {
      let innerHTML = this.content;
      return `<${this.headingTag}>` + innerHTML + `</${this.headingTag}>`;
    },

    htmlContent() {
      let htmlContent = this.content;
      htmlContent = this.cleanCustomizerLinks(htmlContent);
      if (
        !this.isPreview &&
        (!htmlContent || (htmlContent === '<br>' || htmlContent === '<br/>'))
      ) {
        return 'Empty text area, click to edit.';
      }

      if (this.getProp('fancy.fancyWord')) {
        let classes = ['text-animation-fancy'];
        if (this.getProp('fancy.bringToFront')) {
          classes.push('bring-to-front');
        }

        let insideHtml = '';

        if (this.getProp('fancy.typeStyle') === 'highlighted') {
          insideHtml = `<span class="fancy-title-headline d-inline-flex"><span class="text-wrapper-fancy"><span class="${classes.join(
            ' ',
          )}">${this.getProp('fancy.fancyWord')}</span>${
            this.svgProps.svg
          }</span></span> `;
        }

        if (this.getProp('fancy.typeStyle') === 'rotating') {
          if (this.getProp('fancy.typeAnimation') !== 'type') {
            insideHtml = `<span data-animation-duration="${this.getProp(
              `fancy.animationDuration.value`,
            )}"
            data-type-animation="${
              this.typeAnimation
            }"data-colibri-component="fancy-title"><span class="ah-headline ${
              this.typeAnimation
            }"><span style="position: relative" class="ah-words-wrapper">${
              this.htmlRotating
            }</span></span></span>`;
          } else {
            insideHtml = `<span
            data-animation-duration="${this.getProp(
              `fancy.animationDuration.value`,
            )}"
            data-type-animation-duration-in="${this.getProp(
              'fancy.type.animationDuration.in.value',
            )}"
            data-type-animation-duration-out="${this.getProp(
              'fancy.type.animationDuration.out.value',
            )}"
            data-colibri-component="fancy-title"
            fancy-id="${this.modelId}"
            data-type-animation="${this.typeAnimation}"
            data-word="${this.getProp('fancy.fancyWord')}"
            data-rotating-words="${this.getProp('fancy.fancyRotatingWords')}"
            data-animation-type="true">${this.getProp(
              'fancy.fancyWord',
            )}</span>`;
          }
        }

        if (this.getProp('fancy.typeStyle') !== 'none') {
          htmlContent = htmlContent.replace(
            new RegExp(
              escapeStringRegexp(this.getProp('fancy.fancyWord')),
              'i',
            ),
            insideHtml,
          );
        }
      }
      return htmlContent.replace(/(<br\/?>)$/, '');
    },
    htmlRotating() {
      let arrayWords =
        this.getProp('fancy.fancyRotatingWords').split('\n') || [];
      arrayWords = [this.getProp('fancy.fancyWord')].concat(arrayWords);
      let html = '';
      for (let i = 0; i < arrayWords.length; i++) {
        if (i === 0) {
          html += `<b class="is-visible">${_.replace(
            arrayWords[i],
            new RegExp(' ', 'g'),
            '&nbsp',
          )}</b>`;
        } else {
          html += `<b>${_.replace(
            arrayWords[i],
            new RegExp(' ', 'g'),
            '&nbsp',
          )}</b>`;
        }
      }
      return html;
    },

    headerType() {
      return this.getProp('headerType');
    },
  },
  methods: {
    parseContentToSave(html) {
      let newHtml = html
        .replace(new RegExp(`<${this.headingTag}s*?[^>]*>`, 'gi'), '')
        .replace(new RegExp(`</${this.headingTag}>`, 'gi'), '')
        .replace(/<p>\s*<br>\s*<\/p>/gi, '');
      return newHtml;
    },
    forceUpdateQuill({ range }) {

      let vueQuill = this.$refs.textEditor;
      let quill = vueQuill.quill;
      let html = vueQuill.$refs.editor.children[0].innerHTML;

      this.onEditorChangeDebounced.cancel();
      this.onEditorChangeDebounced({ quill, html });
      this.onEditorChangeDebounced.flush();

      this.$forceUpdate();
      this.$nextTick(() => {
        quill.setSelection(range);
      });
    },
    cleanContent(content) {
      if (!content) {
        return content;
      }
      return content.replace(/<h\d>/, '').replace(/<\/h\d>/, '');
    },

    initQuill(quill) {
      this.quill = quill;
      this.removeExtraContentFromHeader();
      this.setInitialFocus();
      this.addOnSelectionChange(quill);
    },
    removeExtraContentFromHeader() {
      if (!this.quill) {
        return;
      }
      if (!this.quill.getFormat('header')) {
        return;
      }
      let vueQuillContainer = this.$refs.textEditor.$el;
      let extraContentElement = vueQuillContainer.querySelector(
        '.ql-editor > p:last-child',
      );
      extraContentElement.parentNode.removeChild(extraContentElement);
    },
  },
  settings,
  public: true,
};
</script>
