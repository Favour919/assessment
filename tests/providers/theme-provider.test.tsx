import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeToggle } from '@/components/navigation/theme-toggle'
import { ThemeProvider } from '@/providers/theme-provider'
import { THEME_STORAGE_KEY } from '@/lib/theme/theme'

function setSystemPrefersDark(matches: boolean) {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }))
}

describe('theme toggle', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('starts from the system preference and toggles + persists the choice', async () => {
    setSystemPrefersDark(true)
    document.documentElement.classList.add('dark')
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    )

    await userEvent.click(await screen.findByRole('button', { name: 'Switch to light theme' }))

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeTruthy()
  })

  it('prefers a stored theme over the system preference', async () => {
    setSystemPrefersDark(true)
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light')
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    )

    expect(await screen.findByRole('button', { name: 'Switch to dark theme' })).toBeTruthy()
  })
})
