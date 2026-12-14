const PluginName = 'ColibriModifyIdPlugin';

let moduleCount = 0;

class Plugin {
  apply(compiler) {
    compiler.hooks.compilation.tap(PluginName, compilation => {
      compilation.hooks.beforeModuleIds.tap(PluginName, modules => {
        modules.forEach(module => {
          module.id = `__colibri_${moduleCount++}`;
        });
      });
    });
  }
}

module.exports = Plugin;
