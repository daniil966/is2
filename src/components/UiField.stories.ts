import { Meta, StoryObj } from '@storybook/vue3';
import UiField from './UiField.vue';

const meta: Meta<typeof UiField> = {
  title: 'Components/UiField',
  component: UiField,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof UiField>;

export const WithLabel: Story = {
  args: {
    label: 'Field Label'
  },
  parameters: {
    storyId: 'components-uifield-withlabel'
  }
};

export const WithoutLabel: Story = {
  args: {
    label: ''
  },
  parameters: {
    storyId: 'components-uifield-withoutlabel'
  }
};