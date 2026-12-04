import { useState } from 'react'
import { Link } from 'react-router-dom'
import HoverCard from '../components/HoverCard'
import RoadmapModal from '../components/RoadmapModal'
import { useLang } from '../context/LanguageContext'
import { bdt, bdtRange, COUNTRIES } from '../data/countries'

const Stat = ({ label, value }) => (
    <div className="bg-base-200 rounded-box p-3">
        <div className="text-xs opacity-70">{label}</div>
        <div className="font-semibold text-xs sm:text-sm">{value}</div>
    </div>
)

const Countries = () => {
    const { lang, num, t, savedCountries, toggleSaveCountry } = useLang()
    const [savedOnly, setSavedOnly] = useState(false)
    const [roadmapCountryId, setRoadmapCountryId] = useState(null)

    const list = COUNTRIES.filter((c) => !savedOnly || savedCountries.includes(c.id))

    return (
        <main className="max-w-6xl mx-auto px-4 py-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <Link to="/" className="btn btn-ghost btn-sm">{t.backHome}</Link>
                <span className="badge badge-outline badge-sm">{t.rateBadge}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <h1 className="text-4xl font-bold">{t.countries}</h1>
                <button
                    type="button"
                    onClick={() => setSavedOnly((p) => !p)}
                    className={`btn btn-sm rounded-full ${savedOnly ? 'btn-accent' : 'btn-outline border-base-300 bg-base-100'}`}
                >
                    ♥ {t.savedOnly} ({num(savedCountries.length)})
                </button>
            </div>
            <p className="opacity-70 mb-8">{t.countriesSubtitle}</p>

            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(265px,1fr))] items-start">
                {list.map((c) => {
                    const isSaved = savedCountries.includes(c.id)
                    return (
                        <HoverCard
                            key={c.id}
                            front={
                                <>
                                    <div className="flex items-center justify-between">
                                        <div className="w-12 h-12 rounded-xl bg-base-200 grid place-items-center font-bold text-lg">{c.code}</div>
                                        <button
                                            type="button"
                                            onClick={() => toggleSaveCountry(c.id)}
                                            className={`btn btn-sm btn-circle btn-ghost text-lg ${isSaved ? 'text-error' : 'opacity-50'}`}
                                            aria-label="Save country"
                                        >
                                            {isSaved ? '♥' : '♡'}
                                        </button>
                                    </div>
                                    <div className="text-2xl font-bold">{c.name[lang]}</div>
                                    <div className="text-sm opacity-70">{t.regions[c.region]} · {c.lang[lang]}</div>
                                    <div className="text-xs font-semibold text-primary mt-1">
                                        {bdtRange(c.salaryRange, lang)} {t.perYearSalary}
                                    </div>
                                </>
                            }
                            back={
                                <>
                                    <p className="text-sm">{c.note[lang]}</p>
                                    <div className="grid grid-cols-1 gap-2">
                                        <Stat label={t.studyPerYear} value={bdtRange(c.studyRange, lang)} />
                                        <Stat label={t.salaryPerYear} value={bdtRange(c.salaryRange, lang)} />
                                        <div className="grid grid-cols-2 gap-2">
                                            <Stat label={t.studentVisa} value={`~${bdt(c.visa, lang)}`} />
                                            <Stat label={t.mainIntake} value={c.intake[lang]} />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setRoadmapCountryId(c.id)}
                                            className="btn btn-primary btn-sm rounded-full"
                                        >
                                            🧭 {t.viewRoadmapBtn}
                                        </button>
                                        <Link to="/agencies" className="btn btn-outline btn-sm rounded-full">
                                            {t.findAgencies}
                                        </Link>
                                    </div>
                                </>
                            }
                        />
                    )
                })}
                {list.length === 0 && <div className="col-span-full card bg-base-100 p-8 opacity-70">{t.noMatch}</div>}
            </div>

            <RoadmapModal
                initialCountryId={roadmapCountryId}
                initialMode="study"
                onClose={() => setRoadmapCountryId(null)}
            />
        </main>
    )
}

export default Countries