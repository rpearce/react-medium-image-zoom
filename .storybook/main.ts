import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  typescript: {
    check: false,
  },
  storySorts: [
    {
      order: [
        'Introduction',
        'Galleries',
        '<img>',
        '<svg>',
        '<picture>',
        '<figure>',
        'Custom Controls',
      ],
    },
  ],
}
export default config
