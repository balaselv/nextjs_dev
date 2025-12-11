import type { ProcessOptions } from 'postcss'

const config: ProcessOptions & { plugins: Record<string, any> } = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}

export default config
