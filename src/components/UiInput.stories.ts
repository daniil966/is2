import { Meta, StoryObj } from '@storybook/vue3';
import UiInput from './UiInput.vue';

const meta: Meta<typeof UiInput> = {
  title: 'Components/UiInput',
  component: UiInput,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof UiInput>;

export const Default: Story = {
  args: {
    type: 'text',
    placeholder: 'Enter text...'
  },
  parameters: {
    storyId: 'components-uiinput-default'
  }
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password...'
  },
  parameters: {
    storyId: 'components-uiinput-password'
  }
};