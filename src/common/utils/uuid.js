import _ from '@/common/utils/lodash';
import shortUUID from 'short-uuid';
import store from '@/store';
import Vue from 'vue';

function nextRuleId() {
  store.dispatch('sheet/RESERVE_ID');
  return store.getters['sheet/nextId'];
}

function prefixType(type) {
  return type[0];
}

function nextId(type) {
  return _.get(store.getters['page/nextIds'], type, 1);
}

function nextUuid(type = 'content', rootId = 0) {
  store.dispatch('page/RESERVE_ID', { type });
  return rootId + '-' + prefixType(type) + nextId(type);
}
let domUuid = 0;
function nextDomUuid() {
  return domUuid++;
}

function getNodeUuid(sectionId) {
  const storeData = Vue.$storeData;
  let storeOptions = { nodeId: sectionId };
  let uuid = storeData.getLocalProp('uuid', null, storeOptions);
  if (!uuid) {
    let newUuid = shortUUID.generate();
    storeData.setLocalProp('uuid', newUuid, storeOptions);
    uuid = newUuid;
  }
  return uuid;
}
export { nextRuleId, nextUuid, nextDomUuid, getNodeUuid };
