import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { bdt, bdtRange, COUNTRIES, REGIONS, studyCost, toBanglaDigits } from '../data/countries'
import CompareModal from './CompareModal'
import CountryDetail from './CountryDetail'

const Chip = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        aria-pressed={active}
        className={`btn rounded-full ${active ? 'btn-accent' : 'btn-outline border-base-300 bg-base-100'}`}
    >
        {children}
    </button>
)

const Explorer = ({ mode }) => {
    const { lang, t, savedCountries, toggleSaveCountry } = useLang()
    const study = mode === 'study'
    const [region, setRegion] = useState('All')
    const [budget, setBudget] = useState('any')
    const [selId, setSelId] = useState('de')
    const [savedOnly, setSavedOnly] = useState(false)
    const [compareIds, setCompareIds] = useState([])
    const [showCompare, setShowCompare] = useState(false)

    const toggleCompare = (e, id) => {
        e.stopPropagation()
        setCompareIds((prev) => {
            if (prev.includes(id)) return prev.filter((x) => x !== id)
            if (prev.length >= 2) return [prev[1], id]
            return [...prev, id]
        })
    }

    const budgets = {
        study: [
            { id: 'any', label: t.anyBudget },
            { id: 'low', label: `${t.under} ${bdt(12000, lang)}`, max: 12000 },
            { id: 'mid', label: `${bdt(12000, lang)} ${t.to} ${bdt(20000, lang)}`, min: 12000, max: 20000 },
            { id: 'high', label: `${t.over} ${bdt(20000, lang)}`, min: 20000 },
        ],
        work: [
            { id: 'any', label: t.anySalary },
            { id: 'low', label: `${t.under} ${bdt(30000, lang)}`, max: 30000 },
            { id: 'mid', label: `${bdt(30000, lang)} ${t.to} ${bdt(50000, lang)}`, min: 30000, max: 50000 },
            { id: 'high', label: `${t.over} ${bdt(50000, lang)}`, min: 50000 },
        ],
    }

    const value = (c) => (study ? studyCost(c) : c.salary)
    const range = budgets[mode].find((b) => b.id === budget)
    const list = COUNTRIES.filter((c) => {
        const v = value(c)
        return (
            (region === 'All' || c.region === region) &&
            (range.min === undefined || v >= range.min) &&
            (range.max === undefined || v < range.max) &&
            (!savedOnly || savedCountries.includes(c.id))
        )
    })
    const selected = list.find((c) => c.id === selId) || list[0]
    const comparedCountries = compareIds.map((id) => COUNTRIES.find((c) => c.id === id)).filter(Boolean)

    const countDisplay = lang === 'bn' ? toBanglaDigits(list.length) : list.length

    return (
        <section id="explore" className="max-w-6xl mx-auto px-4 py-14">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h2 className="text-3xl font-bold">{t.exploreTitle}</h2>
                <span className="badge badge-outline badge-sm font-medium">{t.rateBadge}</span>
            </div>
            <p className="opacity-70 mb-6">
                {countDisplay} {t.matchText}
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
                {REGIONS.map((r) => (
                    <Chip key={r} active={region === r} onClick={() => setRegion(r)}>{t.regions[r]}</Chip>
                ))}
                <Chip active={savedOnly} onClick={() => setSavedOnly((p) => !p)}>
                    ♥ {t.savedOnly} ({lang === 'bn' ? toBanglaDigits(savedCountries.length) : savedCountries.length})
                </Chip>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                <div className="flex flex-wrap gap-2">
                    {budgets[mode].map((b) => (
                        <Chip key={b.id} active={budget === b.id} onClick={() => setBudget(b.id)}>{b.label}</Chip>
                    ))}
                </div>

                {compareIds.length > 0 && (
                    <div className="flex items-center gap-2 bg-base-100 border border-primary/40 rounded-full px-3 py-1.5 shadow-xs">
                        <span className="text-xs font-semibold">
                            {comparedCountries.map((c) => c.name[lang]).join(' vs ')}
                        </span>
                        {compareIds.length === 2 && (
                            <button
                                type="button"
                                onClick={() => setShowCompare(true)}
                                className="btn btn-primary btn-xs rounded-full"
                            >
                                {t.compareSelected}
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => setCompareIds([])}
                            className="btn btn-ghost btn-xs rounded-full"
                        >
                            {t.clearCompare}
                        </button>
                    </div>
                )}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_380px] items-start">
                <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(235px,1fr))]">
                    {list.map((c) => {
                        const isSaved = savedCountries.includes(c.id)
                        const isComparing = compareIds.includes(c.id)
                        const rangePair = study ? c.studyRange : c.salaryRange
                        return (
                            <div
                                key={c.id}
                                role="button"
                                tabIndex={0}
                                onClick={() => setSelId(c.id)}
                                onKeyDown={(e) => e.key === 'Enter' && setSelId(c.id)}
                                className={`card bg-base-100 p-5 text-left gap-2 border-2 shadow-sm transition cursor-pointer
                                hover:-translate-y-1 hover:shadow-lg ${selected?.id === c.id ? 'border-accent' : 'border-transparent'}`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`w-12 h-12 rounded-xl grid place-items-center font-bold text-lg
                                        ${selected?.id === c.id ? 'bg-accent text-primary-content' : 'bg-base-200'}`}>
                                        {c.code}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={(e) => toggleCompare(e, c.id)}
                                            className={`btn btn-xs rounded-full ${isComparing ? 'btn-primary' : 'btn-ghost'}`}
                                        >
                                            {isComparing ? '✓' : '+'} {t.compareBtn}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                toggleSaveCountry(c.id)
                                            }}
                                            className={`btn btn-xs btn-circle btn-ghost text-base ${isSaved ? 'text-error' : 'opacity-50'}`}
                                            aria-label="Save country"
                                        >
                                            {isSaved ? '♥' : '♡'}
                                        </button>
                                    </div>
                                </div>
                                <div className="text-xl font-bold">{c.name[lang]}</div>
                                <div className="text-sm opacity-70">{t.regions[c.region]} · {c.lang[lang]}</div>
                                <div className="pt-1">
                                    <div className="text-sm sm:text-base font-bold">{bdtRange(rangePair, lang)}</div>
                                    <div className="opacity-70 text-xs">{study ? t.perYearStudy : t.perYearSalary}</div>
                                </div>
                            </div>
                        )
                    })}
                    {list.length === 0 && (
                        <div className="col-span-full card bg-base-100 p-8 opacity-70">
                            {t.noMatch}
                        </div>
                    )}
                </div>

                {selected && <CountryDetail c={selected} mode={mode} />}
            </div>

            <CompareModal countries={showCompare ? comparedCountries : null} onClose={() => setShowCompare(false)} />
        </section>
    )
}

export default Explorer