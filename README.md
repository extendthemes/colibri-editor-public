# Colibri Page Builder (free): editor source

Human-readable source code of the JavaScript and CSS files that ship in the free
[Colibri Page Builder](https://wordpress.org/plugins/colibri-page-builder/) plugin from
WordPress.org, in the plugin folder `extend-builder/assets/static/`: the editor and front-end
bundles in `js/` and `css/`, and the files copied from `static-free/` (`svg-icons.js`,
`web-fonts.js`, `fancybox/`...).

This source corresponds to **Colibri Page Builder 1.0.425**. It is exported from our development
repository for each release of the plugin, with only the files the build of the free plugin uses.
The plugin's PHP code is not duplicated here: it ships human-readable in the plugin itself.

Pull requests are not monitored here; please report issues on the
[plugin's support forum](https://wordpress.org/support/plugin/colibri-page-builder/).

## Build

The build needs Node.js 9.5.0 (see `.nvmrc`), the version the plugin releases are built with;
some of the locked dependencies (for example node-sass 4.9) do not install on newer versions.
With [nvm](https://github.com/nvm-sh/nvm):

    nvm install 9.5.0
    nvm use 9.5.0
    npm install
    npm run generate-bundle
    npm run build -- --free

- `npm install` installs the exact dependency versions locked in `npm-shrinkwrap.json`, except
  lodash, declared as `latest`: npm installs its current release (4.18.1 for the plugin release
  above).
- `npm run generate-bundle` regenerates the component registry files in `src/page-components/`
  (`components.js`, `components-definitions.js`, `panels-definitions.js`...) from the
  `component.json` files (they are also included already generated).
- `npm run build -- --free` runs webpack in production mode for the free plugin.

The output is written to `dist/static/`. Its content is the plugin folder
`extend-builder/assets/static/`: copy `dist/static/` there to use your build. Compared with the
files of the plugin, the differences are: the sample URLs of the editor's service stub
(`src/common/service/stub/`, `example.com` here); the identifiers computed from the text of the
source files (the scoped-style ids of the Vue components, the chunk hashes) or from the order of
the build (the numeric module ids); the code comments the plugin's CSS files still contain; and,
depending on the platform, the last decimal of some numbers computed by Sass.

## Files that are not compiled

`static-free/` is copied as is to `dist/static/`:

- `svg-icons.js`: the icons of the icon picker, compressed; generated with `npm run split-svgs`
  (`build/scripts/split-svg-to-js-object/main.js --free`) from the SVG icon sets in
  `build/scripts/split-svg-to-js-object/src/libs/` (Font Awesome, Line Awesome) and the Socicon icons in
  `build/scripts/socicon-to-js-object/build/object.js`. The output is
  `build/scripts/split-svg-to-js-object/build/svg-icons-free.js`.
- `web-fonts.js`: the list of Google Fonts families shown in the font picker (data).
- `fancybox/`: fancyBox 3.5.7 (GPLv3). `jquery.fancybox.min.js` has a small security change
  (captions and the `filter` option are not inserted as HTML); `jquery.fancybox.js` is its
  readable source, with the change marked by `Colibri:` comments.
- `colibri.js`, `colibri-icons-style.css` and `fonts/`: readable as they are.

## Comments

The code comments of our own source files are not part of this export. Third-party code
(see `THIRD-PARTY-LICENSES.md`) keeps its comments and license headers as they are.

## License

GPLv3 or later, see `LICENSE`. Third-party code keeps its own license: the libraries and icons
included in this repository are listed in `THIRD-PARTY-LICENSES.md`; the npm dependencies are
listed with their exact versions in `package.json` and `npm-shrinkwrap.json`, each with its own
license.
