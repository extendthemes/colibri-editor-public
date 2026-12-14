import Quill from 'quill';

let Link = Quill.import('formats/link');

class CustomLink extends Link {
  static create(value) {
    let node = super.create(value);
    node.removeAttribute('target');
    return node;
  }
}

export default CustomLink;


