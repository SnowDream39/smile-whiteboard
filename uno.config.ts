import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind4({
      dark: 'media',
    }),
  ],
  theme: {
    colors: {
      primary: 'var(--md-sys-color-primary)',
      onPrimary: 'var(--md-sys-color-on-primary)',
      secondary: 'var(--md-sys-color-secondary)',
      onSecondary: 'var(--md-sys-color-on-secondary)',
      tertiary: 'var(--md-sys-color-tertiary)',
      onTertiary: 'var(--md-sys-color-on-tertiary)',
      surface: 'var(--md-sys-color-surface)',
      surfaceContainer: 'var(--md-sys-color-surface-container)',
      onSurface: 'var(--md-sys-color-on-surface)',
      error: 'var(--md-sys-color-error)',
      onError: 'var(--md-sys-color-on-error)',
    },
  },
})
