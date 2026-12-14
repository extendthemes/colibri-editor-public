import _ from '@/common/utils/lodash';
import { evaluateStringTemplate } from 'string-template-parser';

var definedVariables = {};

function variablesTypes(key = false) {
  let variables = {};
  let search;

  if (!key) {
    search = definedVariables;
  } else {
    search = { [key]: definedVariables[key] };
  }

  _.each(search || {}, function(val, key) {
    if (_.isFunction(val.fct)) {
      _.merge(variables, val.fct());
    }
  });

  return variables;
}

export function evaluate(str, key = false) {
  let search;
  if (!key) {
    search = definedVariables;
  } else {
    search = { [key]: definedVariables[key] };
  }
  let computedString = str;

  _.each(search || {}, function(variable, key) {
    let variables = {};
    if (_.isFunction(variable.generator)) {
      variables = variable.generator();
    }

    let pipes = variable.pipes || {};
    computedString = evaluateStringTemplate(computedString, variables, pipes);
  });
  let themeColorRegex = /\$\{[^\}]+\}/g;
  computedString.replace(themeColorRegex, '');
  return computedString;
}

export function registerVariables(key, pipes, generator) {
  definedVariables[key] = {
    generator,
    pipes,
  };
}
