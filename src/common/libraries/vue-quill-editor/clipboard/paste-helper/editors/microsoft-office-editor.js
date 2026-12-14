import BaseEditor from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/base-editor';
class MicrosoftOfficeEditor extends BaseEditor {
  htmlIsFromThisEditor() {
    return this.html.includes(
      'xmlns:w="urn:schemas-microsoft-com:office:word"',
    );
  }
  getCleanHTML() {
    let insideHtml = this.getContentInsideFragment(this.html);
    return this.getContentWithoutStyleTags(insideHtml);
  }
}

export default MicrosoftOfficeEditor;
