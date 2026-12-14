import { Quill } from '@/common/libraries/vue-quill-editor/library/src/index';
const Clipboard = Quill.import('modules/clipboard');
import ClipboardPasteHelper from './paste-helper/clipboard-paste-helper';

class ColibriClipboard extends Clipboard {
  onPaste(e) {
    e.preventDefault();
    const pasteHelper = new ClipboardPasteHelper(this, e);
    pasteHelper.pasteContent();
  }
}

export default ColibriClipboard;
