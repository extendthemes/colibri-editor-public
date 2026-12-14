<template>
  <h-component
    :class="{'h-lead' : isLead, 'h-ui-text-editing': !isPreview && editing}"
    @click="handleClick">

    <div
      v-click-outside="handleLeave"
      v-if="editing && !isPreview"
      class="h-ui-text-editing-overlay"/>


    <div
      v-if="!editing"
      :class="{'customizer-text-container': !isPreview}"
      v-html="htmlContent"/>

    <quill-editor
      v-if="!isPreview && editing"
      ref="textEditor"
      :content="quillContent"
      :options="editorOption"
      @contextmenu.native="handleContext"
      @change="onEditorChange"
      @ready="initQuill"/>

  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';

import { QuillMixin } from '@/page-components/common/mixins/quill-mixin';
import settings from './settings';

export default {
  name: 'HopText',
  components: {
    HComponent,
  },
  extends: ComponentBase,
  mixins: [QuillMixin],
  data() {
    return {
      editorOption: {
        theme: 'snow',
        toolbar: false,
        placeholder: false,
      },
      editingState: false,
      isSelected: false,
      range: null,
      quill: null,
      showTag: true,
      showList: true,
      contentToBeSaved: '',
    };
  },

  computed: {
    isLead() {
      return this.getProp('type', undefined, { media: 'desktop' }) == 'lead';
    },

    classes() {
      let classes = ['h-text', 'h-text-component'];
      return classes;
    },

    quillContent() {
      let content = this.content;
      if ((!content || content == '<br>') && !this.isPreview) {
        return '<p></p>';
      }
      return content;
    },
    htmlContent() {
      let content = this.content;
      content = this.cleanCustomizerLinks(content);
      if ((!content || content == '<br>') && !this.isPreview) {
        return `<p>Empty text area, click to edit.</p>`;
      }
      return content;
    },
  },

  methods: {},
  public: true,
  settings,
};
</script>
<style>
.customizer-text-container a {
  pointer-events: none;
}
</style>
