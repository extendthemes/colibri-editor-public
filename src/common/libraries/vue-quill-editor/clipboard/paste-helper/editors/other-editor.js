import BaseEditor from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/base-editor';
class OtherEditor extends BaseEditor {
  htmlIsFromThisEditor() {
    return true;
  }

  getCleanHTML() {
    return this.getContentInsideFragment(this.html);
  }
}

export default OtherEditor;
