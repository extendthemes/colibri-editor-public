import Quill from 'quill';

var Parchment = Quill.import('parchment');

class FontStyleAttributor extends Parchment.Attributor.Style {
  value(node) {
    return super.value(node).replace(/["']/g, '');
  }
}

let FontWeight = new FontStyleAttributor('h-font-weight', 'font-weight', {
  scope: Parchment.Scope.INLINE,
  whitelist: ['300', '400', '500', '600', '700', '800', '900'],
});

let FontFamily = new FontStyleAttributor('h-font-family', 'font-family', {
  scope: Parchment.Scope.INLINE,
});

let FontSize = new FontStyleAttributor('h-font-size', 'font-size', {
  scope: Parchment.Scope.INLINE,
});

let FontColor = new FontStyleAttributor('h-color', 'color', {
  scope: Parchment.Scope.INLINE,
});



let Target = new Parchment.Attributor.Attribute('target', 'target', {
  scope: Parchment.Scope.INLINE,
});
let Rel = new Parchment.Attributor.Attribute('rel', 'rel', {
  scope: Parchment.Scope.INLINE,
});


export { FontWeight, FontFamily, FontSize, FontColor, Target, Rel };
