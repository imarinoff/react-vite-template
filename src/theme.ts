import { createTheme, MantineColorsTuple } from '@mantine/core'

const primaryColor: MantineColorsTuple = [
  '#eef3ff',
  '#dce4f5',
  '#b9c7e2',
  '#94a8d0',
  '#748dc1',
  '#5f7cb8',
  '#5474b4',
  '#44639f',
  '#39588f',
  '#2d4b81'
]

export const theme = createTheme({
  primaryColor: 'blue',
  colors: {
    primary: primaryColor,
  },
  fontFamily: 'Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
  headings: {
    fontFamily: 'Oswald, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
  },
  defaultRadius: 'md',
  cursorType: 'pointer',
  loader: 'bars',
  respectReducedMotion: true,
  focusRing: 'auto',
  autoContrast: true,
  luminanceThreshold: 0.3,
  components: {
    Button: {
      defaultProps: {
        variant: 'filled',
      },
    },
    TextInput: {
      defaultProps: {
        variant: 'filled',
      },
    },
    Card: {
      defaultProps: {
        shadow: 'sm',
        radius: 'md',
        withBorder: true,
      },
    },
  },
})
