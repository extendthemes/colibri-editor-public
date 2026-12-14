var fs = require('fs');
var path = require('path');
var glob = require("glob")
var util = require('util');
var _ = require("lodash")
if (process.argv.length < 2) {
  exit;
}

global.top = {}
global.document = {
  domain: ""
}
let folder = path.resolve(process.argv[2])
require('babel-register')({
  presets: [["env", {loose: false}]],
  cache: false,
  ignore: function (filename) {
    if (filename.match(/node_modules/) && !filename.match(/deepdash-es/)) {
      return true;
    } else {
      return false;
    }
  }
})

const moduleAlias = require('module-alias')
moduleAlias.addAlias('@', path.resolve(folder, '..'));


const normalizeFile = (file) => {
  return path.posix.normalize(file).replace(/[\\]+/g, '/').replace(/[\/]+/g, '/');
}

console.log('parsing', folder)

_.mixin({'pascalCase': _.flow(_.camelCase, _.upperFirst)});


function getComponentNames(f) {
  let content = fs.readFileSync(f) + "";
  let names = {};
  let components;
  try {
    components = JSON.parse(content || "{}");
  } catch (e) {
    console.error(f, content, e);
  }
  if (components) {
    _.each(components, (component, name) => {
      names[name.replace("hop-", "").replace('"', "").toUpperCase().replace(/-/g, '_')] = name;
    })
  }
  return names;
}

function generateComponentsList() {
  globSync(folder + "/**/component.json", function (files) {
    let imp = ['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/'];
    let elements = {};
    files.forEach((f) => {
      let nPath = path.normalize(path.relative(folder, f));
      let rel = nPath.replace(/\\/g, '/');
      ;
      imp.push(`import './${rel}';`);
      let spl = rel.split('/');
      let name = spl[spl.length - 2];
      _.merge(elements, getComponentNames(f));
    });

    imp.push(['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/']);
    fs.writeFileSync(path.resolve(folder, 'components-list.js'), [`const ELEMENTS = ${util.inspect(elements, false, 2, false)};\r\nexport {ELEMENTS}; `].join('\n'));
  });

}

const PRO_ONLY_FOLDERS = ['swiper', 'slideshow-gallery'];

function folderIsProOnly(file) {
  let componentFolder = normalizeFile(path.relative(folder, file)).split('/')[0];
  if (PRO_ONLY_FOLDERS.indexOf(componentFolder) !== -1) {
    return true;
  }
  let jsonFile = path.resolve(folder, componentFolder, 'component.json');
  if (!fs.existsSync(jsonFile)) {
    return false;
  }
  let components = _.values(JSON.parse(fs.readFileSync(jsonFile) + "" || "{}"));
  return components.length > 0 && _.every(components, (component) => {
    return _.isArray(component.includeIn) && component.includeIn.indexOf('pro') !== -1;
  });
}

function pushImport(imp, file, line) {
  if (folderIsProOnly(file)) {
    imp.push("/* #if pro */", line, "/* #endif */");
  } else {
    imp.push(line);
  }
}

function bundleComponentsScss() {
  globSync(folder + "/*/ui/ui.scss", function (files) {
    let imp = ['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/'];
    files.forEach((f) => {
      let rel = path.normalize(path.relative(folder, f)).replace(/\\/g, '/');
      ;
      pushImport(imp, f, `@import '${rel}';`);
    });

    imp.push(['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/']);

    fs.writeFileSync(path.resolve(folder, 'components-ui.scss'), imp.join('\r\n'));
  });

  globSync(folder + "/*/component.scss", function (files) {
    let imp = ['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/'];
    files.forEach((f) => {
      let rel = path.normalize(path.relative(folder, f)).replace(/\\/g, '/');
      ;
      pushImport(imp, f, `@import '${rel}';`);
    });

    imp.push(['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/']);

    fs.writeFileSync(path.resolve(folder, 'components.scss'), imp.join('\r\n'));
  });
}

function bundleComponentsRuntimeScripts() {
  globSync(folder + "/*/component.js", function (files) {
    let imp = ['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/'];
    files.forEach((f) => {

      let scriptFolder = path.relative(folder, f);
      if (scriptFolder.includes('base')) {
        return;
      }
      let rel = path.normalize(path.relative(folder, f)).replace(/\\/g, '/');
      ;
      console.log('script path', rel);
      pushImport(imp, f, `import './${rel}';`);
    });

    imp.push(['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/']);

    fs.writeFileSync(path.resolve(folder, 'scripts.js'), imp.join('\r\n'));
  });

}

function bundleComponentsPreviewHandlers() {
  globSync(folder + "/*/preview-handler.js", function (files) {
    let imp = ['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/'];
    files.forEach((f) => {

      let scriptFolder = path.relative(folder, f);
      if (scriptFolder.includes('base')) {
        return;
      }
      let rel = path.normalize(path.relative(folder, f)).replace(/\\/g, '/');
      ;
      console.log('script path', rel);
      imp.push(`import './${rel}';`);
    });

    imp.push(['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/']);

    fs.writeFileSync(path.resolve(folder, 'preview-handlers.js'), imp.join('\r\n'));
  });

}

const chunks = [
  {name: 'blog', match: '/blog'},
  {name: 'widget', match: '/widget'},
  {name: 'woocommerce', match: '/woocommerce', disabled: true},
]

let registeredComponents = {}


function getComponentsImport(definition, relPath, type) {
  let byChunk = {};
  _.each(definition, (component, name) => {
    let includeIn = _.get(component, 'includeIn', []);

    if (includeIn === false) {
      return;
    }

    if (!includeIn.length) {
      includeIn = [true];
    }

    _.set(registeredComponents, name + ".includeIn", includeIn);


    _.each(component, (groupComponents, groupName) => {
      if (type !== groupName) {
        return;
      }
      _.each(groupComponents, (componentFile, componentName) => {

        let componentIncludeIn = [].concat(includeIn);
        if (type == "panels" && componentName == "style") {
          componentIncludeIn.push("pro");
        }

        componentIncludeIn = _.uniq(componentIncludeIn);
        let startIf = "/* #if " + componentIncludeIn.join(" && ") + " */";
        let endIf = "/* #endif */";

        if (componentFile.match(/^\./)) {
          componentFile = "./" + normalizeFile(relPath + componentFile.replace(/^\./, ''));
        }

        let pName = _.pascalCase(name);
        let pComponentName = _.pascalCase(componentName);
        let componentFullName = (pName != pComponentName) ? pName + pComponentName : pName;
        let webpackChunkName = type;
        let disabled = false;
        _.each(chunks, (chunk) => {
          if (componentFile.match(new RegExp(chunk.match))) {
            webpackChunkName = chunk.name;
            return false;
          }
        });

        if (disabled) {
          return;
        }

        let componentImports = [];
        if (startIf) {
          componentImports.push(startIf);
        }
        componentImports.push(`/** ${componentName} start **/`);

        if (type == "components") {
          componentImports.push(`import ${componentFullName} from '${componentFile}';`);
          componentImports.push(`ColibriRegisteredComponents['${componentFullName}'] = ${componentFullName};`);
          componentImports.push(`resolveComponent('${componentFullName}',  ColibriRegisteredComponents['${componentFullName}'])`);
        } else {

          componentImports.push(
            `ColibriRegisteredComponents['${componentFullName}'] = (resolve) => {
  import(/* webpackChunkName: "${webpackChunkName}" */ '${componentFile}').then((result) => {
    resolveComponent('${componentFullName}',  result.default);
    resolve(result.default);
  })
}`);
        }

        componentImports.push(`/** ${componentName} end **/\r\n`);

        if (endIf) {
          componentImports.push(endIf);
        }

        if (!_.has(byChunk, webpackChunkName)) {
          byChunk[webpackChunkName] = [];
        }

        byChunk[webpackChunkName] = byChunk[webpackChunkName].concat(componentImports);

      });
    });
  })
  return byChunk;
}

function generateComponentsDefinitions(type = "components") {
  globSync(folder + "/**/component.json", function (files) {
    let imp = ['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/'];
    imp.push('import Vue from \'vue\';');
    imp.push('import { resolveComponent } from \'@/page-components/base/register/resolved-components.js\';\n');
    imp.push('let ColibriRegisteredComponents = {};');
    imp.push('export { ColibriRegisteredComponents };\r\n');
    let byChunk = {};
    files.forEach((f) => {
      let json;
      let content = fs.readFileSync(f) + "";
      try {
        json = JSON.parse(content || "{}");
      } catch (e) {
        console.error(f, content, e);
      }

      if (json) {
        let componentFile = './' + normalizeFile(path.dirname(path.relative(folder, f)));
        let componentsImport = getComponentsImport(json, componentFile, type);
        _.each(componentsImport, (imports, chunkName) => {
          byChunk[chunkName] = [].concat(byChunk[chunkName]).concat(imports);
        })
      }
    });

    _.each(byChunk, (imports, chunkName) => {
      imp.push('/** start chunk ' + chunkName + ' **/');
      imp.push(imports.join('\r\n'));
      imp.push('/** end chunk ' + chunkName + ' **/');
    })

    imp.push(['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/']);

    fs.writeFileSync(path.resolve(folder, type + '-definitions.js'), imp.join('\r\n'));
  });
}

const globSync = (pattern, clbk) => {
  let files = glob(pattern, {sync: true});
  clbk(files);
}


function getExportedFiles() {
  console.log(registeredComponents);
  let exportedFiles = [];
  globSync(folder + "/**/component.json", function (files) {
    files.forEach((f) => {
      let folder = path.dirname(f);
      let exportFile = path.resolve(folder, 'export.js');
      if (fs.existsSync(exportFile)) {
        var exported = [].concat(require(exportFile).default);
        _.each(exported, (exportedItem) => {
          let component = _.get(registeredComponents, [exportedItem.name], false)
          let includeIn = _.get(component, 'includeIn', []);
          exportedFiles.push({file: exportFile, includeIn});
        });
      }
    });
  });
  return _.uniqBy(exportedFiles, "file");
}

function generateComponentsJs() {
  let files = getExportedFiles();
  console.log('files', files);
  let index = 0;
  let imp = ['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/'];
  imp.push(`import { registerComponents } from '@/page-components/base/register';`);
  imp.push(`let components = [];`);
  imp.push(`let options = {}; 
  /* #if !pro */ 
    options = { pro: true } 
  /* #endif */`);
  files.forEach(({file, includeIn}) => {
    let nPath = path.normalize(path.relative(folder, file));
    let rel = nPath.replace(/\\/g, '/');
    let name = `component_${index}`;
    let startIf = "/* #if 1 */";
    let endIf = "/* #endif */";

    if (includeIn.indexOf("internal") != -1) {
      startIf = "/* #if internal */"
    }

    if (includeIn.indexOf("pro") != -1 || folderIsProOnly(file)) {
      startIf = "/* #if pro */"
    }

    let optionsString = "{}";
    if (includeIn.indexOf("pro") != -1) {
      optionsString = `options`
    }

    imp.push(startIf);
    imp.push(`import ${name} from './${rel}';`);
    imp.push(`registerComponents(${name}, ${optionsString});`);
    imp.push(endIf);
    index++;
  });
  imp.push(['/** GENERATED FILE ! DO NOT MODIFY, run generate-bundle task**/']);
  fs.writeFileSync(path.resolve(folder, 'components.js'), imp.join('\r\n'));
}

generateComponentsDefinitions("components");
generateComponentsDefinitions("panels");

bundleComponentsRuntimeScripts();
bundleComponentsPreviewHandlers();
generateComponentsJs();
bundleComponentsScss()
generateComponentsList();
