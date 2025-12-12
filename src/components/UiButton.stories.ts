import { Meta, StoryObj } from '@storybook/vue3';
import UiButton from './UiButton/UiButton.vue';

const meta: Meta<typeof UiButton> = {
  title: 'Components/UiButton',
  component: UiButton,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof UiButton>;

export const Primary: Story = {
  args: {
    primary: true,
    default: 'Primary Button'
  },
  parameters: {
    storyId: 'components-uibutton-primary'
  }
};

export const Secondary: Story = {
  args: {
    primary: false,
    default: 'Secondary Button'
  },
  parameters: {
    storyId: 'components-uibutton-secondary'
  }
};