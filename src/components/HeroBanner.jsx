import { useLang } from '../context/LanguageContext'
import QuickChecklist from './QuickChecklist.jsx'

const HeroBanner = ({ select, handleSelect }) => {
    const { t } = useLang()
    const study = select === 'Study'

    return (
        <section className="max-w-6xl mx-auto px-3 sm:px-4 mt-4 sm:mt-10">
            <div className="rounded-2xl sm:rounded-4xl bg-accent/40 border-2 border-base-300 p-5 sm:p-10 lg:p-14 flex flex-col lg:flex-row gap-6 lg:gap-10 items-center">
                <div className="flex-1 w-full text-center lg:text-left">
                    <span className="badge badge-warning badge-sm sm:badge-lg h-auto py-1.5 px-3 text-center whitespace-normal mb-3 sm:mb-4">
                        {study ? t.studyBadge : t.workBadge}
                    </span>
                    <h1 className="text-2xl min-[380px]:text-3xl sm:text-5xl font-bold leading-snug sm:leading-tight">
                        {t.heroTitle1}<span className="text-primary">{t.heroTitleHighlight}</span>{study ? t.heroTitle2Study : t.heroTitle2Work}
                    </h1>
                    <p className="py-4 sm:py-6 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base">
                        {t.heroDesc1}
                        <span className="font-bold">{t.heroDescBold}</span>
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-2">
                        <QuickChecklist handleSelect={handleSelect} select={select} />
                        <button
                            className="btn btn-neutral rounded-full w-full max-w-64 sm:w-auto px-6"
                            onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            {t.getStarted}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroBanner