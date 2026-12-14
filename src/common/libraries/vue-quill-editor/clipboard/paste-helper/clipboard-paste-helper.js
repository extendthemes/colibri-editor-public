import { Quill } from 'vue-quill-editor';
import _ from '@/common/utils/lodash';
import sanitizeSettings from './sanitize-settings';
import EditorParser from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/editor-parser';

const Delta = Quill.import('delta');
const LSEP_REGEX = /\u2028/g;
const PSEP_REGEX = /\u2029/g;
const LSEP_PSEP_REGEX = /\u2028|\u2029/g;
class ClipboardPasteHelper {
  constructor(clipboard, pasteEvent) {
    this.clipboard = clipboard;
    this.quill = this.clipboard.quill;
    this.range = this.quill.getSelection();
    this.headingClass = 'h-heading';
    this.textClass = 'h-text';
    this.pasteEvent = {
      text: pasteEvent.clipboardData.getData('text/plain'),
      html: pasteEvent.clipboardData.getData('text/html'),
    };
  }
  pasteContent() {
    if (this._isHeading()) {
      this._pasteHeading();
    }
    if (this._isText()) {
      this._pasteText();
    }
  }

  static _removeInvalidPasteHtmlTags(html) {
    console.log('removeInvalidPasteHtml');
    return EditorParser.parseHTML(html);
  }



  static _removeComments(text) {
    const commentRegex = /&lt;!--(.*?)--&gt;/gi;
    return text.replace(commentRegex, '');
  }
  _getQuillContainer() {
    return _.get(this.quill, 'container', null);
  }
  _isHeading() {
    return this._hasParentWithClass(this.headingClass);
  }
  _isText() {
    return this._hasParentWithClass(this.textClass);
  }
  _hasParentWithClass(className) {
    const container = this._getQuillContainer();
    if (!container) {
      return false;
    }
    return top.jQuery(container).closest(`.${className}`).length !== 0;
  }
  _pasteHeading() {
    const text = this.pasteEvent.text;

    let cleanText = this.constructor._removeNewLinesFromText(text);
    cleanText = this._removeLsep(cleanText);
    this._addTextToQuill(cleanText);
  }
  _pasteText() {
    if (this.pasteEvent.html) {
      let formattedHtml = this.constructor._removeInvalidPasteHtmlTags(
        this.pasteEvent.html,
      );
      formattedHtml = this._convertLsepToBr(formattedHtml);
      this._addHtmlToQuill(formattedHtml);
      return;
    }
    let text = this.pasteEvent.text;
    text = this._removeLsep(text);
    this._addTextToQuill(text);
  }
  _convertLsepToBr(html) {
    return html.replace(LSEP_PSEP_REGEX, '<br/>');
  }
  _removeLsep(txt) {
    return txt.replace(LSEP_PSEP_REGEX, ' ');
  }

  static _removeNewLinesFromText(text) {
    return text.replace(/\n|\r/g, '');
  }
  _addHtmlToQuill(html) {
    const range = this.range;
    const delta = new Delta().retain(range.index).delete(range.length);
    this.quill.updateContents(delta, Quill.sources.USER);
    this.clipboard.dangerouslyPasteHTML(
      range.index,
      html,
      Quill.sources.USER,
    );
  }
  _addTextToQuill(text) {
    const range = this.range;
    const delta = new Delta()
      .retain(range.index)
      .delete(range.length)
      .insert(text);
    this.quill.updateContents(delta, Quill.sources.USER);
    this.quill.setSelection(
      delta.length() - range.length,
      Quill.sources.SILENT,
    );
    this.quill.scrollIntoView();
  }
}

export default ClipboardPasteHelper;
