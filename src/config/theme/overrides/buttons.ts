import { ActionIcon, Button } from '@mantine/core';

export default {
  ActionIcon: ActionIcon.extend({
    defaultProps: {
      radius: 'lg',
      variant: 'outline',
    },
  }),
  Button: Button.extend({
    defaultProps: {
      radius: 'sx',
      variant: 'outline',
      bg: 'oklch(0.6009 0.043 129.98)',
    },
  }),
};
