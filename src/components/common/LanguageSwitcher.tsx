import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
]

export function LanguageSwitcher() {
  const { i18n } = useTranslation()

  return (
    <div className="flex gap-2" role="group" aria-label="语言切换">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => void i18n.changeLanguage(lang.code)}
          aria-pressed={i18n.language === lang.code}
          className={`rounded px-3 py-1 text-sm transition-colors ${
            i18n.language === lang.code
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  )
}
