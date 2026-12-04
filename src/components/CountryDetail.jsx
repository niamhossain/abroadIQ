import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { AGENCIES } from '../data/agencies'
import { bdt, bdtRange, living, studyCost } from '../data/countries'
import AgencyContactModal from './AgencyContactModal'
import RoadmapModal from './RoadmapModal'

const CountryDetail = ({ c, mode }) => {
    const { lang, num, t } = useLang()
    const [selectedAgency, setSelectedAgency] = useState(null)
    const [showRoadmap, setShowRoadmap] = useState(false)

    const study = mode === 'study'
    const parts = [
        ...(study ? [{ label: t.tuition, amt: c.tuition, bar: 'bg-accent' }] : []),
        { label: t.rent, amt: c.rent, bar: 'bg-secondary' },
        { label: t.food, amt: c.food, bar: 'bg-accent' },
        { label: t.transport, amt: c.transport, bar: 'bg-info' },
        { label: t.other, amt: c.other, bar: 'bg-warning' },
    ]
    const total = study ? studyCost(c) : living(c)
    const coverage = Math.min(100, Math.round((c.partTime * 12 / living(c)) * 100))

    const matchedAgencies = AGENCIES.filter((a) => a.countries.includes(c.id))
    const nearbyAgencies = matchedAgencies.length > 0 ? matchedAgencies : AGENCIES.slice(0, 3)

    return (
        <aside className="card bg-base-100 shadow-sm p-6 flex flex-col gap-5 lg:sticky lg:top-4">
            <div>
                <h3 className="text-3xl font-bold">{c.name[lang]}</h3>
                <p className="text-sm opacity-70 mb-3">{c.note[lang]}</p>
                <button
                    type="button"
                    onClick={() => setShowRoadmap(true)}
                    className="btn btn-primary btn-sm rounded-full w-full"
                >
                    🧭 {t.viewRoadmapBtn}
                </button>
            </div>

            <div>
                <div className="flex justify-between items-baseline gap-2 mb-2">
                    <h4 className="font-bold">{study ? t.yearlyCost : t.yearlyLiving}</h4>
                    {study && (
                        <span className="text-xs font-semibold text-primary">
                            {bdtRange(c.studyRange, lang)}
                        </span>
                    )}
                </div>
                <div className="flex h-3.5 rounded-full overflow-hidden gap-0.5 bg-base-200">
                    {parts.map((p) => (
                        <div key={p.label} className={p.bar} style={{ flex: `${p.amt} 1 0` }} />
                    ))}
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                    {parts.map((p) => (
                        <li key={p.label} className="flex justify-between">
                            <span className="flex items-center gap-2">
                                <span className={`w-2.5 h-2.5 rounded-sm ${p.bar}`} />
                                {p.label}
                            </span>
                            <b>{bdt(p.amt, lang)}</b>
                        </li>
                    ))}
                    <li className="flex justify-between border-t border-base-300 pt-2 text-base">
                        <b>{t.totalYear}</b>
                        <b>~{bdt(total, lang)}</b>
                    </li>
                </ul>
            </div>

            <div className="rounded-box bg-success/20 p-5">
                <div className="text-xs font-bold tracking-wide">
                    {study ? t.earningPartTime : t.earningFullTime}
                </div>
                <div className="text-xl sm:text-2xl font-bold my-1">
                    {study
                        ? `~${bdt(c.partTime, lang)} ${t.perMonth}`
                        : `${bdtRange(c.salaryRange, lang)} ${t.perYear}`}
                </div>
                <p className="text-sm">
                    {study
                        ? lang === 'bn'
                            ? `পার্ট-টাইম, সপ্তাহে প্রায় ${num(c.hrs)} ঘণ্টা পর্যন্ত। বছরে জীবনযাত্রার খরচের ~${num(coverage)}% পর্যন্ত মেটাতে পারে।`
                            : `Part-time, up to about ${num(c.hrs)} hrs a week. Could cover ~${num(coverage)}% of living costs over a year.`
                        : lang === 'bn'
                            ? `দক্ষতা ও অভিজ্ঞতা অনুযায়ী বেতন পরিবর্তিত হয়। প্রোফাইল অনুযায়ী নির্দিষ্ট হিসাব দেখতে Get Report ব্যবহার করুন।`
                            : `Varies by skill & experience. Use Get Report for a personalized estimate based on your profile.`}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div className="bg-base-200 rounded-box p-3">
                    <div className="text-xs opacity-70">{study ? t.studentVisaFee : t.workRoute}</div>
                    <div className="font-semibold">{study ? `~${bdt(c.visa, lang)}` : c.workVisa[lang]}</div>
                </div>
                <div className="bg-base-200 rounded-box p-3">
                    <div className="text-xs opacity-70">{t.mainIntake}</div>
                    <div className="font-semibold">{c.intake[lang]}</div>
                </div>
            </div>

            <div id="agencies">
                <h4 className="font-bold mb-2">{t.agenciesNearYou}</h4>
                <ul className="space-y-2">
                    {nearbyAgencies.map((a) => (
                        <li key={a.id} className="flex justify-between items-center border border-base-300 rounded-box px-3 py-2">
                            <div>
                                <div className="font-semibold">{a.name[lang]}</div>
                                <div className="text-xs opacity-70">{a.dist[lang]} {t.away}</div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedAgency(a)}
                                className="btn btn-sm btn-ghost text-primary"
                            >
                                {t.contact}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <AgencyContactModal agency={selectedAgency} onClose={() => setSelectedAgency(null)} />
            <RoadmapModal
                initialCountryId={showRoadmap ? c.id : null}
                initialMode={mode}
                onClose={() => setShowRoadmap(false)}
            />
        </aside>
    )
}

export default CountryDetail