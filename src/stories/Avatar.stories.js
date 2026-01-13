import { fn } from 'storybook/test';
import Avatar from '../components/avatar';
import { tokens } from '../components/tokens';

export default {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The Avatar component displays user profiles with customizable appearance.

It supports four types: **default**, **with photo**, **small**, and **large**.

**Props:**
- \`initials\` (string, optional): The user initials to display.
- \`src\` (string, optional): The avatar image URL. If not provided, shows initials instead.
- \`size\` (string, optional): The avatar size. One of \`sm\`, \`md\`, \`lg\`. Defaults to \`md\`.
- \`backgroundColor\` (string, optional): The background color for the avatar.

**Usage:**
\`\`\`jsx
<Avatar initials="MP" size="md" backgroundColor="#04006c" onClose={() => {}} />
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'],
      description: "Size of the avatar: sm (small), md (medium), lg (large)"
    },
    backgroundColor: { control: 'color',
      description: "Background color for the avatar"
    },
    src: {
      description: "Image URL to display. If not provided, shows initials instead"
    },
    initials: {
      description: "User initials to display when no image is provided"
    },
  },
};

export const Default = {
  args: {
    initials: 'MP',
    size: 'md',
    backgroundColor: tokens.colors.avatar.default,
  },
};

export const WithPhoto = {
  args: {
    src: 'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZHgwaDh6OGVhcG0zYnp6bG5leWs2OTllb3lxa3puMDhrd3RyczQ2eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/OzEaUrFeQiJQ4/giphy.gif',
    size: 'md',
  },
};

export const Small = {
  args: {
    initials: 'AB',
    size: 'sm',
    backgroundColor: tokens.colors.avatar.small,
  },
};

export const Large = {
  args: {
    initials: 'XY',
    size: 'lg',
    backgroundColor: tokens.colors.avatar.large,
  },
};
