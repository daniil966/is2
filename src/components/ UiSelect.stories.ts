import { Meta, StoryObj } from '@storybook/vue3';
import UiSelect from './UiSelect.vue';

const meta: Meta<typeof UiSelect> = {
  title: 'Components/UiSelect',
  component: UiSelect,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof UiSelect>;

export const Default: Story = {
  args: {
    options: [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
      { value: '3', label: 'Option 3' }
    ]
  },
  parameters: {
    storyId: 'components-uiselect-default'
  }
};

export const Disabled: Story = {
  args: {
    options: [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' }
    ],
    disabled: true
  },
  parameters: {
    storyId: 'components-uiselect-disabled'
  }
};