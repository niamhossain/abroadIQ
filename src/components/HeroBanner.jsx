import { useLang } from '../context/LanguageContext'
import QuickChecklist from './QuickChecklist.jsx'

const HeroBanner = ({ select, handleSelect }) => {
    const { t } = useLang()
    const study = select === 'Study'

    return (
        <section className="max-w-6xl mx-auto px-4 mt-6 sm:mt-10">
            <div className="rounded-4xl bg-accent/40 border-2 border-base-300 p-8 sm:p-14 flex flex-col lg:flex-row gap-10 items-center">
                <div className="flex-1">
                    <span className="badge badge-warning badge-lg mb-4">
                        {study ? t.studyBadge : t.workBadge}
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
                        {t.heroTitle1}<span className="text-primary">{t.heroTitleHighlight}</span>{study ? t.heroTitle2Study : t.heroTitle2Work}
                    </h1>
                    <p className="py-6 max-w-xl">
                        {t.heroDesc1}
                        <span className="font-bold">{t.heroDescBold}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                        <QuickChecklist handleSelect={handleSelect} select={select} />
                        <button className="btn btn-neutral rounded-full" onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}>
                            {t.getStarted}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroBanner