import _ from '@/common/utils/lodash';
import { getNodeSettings } from '@/common/node-structure/settings';

const createVNodeData = (
  vNode,
  { parentModel, rootModel, attrs, props, slot, disabledUi },
) => {

  let data = _.cloneDeep(vNode.data);
  if (!data) {
    data = {};
  }

  if (vNode.id) {
    let uuid;

    let nodeUuid = '';
    if (vNode.uuid) {
      uuid = vNode.uuid;
      nodeUuid = '-' + vNode.uuid;
    } else {
      uuid = vNode.id;
    }
    disabledUi = _.get(disabledUi, vNode.id, false);
    data.props = Object.assign({}, data.props, {
      disabledUi,
    });

    data.attrs = Object.assign(
      {},
      data.attrs,
      {
        previewId: vNode.id,
        'v-uuid': uuid,
        'v-previewId': vNode.id,
        hModel: simplifyModel(vNode),
        parentModelObj: simplifyModel(parentModel),
        rootModel,
      },
      attrs,
    );

    _.set(data, 'props', _.merge(data.props, props));
    _.set(data, 'key', 'hop-' + vNode.id + nodeUuid);

    let classes = [];
    if (!isLayout(vNode)) {
      classes.push('h-element');
    }
    _.set(data, 'class', classes);
  }

  if (slot) {
    _.set(data, 'slot', slot);
  }

  return data;
};

const createComponent = (vNode, h, attrs, props) => {
  if (_.isEmpty(vNode)) {
    return [];
  }

  if (_.isArray(vNode)) {
    return vNode.map(child =>
      createComponent(child, h, attrs, {
        ...props,
      }),
    );
  }

  let noSlotProps = _.omit(props, 'slot');
  let disabledUi = _.get(props, 'disabledUi', false);
  let children = [];
  if (vNode.children && vNode.children.length > 0) {
    vNode.children.forEach(child => {
      if (_.isString(child)) {
        children.push(child);
      } else {
        children.push(
          createComponent(child, h, attrs, {
            ...noSlotProps,
            parentModel: vNode,
            disabledUi,
          }),
        );
      }
    });
  }

  if (vNode.slots) {
    _.each(vNode.slots, (slot, slotName) => {
      let slotChild = createComponent(slot, h, attrs, {
        ...noSlotProps,
        parentModel: vNode,
        slot: slotName,
        disabledUi,
      });
      children.push(slotChild);
    });
  }

  let { propagate, prefixParents } = props;

  let data = createVNodeData(vNode, {
    ...props,
    attrs,
    props: {
      prefixParents: collectPrefixParents(vNode, prefixParents),
      propagate,
    },
  });

  let component = h(vNode.name, data, children);
  return component;
};

function simplifyModel(model) {
  return model;
}
const isLayout = node => {
  return _.get(getNodeSettings(node), 'isLayout', false);
};
const collectPrefixParents = (node, parents) => {
  let prefixes = _.get(getNodeSettings(node), 'prefixes', false);
  if (prefixes) {
    return [].concat(parents).concat(prefixes);
  }
  return parents;
};

export { createVNodeData, createComponent, collectPrefixParents };
