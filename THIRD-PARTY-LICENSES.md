# Third-party code and icons in this repository

The source of the editor is GPLv3 or later (see `LICENSE`). This repository also contains the
third-party code and icons below, each under its own license; their files keep their original
license headers and comments (the ones changed by us keep their license headers). The npm
packages installed by `npm install` (and bundled into `vendor.js` by the build) are not copied
here: they are listed with their exact versions in `package.json` and `npm-shrinkwrap.json`, and
each one carries its own license.

### Vue.js 2.5.16

- Files: `src/common/libraries/vue/`
- Source: https://github.com/vuejs/vue
- License: MIT
- Copyright (c) 2013-present, Yuxi (Evan) You

### Vuex 3.0.1

- Files: `src/common/libraries/vuex/vuex.esm.js`
- Source: https://github.com/vuejs/vuex
- License: MIT
- Copyright (c) 2015-present Evan You

### Sortable 1.8.3

- Files: `src/common/libraries/sortablejs/index.js`
- Source: https://github.com/SortableJS/Sortable
- License: MIT
- Copyright (c) RubaXa <trash@rubaxa.org>, owenm <owen23355@gmail.com> and the Sortable contributors

### Sanitize.js

- Files: `src/common/libraries/sanitizejs/sanitize.js`
- Source: https://github.com/gbirke/Sanitize.js
- License: MIT
- Copyright (c) 2010 by Gabriel Birke

### javascript-detect-element-resize 0.5.3

- Files: `src/common/libraries/detect-element-resize.js`
- Source: https://github.com/sdecima/javascript-detect-element-resize
- License: MIT
- Copyright (c) 2013 Sebastián Décima

### vue-click-outside

- Files: `src/common/libraries/click-outside.js`
- Source: https://github.com/vue-bulma/click-outside
- License: MIT
- Copyright (c) 2016 fundon <cfddream@gmail.com>

### cssobj-plugin-gencss

- Files: `src/common/libraries/cssobj/cssobj-plugin-gencss.js`
- Source: https://github.com/cssobj/cssobj-plugin-gencss
- License: MIT
- Copyright (c) 2016 James Yang

### vue-tour

- Files: `src/common/libraries/vue-tour/`
- Source: https://github.com/pulsardev/vue-tour
- License: MIT
- Copyright (c) 2017-2018 Pulsar

### Element (element-ui), Popover component

- Files: `src/common/libraries/element-ui/popover/`
- Source: https://github.com/ElemeFE/element
- License: MIT
- Copyright (c) 2016-present ElemeFE

### vue-quill-editor

- Files: `src/common/libraries/vue-quill-editor/library/`
- Source: https://github.com/surmon-china/vue-quill-editor
- License: MIT
- Copyright (c) 2016 Simon Babay (its LICENSE file is included)

### Bootstrap 4.1

- Files: `src/assets/bootstrap/`
- Source: https://github.com/twbs/bootstrap
- License: MIT
- Copyright (c) 2011-2018 Twitter, Inc. / The Bootstrap Authors

### vue-videobg

- Files: `src/assets/libraries/vue-videobg-custom/VideoBackground.vue`
- Source: https://github.com/pespantelis/vue-videobg
- License: MIT
- Copyright (c) Pantelis Peslis
- Adapted copy.

### Quill (theme styles) 1.3.5

- Files: `src/assets/quill.theme.scss`
- Source: https://github.com/quilljs/quill
- License: BSD-3-Clause
- Copyright (c) 2014, Jason Chen; Copyright (c) 2013, salesforce.com

### Paraxify.js 0.1

- Files: `src/page-components/common/background/scripts/parallax/paraxify/`
- Source: https://github.com/jaicab/Paraxify.js
- License: MIT
- Copyright (c) Jaime Caballero

### fixto (jQuery plugin), with Computed Style

- Files: `src/page-components/navigation/scripts/fixto.js`
- Source: https://github.com/bbarakaci/fixto
- License: MIT
- Copyright (c) 2012 Burak Barakaci
- Adapted copy, changed by us; its license header is kept.

### Animate.css

- Files: `src/page-components/content-swap/scripts/animate.scss`
- Source: https://github.com/animate-css/animate.css
- License: MIT
- Copyright (c) 2018 Daniel Eden

### fancyBox 3.5.7

- Files: `static-free/fancybox/`
- Source: https://github.com/fancyapps/fancybox
- License: GPL-3.0
- Copyright fancyApps
- `jquery.fancybox.min.js` has a small security change (captions and the `filter` option are not inserted as HTML); `jquery.fancybox.js` is its readable source, with the change marked by `Colibri:` comments.

### Font Awesome icons (SVG sprite) 4.7

- Files: `build/scripts/split-svg-to-js-object/src/libs/welovesvg/libs/font-awesome/`
- Source: https://fontawesome.com/v4/license/
- License: OFL-1.1
- Font Awesome by Dave Gandy
- Font licensed under the SIL Open Font License 1.1, as stated in the README of the folder.

### Line Awesome icons (SVG sprite)

- Files: `build/scripts/split-svg-to-js-object/src/libs/welovesvg/libs/icons8-line-awesome/`
- Source: https://github.com/icons8/line-awesome
- License: MIT
- Copyright (c) Icons8
- The README of the folder names the Icons8 "Good Boy License" of the version this sprite was taken from; Line Awesome is published under the MIT license.

### welovesvg (icon set collection the two sprites come from)

- Files: `build/scripts/split-svg-to-js-object/src/libs/welovesvg/`
- Source: https://github.com/icons8/welovesvg
- License: MIT
- Copyright (c) 2015 VisualPharm LLC (icons8.com)

### Socicon (social icons, SVG)

- Files: `build/scripts/socicon-to-js-object/build/object.js`
- Source: https://www.socicon.com
- License: OFL-1.1
- Socicon
- The SVG markup of the Socicon social icons used by the icon picker. Socicon is released under the SIL Open Font License 1.1 (as stated on socicon.com/about.php).

## MIT License

The libraries above marked MIT are distributed under the following terms, with the copyright
notices listed for each of them:

Permission is hereby granted, free of charge, to any person obtaining a copy of this software
and associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or
substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES
OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## BSD 3-Clause License

The code above marked BSD-3-Clause is distributed under the following terms, with the copyright
notices listed for it:

Redistribution and use in source and binary forms, with or without modification, are permitted
provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions
   and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of
   conditions and the following disclaimer in the documentation and/or other materials provided
   with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to
   endorse or promote products derived from this software without specific prior written
   permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR
IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR
CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER
IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF
THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
