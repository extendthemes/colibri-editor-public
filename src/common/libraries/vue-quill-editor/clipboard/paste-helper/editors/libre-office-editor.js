import BaseEditor from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/base-editor';
class LibreOfficeEditor extends BaseEditor {
  htmlIsFromThisEditor() {
    return this.html.includes('<meta name="generator" content="LibreOffice');
  }
  getCleanHTML() {
    return this.html;
  }
}

export default LibreOfficeEditor;
