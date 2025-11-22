import { Moon, Sun, Menu } from 'lucide-react'
import { Theme } from '@/hooks/useTheme'

interface HeaderProps {
  theme: Theme
  toggleTheme: () => void
  onMenuClick: () => void
}

export default function Header({ theme, toggleTheme, onMenuClick }: HeaderProps) {
  return (
    <header className="border-b border-sand-200 dark:border-sand-700 bg-cream-50 dark:bg-sand-800 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-sand-100 dark:hover:bg-sand-700 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-serif font-semibold text-rose-600 dark:text-rose-400">
          Aurora Journal
        </h1>
      </div>

      <button
        onClick={toggleTheme}
        className="p-2 hover:bg-sand-100 dark:hover:bg-sand-700 rounded-lg transition-colors"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? (
          <Moon className="w-5 h-5 text-sand-700 dark:text-sand-300" />
        ) : (
          <Sun className="w-5 h-5 text-sand-700 dark:text-sand-300" />
        )}
      </button>
    </header>
  )
}
