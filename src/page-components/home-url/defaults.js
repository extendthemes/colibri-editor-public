import { defaultNodeStructure } from '@/common/node-structure';

const buttonName = 'hop-home-button';
const groupName = 'hop-home-button-group';
const groupDefaultElement = {
  name: groupName,
  children: [
    {
      name: buttonName,
      ...defaultNodeStructure({
        localProps: {
          text: 'Go to Homepage!',
        },
      }),
    },
  ],
};

export { groupDefaultElement };
