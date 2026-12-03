import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { bdt, COUNTRIES, REGIONS, studyCost, toBanglaDigits } from '../data/countries'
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
    const { lang, t } = useLang()
    const study = mode === 'study'
    const [region, setRegion] = useState('All')
    const [budget, setBudget] = useState('any')
    const [selId, setSelId] = useState('de')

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
            (range.max === undefined || v < range.max)
        )
    })
    const selected = list.find((c) => c.id === selId)

    const countDisplay = lang === 'bn' ? toBanglaDigits(list.length) : list.length

    return (
        <section id="explore" className="max-w-6xl mx-auto px-4 py-14">
            <h2 className="text-3xl font-bold">{t.exploreTitle}</h2>
            <p className="opacity-70 mb-6">
                {countDisplay} {t.matchText}
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
                {REGIONS.map((r) => (
                    <Chip key={r} active={region === r} onClick={() => setRegion(r)}>{t.regions[r]}</Chip>
                ))}
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
                {budgets[mode].map((b) => (
                    <Chip key={b.id} active={budget === b.id} onClick={() => setBudget(b.id)}>{b.label}</Chip>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_380px] items-start">
                <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(210px,1fr))]">
                    {list.map((c) => (
                        <button
                            key={c.id}
                            onClick={() => setSelId(c.id)}
                            className={`card bg-base-100 p-5 text-left gap-2 border-2 shadow-sm transition
                            hover:-translate-y-1 hover:shadow-lg ${selId === c.id ? 'border-accent' : 'border-transparent'}`}
                        >
                            <div className={`w-12 h-12 rounded-xl grid place-items-center font-bold text-lg
                                ${selId === c.id ? 'bg-accent text-primary-content' : 'bg-base-200'}`}>
                                {c.code}
                            </div>
                            <div className="text-xl font-bold">{c.name[lang]}</div>
                            <div className="text-sm opacity-70">{t.regions[c.region]} · {c.lang[lang]}</div>
                            <div>
                                <b>~{bdt(value(c), lang)}</b>{' '}
                                <span className="opacity-70 text-sm">{study ? t.perYearStudy : t.perYearSalary}</span>
                            </div>
                        </button>
                    ))}
                    {list.length === 0 && (
                        <div className="col-span-full card bg-base-100 p-8 opacity-70">
                            {t.noMatch}
                        </div>
                    )}
                </div>

                {selected && <CountryDetail c={selected} mode={mode} />}
            </div>
        </section>
    )
}

export default Explorer