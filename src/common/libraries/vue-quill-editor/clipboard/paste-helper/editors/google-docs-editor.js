import BaseEditor from '@/common/libraries/vue-quill-editor/clipboard/paste-helper/editors/base-editor';
class GoogleDocs extends BaseEditor {
  htmlIsFromThisEditor() {
    return this.html.includes('id="docs-internal-guid');
  }
  getHtmlWithoutMetaTag(html) {
    let metaRegex = /<meta.*?>/gi;
    return html.replace(metaRegex, '');
  }

  removeInitialB(html) {
    let googleDocsB = /<b.*?id="docs-internal.*?>/gi;
    let newHtml = html.replace(googleDocsB, '');
    if (newHtml.substring(newHtml.length - 4, newHtml.length) === '</b>') {
      newHtml = newHtml.substring(0, newHtml.length - 4);
    }

    return newHtml;
  }
  getCleanHTML() {
    let html = this.getContentInsideFragment(this.html);
    html = this.getContentWithoutStyleTags(html);
    html = this.getHtmlWithoutMetaTag(html);
    html = this.removeInitialB(html);

    return html;
  }
}

export default GoogleDocs;
