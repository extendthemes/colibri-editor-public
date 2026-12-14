import { defaultNodeStructure } from '@/common/node-structure/index';

export const archivePaginationDefaultStyle = {
  descendants: {
    paginationNumbers: {
      margin: {
        right: {
          value: 10,
          right: 'px',
        },
      },
    },
    paginationActiveNumber: {
      margin: {
        right: {
          value: 10,
          unit: 'px',
        },
      },
    },
  },
};
export const archivePaginationDefaultLocalProps = {
  stateType: '',
};

const defaultStructure = defaultNodeStructure({
  style: archivePaginationDefaultStyle,
  localProps: archivePaginationDefaultLocalProps,
});

export { defaultStructure as archivePaginationDefaultStructure };
