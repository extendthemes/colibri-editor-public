import GoogleDocsEditor from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/google-docs-editor';
import LibreOfficeEditor from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/libre-office-editor';
import MicrosoftOfficeEditor from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/microsoft-office-editor';
import OtherEditor from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/other-editor';

const editorClasses = {
  GoogleDocsEditor,
  LibreOfficeEditor,
  MicrosoftOfficeEditor,
  OtherEditor,
};

class EditorParser {
  static parseHTML(html) {
    console.log('base editor clean html');
    let cleanHtml = null;
    let htmlCleaned = false;
    _.each(editorClasses, (classObject, className) => {
      if (htmlCleaned) {
        return;
      }
      let editor = new classObject(html);
      if (editor.htmlIsFromThisEditor()) {
        cleanHtml = editor.getCleanHTML();
        htmlCleaned = true;
      }
    });

    if (htmlCleaned) {
      return cleanHtml;
    } else {
      return html;
    }
  }
}

export default EditorParser;
