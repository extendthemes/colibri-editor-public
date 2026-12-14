import { defaultNodeStructure } from '@/common/node-structure/index';

export const postCommentsDefaultStyle = {
  descendants: {
    disabledComments: {
      textAlign: 'center',
      margin: {
        bottom: {
          value: '0',
          unit: 'px',
        },
      },
    },
    commentAuthorName: {
      typography: {
        color: '#03a9f4',
      },
    },
    commentReply: {
      margin: {
        bottom: {
          value: '10',
          unit: 'px',
        },
      },
    },
    commentAvatar: {
      width: {
        value: '20',
        unit: 'px',
      },
      height: {
        value: '20',
        unit: 'px',
      },
    },
    commentFormInputs: {
      border: {
        top: {
          color: 'black',
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        left: {
          color: 'black',
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        right: {
          color: 'black',
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
        },
        bottom: {
          color: 'black',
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
let postCommentsDefaultLocalProps = {
  oneTitle: 'One response',
  noneTitle: 'No responses yet',
  multipleTitle: '{COMMENTS-COUNT} Responses',
  disabledTitle: 'Comments are closed',
  avatarSize: '20',
};
const postCommentsDefaultStructure = defaultNodeStructure({
  style: postCommentsDefaultStyle,
  localProps: postCommentsDefaultLocalProps,
});
export { postCommentsDefaultStructure };
