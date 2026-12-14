class BaseEditor {
  constructor(html) {
    this.html = html;
  }
  htmlIsFromThisEditor() {
    return false;
  }

  getCleanHTML() {
    return this.html;
  }

  getContentInsideFragment(html) {
    console.log('html');
    try {
      let cleanContent = html.split('<!--StartFragment-->').pop();
      cleanContent = cleanContent.split('<!--EndFragment-->')[0];
      return cleanContent;
    } catch (e) {
      return html;
    }
  }
  getContentWithoutStyleTags(html) {
    let regexValue = `((\"[^\"]*\")|(\'[^\']*\'))`;
    let styleRegex = new RegExp(`style=${regexValue}`, 'gi');
    return html.replace(styleRegex, '');
  }
}

export default BaseEditor;
