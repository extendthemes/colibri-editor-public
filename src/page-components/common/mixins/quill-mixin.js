import ClickOutside from '@/common/libraries/click-outside';
import { quillCleanCustomizerLink } from '@/common/quill/index';

const QuillMixin = {
  directives: { ClickOutside },
  mounted() {
    document.addEventListener('mouseleave', this.mouseLeave);
    this.popupItem = {
      contains(el) {
        let quillToolbar = document.getElementById('quill-toolbar');
        if (quillToolbar && quillToolbar.contains(el)) {
          return true;
        }
      },
    };
    this.$store._vm.$on('selectedNodeId', nodeId => {
      this.isSelected = this.model.id === nodeId;
    });
  },

  created() {
    if (this.isPreview) {
      return;
    }
    this.onEditorChangeDebounced = _.debounce(({ quill, html, text }) => {
      html = this.parseContentToSave(html);
      if (html != this.savedContent) {
        let options = {
          media: 'desktop',
        };
        this.setLocalProp('content', html, options);
      }
    }, 1000);
  },

  beforeDestroy() {
    this.cleanup();
  },

  computed: {
    editing() {
      return this.isSelected && this.editingState;
    },

    savedContent() {
      let content = this.getLocalProp('content', undefined, {
        media: 'desktop',
      });
      return this.cleanContent(content);
    },

    content() {
      if (this.contentToBeSaved) {
        return this.contentToBeSaved;
      }
      return this.savedContent;
    },
  },

  watch: {
    savedContent(newValue, oldValue) {
      if (newValue == this.contentToBeSaved) {
        this.contentToBeSaved = '';
      }
    },
    range(value) {
      if (this.editing) {
        this.$store.dispatch('ui/quill', { ...this.quillData(), range: value });
      }
    },
    editing(value) {
      if (value) {
        this.$store.dispatch('ui/quill', this.quillData());
      } else {
        this.onEditorChangeDebounced.flush();
        this.$store.dispatch('ui/quill', {
          quill: null,
          range: null,
          forceUpdateFunction: this.forceUpdateQuill,
        });
        this.range = null;
      }
    },
  },

  methods: {
    cleanContent(content) {
      return content;
    },
    quillData() {
      return {
        showTag: this.showTag,
        showList: this.showList || false,
        quill: this.quill,
        range: this.range,
        forceUpdateFunction: this.forceUpdateQuill,
      };
    },
    cleanup() {
      try {
        this.$store.dispatch('ui/quill', {
          quill: null,
          range: null,
          forceUpdateFunction: this.forceUpdateQuill,
        });
      } catch (e) {}
      try {
        document.removeEventListener('mouseleave', this.mouseLeave);
        this.onEditorChangeDebounced.cancel();
      } catch (e) {}
    },

    initQuill(quill) {
      this.quill = quill;
      this.setInitialFocus();
      this.addOnSelectionChange(quill);
    },
    setInitialFocus() {
      this.quill.focus();
    },
    handleLeave(e) {
      this.editingState = false;
    },

    handleContext(e) {
      e.stopImmediatePropagation();
    },

    mouseLeave(evt) {
      this.editingState = false;
    },

    focusEditor(event) {
      if (event.fake) {
        return;
      }
      this.$nextTick(() => {
        this.$forceUpdate();
        this.$nextTick(() => {
          if (this.editing) {
            var ew_event = new MouseEvent(event.type, event);
            var click = new MouseEvent('mousedown', {
              view: window,
              fake: true,
              bubbles: true,
              cancelable: true,
              clientX: event.clientX,
              clientY: event.clientY,
            });

            click.fake = true;

            this.$refs.textEditor.$el
              .querySelector('.ql-editor')
              .dispatchEvent(click);
          }
        });
      });
    },
    handleClick(e) {
      if (!this.editing) {
        this.editingState = true;
      } else {
        e.stopImmediatePropagation();
      }
    },

    closeEditor() {
      if (this.editingState) {
        this.editingState = false;
      }
    },

    handleLinkClickEvent(event) {
      if (!this.isPreview) {
        event.preventDefault();
      }
    },

    editor() {
      return this.quill;
    },

    onEditorChange(event) {
      if (this.$refs.toolbar) {
        this.$refs.toolbar.update();
      }

      let { html } = event;
      this.contentToBeSaved = this.parseContentToSave(html);


      this.onEditorChangeDebounced(event);
    },

    parseContentToSave(html) {
      return html;
    },
    cleanCustomizerLinks(html) {
      if (!html) {
        return html;
      }
      let linkRegex = /href="([^"]*)"/gi;
      return html.replace(linkRegex, (text, group1) => {
        return `href="${quillCleanCustomizerLink(group1)}"`;
      });
    },

    addOnSelectionChange(quill) {
      if (quill) {
        quill.on('selection-change', (range, oldRange, source) => {
          if (range) {
            if (!this.editingState) {
              this.editingState = true;
            }
            this.range = range;
          } else {
          }
        });
      }
    },
  },
};

export { QuillMixin };
