import { fn } from 'storybook/test';
import Button from '../components/button';

export default {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The Button component displays a clickable action. It supports two types: **Primary** and **Secondary**.

**Props:**
- \`label\` (string, required): The message to display.
- \`variant\` (string, optional): The button style. One of \`Primary\`, \`Secondary\`. Defaults to \`Primary\`.

**Usage:**
\`\`\`jsx
<Button variant="Primary" label="Click me" onClick={() => {}} />
<Button variant="Secondary" label="Cancel" onClick={() => {}} />
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: { 
      control: {type: "text"},
      description: "Text to display inside the button"
    },
    variant: { control: 'select', options: ['Primary', 'Secondary'],
      description: "Visual style of the button"
     },
  },
  args: { onClick: fn() },
};

export const Primary = {
  args: {
    variant: 'Primary',
    label: 'Primary Button',
  },
};

export const Secondary = {
  args: {
    variant: 'Secondary',
    label: 'Secondary Button',
  },
};


