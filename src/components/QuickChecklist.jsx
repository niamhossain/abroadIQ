import { useLang } from '../context/LanguageContext'

const OPTIONS = ['Study', 'Work']

const QuickChecklist = ({ handleSelect, select }) => {
    const { t } = useLang()

    return (
        <div
            role="group"
            aria-label="Purpose"
            className="relative grid grid-cols-2 w-full max-w-64 rounded-full p-1 bg-base-100/70 border border-base-300"
        >
            <span
                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-accent
                transition-transform duration-300 ease-out ${select === 'Work' ? 'translate-x-full' : ''}`}
            />
            {OPTIONS.map((o) => (
                <button
                    key={o}
                    type="button"
                    aria-pressed={select === o}
                    onClick={() => handleSelect(o)}
                    className={`relative z-10 min-h-10 sm:min-h-11 rounded-full text-sm sm:text-base font-semibold transition-colors
                    ${select === o ? 'text-primary-content' : 'text-base-content'}`}
                >
                    {o === 'Study' ? t.study : t.work}
                </button>
            ))}
        </div>
    )
}

export default QuickChecklist