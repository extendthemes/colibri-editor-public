import sheetRulesMigrations from '@/common/node-structure/migrations/rules';
import _ from '@/common/utils/lodash';
import compareVersions from 'compare-versions';
import store from '@/store';

const shouldRunMigration = (
  nodeSheetRule,
  { version: migrationVersion } = {},
) => {
  let version = _.get(nodeSheetRule, 'v', '0.9') + '';
  let compare = compareVersions(version, migrationVersion);
  if (compare < 0) {
    return true;
  }
  return false;
};

const updateRule = ({ style, id } = {}, version) => {
  store.dispatch('sheet/UPDATE_RULE', {
    id,
    data: { v: version, style },
    merge: false,
  });
};

const applyRuleMigrations = rule => {
  let sheetRule = rule;
  let version;
  let changed = false;
  _.each(sheetRulesMigrations, (migration, index) => {
    version = `1.${index}`;
    let { migrate, name } = migration;
    if (shouldRunMigration(sheetRule, { version })) {
      sheetRule = migrate(sheetRule);
      changed = true;
    }
  });
  if (changed) {
    updateRule({ id: rule.id, style: sheetRule.style }, version);
  }
};

export { applyRuleMigrations };
