import { defaultNodeStructure } from '@/common/node-structure/index';

export const postCommentFormDefaultStyle = {
  descendants: {
    commentFormInputs: {
      border: {
        top: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        right: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        bottom: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        left: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
      },
    },
  },
};

const postCommentFormDefaultStructure = defaultNodeStructure({
  style: postCommentFormDefaultStyle,
});
export { postCommentFormDefaultStructure };
