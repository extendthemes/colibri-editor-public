import Vue from 'vue';
import VueQuillEditor from './library/src/index';
import { Quill } from './library/src/index';
import '@/assets/quill.theme.scss';
import ColibriClipboard from './clipboard/colibri-clipboard';
import { findVueParent } from '@/common/utils';
import {
  FontWeight,
  FontFamily,
  FontSize,
  FontColor,
  Target,
  Rel,
} from '@/common/quill/attributors';
import CustomLink from '@/common/quill/link';

let Delta = Quill.import('delta');
function lineBreakMatcher() {
  var newDelta = new Delta();
  newDelta.insert({ break: '' });
  return newDelta;
}
let Break = Quill.import('blots/break');
let Embed = Quill.import('blots/embed');

Break.prototype.insertInto = function(parent, ref) {
  Embed.prototype.insertInto.call(this, parent, ref);
};
Break.prototype.length = function() {
  return 1;
};
Break.prototype.value = function() {
  return '\n';
};

Quill.register(Break);

Quill.register(FontFamily, true);
Quill.register(FontSize, true);
Quill.register(FontWeight, true);
Quill.register(FontColor, true);

Quill.register(Target, true);
Quill.register(Rel, true);

Quill.register(CustomLink);

const enterKeyAddBrHandler = function(range, context, quill) {
  let nextChar = quill.getText(range.index + 1, 1);
  let ee = quill.insertEmbed(range.index, 'break', true, 'user');
  if (nextChar.length == 0) {
    let ee = quill.insertEmbed(range.index, 'break', true, 'user');
  }
  quill.setSelection(range.index + 1, Quill.sources.SILENT);
};

const paragraphEnter = function(range, context, quill) {
  if (range.length > 0) {
    quill.scroll.deleteAt(range.index, range.length);
  }
  const lineFormats = Object.keys(context.format).reduce((formats, format) => {
    if (
      quill.scroll.query(format, Scope.BLOCK) &&
      !Array.isArray(context.format[format])
    ) {
      formats[format] = context.format[format];
    }
    return formats;
  }, {});
  quill.insertText(range.index, '\n', lineFormats, Quill.sources.USER);

  quill.setSelection(range.index + 1, Quill.sources.SILENT);

  quill.focus();
  Object.keys(context.format).forEach(name => {
    if (lineFormats[name] != null) {
      return;
    }
    if (Array.isArray(context.format[name])) {
      return;
    }
    if (name === 'link') {
      return;
    }
    quill.format(name, context.format[name], Quill.sources.USER);
  });
};

const quillBaseFormats = [
  'bold',
  'break',
  'color',
  'font',
  'italic',
  'link',
  'size',
  'script',
  'underline',
  'header',
  'indent',
  'list',
];
const quillCustomFormats = [
  'h-font-size',
  'h-color',
  'h-font-weight',
  'h-font-family',
  'target',
  'rel',
];
const customFormats = quillBaseFormats.concat(quillCustomFormats);

Quill.register('modules/clipboard', ColibriClipboard, true);

let toolbar = {
  toolbar: false,
};
if (process.env.pro) {
  toolbar = {
    toolbar: '#quill-toolbar',
  };
}

const vueQuillEditorGlobalOptions = {
  formats: customFormats,
  modules: {
    ...toolbar,
    clipboard: {
      matchVisual: false,
      matchers: [['BR', lineBreakMatcher]],
    },
    keyboard: {
      bindings: {
        ['header enter']: {
          key: 13,
          suffix: null,
          prefix: null,
          handler(range, context) {
            enterKeyAddBrHandler(range, context, this.quill);
          },
        },
        shiftLinebreak: {
          key: 13,
          shiftKey: true,
          handler(range, context) {
            enterKeyAddBrHandler(range, context, this.quill);
          },
        },
        enterInsideLead: {
          key: 13,
          shiftKey: false,
          handler(range, context) {
            try {
              let listFormats = ['bullet', 'ordered'];

              if (listFormats.includes(_.get(context, 'format.list'))) {
                return true;
              }
              let isLead = _.get(
                findVueParent(this.quill.root),
                '__vue__.isLead',
                false,
              );
              if (isLead) {
                enterKeyAddBrHandler(range, context, this.quill);
                return false;
              }
            } catch (e) {
              console.error('e', e);
            }
            return true;
          },
        },
      },
    },
  },
};

Vue.use(VueQuillEditor, vueQuillEditorGlobalOptions);

export { Quill, VueQuillEditor };
