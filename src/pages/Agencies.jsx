import { useState } from 'react'
import { Link } from 'react-router-dom'
import AgencyContactModal from '../components/AgencyContactModal'
import HoverCard from '../components/HoverCard'
import { useLang } from '../context/LanguageContext'
import { AGENCIES } from '../data/agencies'
import { COUNTRIES, toBanglaDigits } from '../data/countries'

const Agencies = () => {
    const { lang, t, savedAgencies, toggleSaveAgency } = useLang()
    const [country, setCountry] = useState('all')
    const [savedOnly, setSavedOnly] = useState(false)
    const [selectedAgency, setSelectedAgency] = useState(null)

    const list = AGENCIES.filter(
        (a) =>
            (country === 'all' || a.countries.includes(country)) &&
            (!savedOnly || savedAgencies.includes(a.id))
    )
    const nameOf = (id) => COUNTRIES.find((c) => c.id === id)?.name[lang]

    return (
        <main className="max-w-6xl mx-auto px-4 py-10">
            <Link to="/" className="btn btn-ghost btn-sm mb-4">{t.backHome}</Link>
            <h1 className="text-4xl font-bold">{t.agenciesNearYou}</h1>
            <p className="opacity-70 mb-6">{t.agenciesSubtitle}</p>

            <div className="flex flex-wrap gap-2 mb-8">
                <button onClick={() => setCountry('all')} aria-pressed={country === 'all'}
                    className={`btn rounded-full ${country === 'all' ? 'btn-primary' : 'btn-outline border-base-300 bg-base-100'}`}>
                    {t.allCountries}
                </button>
                {COUNTRIES.map((c) => (
                    <button key={c.id} onClick={() => setCountry(c.id)} aria-pressed={country === c.id}
                        className={`btn rounded-full ${country === c.id ? 'btn-primary' : 'btn-outline border-base-300 bg-base-100'}`}>
                        {c.name[lang]}
                    </button>
                ))}
                <button
                    type="button"
                    onClick={() => setSavedOnly((p) => !p)}
                    className={`btn rounded-full ${savedOnly ? 'btn-accent' : 'btn-outline border-base-300 bg-base-100'}`}
                >
                    ♥ {t.savedOnly} ({lang === 'bn' ? toBanglaDigits(savedAgencies.length) : savedAgencies.length})
                </button>
            </div>

            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(280px,1fr))] items-start">
                {list.map((a) => {
                    const ratingStr = lang === 'bn' ? toBanglaDigits(a.rating) : a.rating
                    const posRevStr = lang === 'bn' ? toBanglaDigits(a.positiveReviews) : a.positiveReviews
                    const totRevStr = lang === 'bn' ? toBanglaDigits(a.totalReviews) : a.totalReviews
                    const isSaved = savedAgencies.includes(a.id)

                    return (
                        <HoverCard
                            key={a.id}
                            front={
                                <>
                                    <div className="flex justify-between items-center gap-2">
                                        <div className="w-12 h-12 rounded-full bg-secondary text-secondary-content grid place-items-center font-bold text-lg">
                                            {a.name.en.replace(/[^A-Za-z]/g, '').charAt(0) || 'A'}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            {a.rating > 0 && (
                                                <span className="badge badge-warning badge-sm font-bold">
                                                    ★ {ratingStr}/5 ({posRevStr}/{totRevStr})
                                                </span>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => toggleSaveAgency(a.id)}
                                                className={`btn btn-sm btn-circle btn-ghost text-lg ${isSaved ? 'text-error' : 'opacity-50'}`}
                                                aria-label="Save agency"
                                            >
                                                {isSaved ? '♥' : '♡'}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="text-xl font-bold">{a.name[lang]}</div>
                                    <div className="text-sm opacity-70">{a.area[lang]} · {a.dist[lang]} {t.away}</div>
                                </>
                            }
                            back={
                                <>
                                    <div>
                                        <div className="text-xs opacity-70 mb-1">{t.services}</div>
                                        <div className="flex flex-wrap gap-1">
                                            {a.services[lang].map((s) => <span key={s} className="badge badge-outline">{s}</span>)}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs opacity-70 mb-1">{t.helpsWith}</div>
                                        <div className="text-sm font-semibold">{a.countries.map(nameOf).join(', ')}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs opacity-70 mb-1">{t.aiReviewOverview}</div>
                                        {a.aiSummary ? (
                                            <div className="space-y-1.5 text-xs">
                                                <div className="p-2 rounded bg-success/15">
                                                    <b className="text-success">{t.positiveLabel}:</b> {a.aiSummary.positive[lang]}
                                                </div>
                                                <div className="p-2 rounded bg-error/10">
                                                    <b className="text-error">{t.negativeLabel}:</b> {a.aiSummary.negative[lang]}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="text-xs italic opacity-70">{t.noComments}</div>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedAgency(a)}
                                        className="btn btn-primary btn-sm rounded-full"
                                    >
                                        {t.contact}
                                    </button>
                                </>
                            }
                        />
                    )
                })}
                {list.length === 0 && <div className="col-span-full card bg-base-100 p-8 opacity-70">{t.noAgencies}</div>}
            </div>

            <AgencyContactModal agency={selectedAgency} onClose={() => setSelectedAgency(null)} />
        </main>
    )
}

export default Agencies