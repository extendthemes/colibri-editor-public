import { defaultNodeStructure } from '@/common/node-structure';

const buttonName = 'hop-post-read-more';
const groupName = 'hop-post-read-more-group';
const groupDefaultElement = {
  name: groupName,
  children: [
    {
      name: buttonName,
      ...defaultNodeStructure({
        localProps: {
          text: 'Read more',
        },
      }),
    },
  ],
};

export { groupDefaultElement };
