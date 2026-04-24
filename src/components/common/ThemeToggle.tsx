import { Moon, Sun, Monitor } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'

export function ThemeToggle() {
  const { theme, setTheme } = useUIStore()

  const options = [
    { value: 'light', icon: Sun, label: '浅色' },
    { value: 'dark', icon: Moon, label: '深色' },
    { value: 'system', icon: Monitor, label: '系统' },
  ] as const

  return (
    <div
      className="flex items-center gap-1 rounded-lg border p-1"
      role="group"
      aria-label="主题切换"
    >
      {options.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          title={label}
          aria-label={`切换到${label}主题`}
          aria-pressed={theme === value}
          className={`rounded-md p-1.5 transition-colors ${
            theme === value
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
          }`}
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  )
}
