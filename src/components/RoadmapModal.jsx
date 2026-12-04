import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '../context/LanguageContext'
import { COUNTRIES } from '../data/countries'

const RoadmapModal = ({ initialCountryId, initialMode = 'study', onClose }) => {
    const { lang, num, t, completedSteps, toggleStep } = useLang()
    const [countryId, setCountryId] = useState(initialCountryId || 'de')
    const [track, setTrack] = useState(initialMode === 'work' ? 'work' : 'study')

    useEffect(() => {
        if (initialCountryId) setCountryId(initialCountryId)
    }, [initialCountryId])

    useEffect(() => {
        if (initialMode) setTrack(initialMode === 'work' ? 'work' : 'study')
    }, [initialMode])

    if (!initialCountryId) return null

    const country = COUNTRIES.find((c) => c.id === countryId) || COUNTRIES[0]
    const steps = country.roadmap?.[track] || []
    const doneCount = steps.filter((s) => completedSteps.includes(s.id)).length

    return createPortal(
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-3xl rounded-3xl bg-base-100 border border-base-300 p-5 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-start gap-3 mb-4">
                    <div>
                        <span className="badge badge-primary badge-sm font-semibold mb-1.5">
                            {country.name[lang]} ({country.code}) · {track === 'study' ? t.study : t.work}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold">{t.roadmapTitle}</h3>
                        <p className="text-xs sm:text-sm opacity-75 mt-0.5">{t.roadmapSub}</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn btn-sm btn-circle btn-ghost shrink-0"
                        aria-label="Close"
                    >
                        ✕
                    </button>
                </div>

                {/* Country Selector Pills + Study/Work Switch */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-base-200 rounded-2xl p-3 mb-5">
                    <div className="flex flex-wrap gap-1.5">
                        {COUNTRIES.map((c) => (
                            <button
                                key={c.id}
                                type="button"
                                onClick={() => setCountryId(c.id)}
                                className={`btn btn-xs rounded-full ${c.id === country.id ? 'btn-primary' : 'btn-ghost bg-base-100'
                                    }`}
                            >
                                {c.name[lang]}
                            </button>
                        ))}
                    </div>

                    <div className="join">
                        <button
                            type="button"
                            onClick={() => setTrack('study')}
                            className={`btn btn-xs join-item ${track === 'study' ? 'btn-accent' : 'bg-base-100'}`}
                        >
                            {t.study}
                        </button>
                        <button
                            type="button"
                            onClick={() => setTrack('work')}
                            className={`btn btn-xs join-item ${track === 'work' ? 'btn-accent' : 'bg-base-100'}`}
                        >
                            {t.work}
                        </button>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-5">
                    <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                        <span>{t.completedLabel}</span>
                        <span className="text-primary">
                            {num(doneCount)} / {num(steps.length)} ({num(Math.round((doneCount / Math.max(1, steps.length)) * 100))}%)
                        </span>
                    </div>
                    <progress
                        className="progress progress-primary w-full"
                        value={doneCount}
                        max={steps.length}
                    ></progress>
                </div>

                {/* Vertical Timeline Steps */}
                <div className="space-y-4">
                    {steps.map((step, idx) => {
                        const isDone = completedSteps.includes(step.id)
                        return (
                            <div
                                key={step.id}
                                className={`rounded-2xl border-2 p-4 transition ${isDone
                                        ? 'bg-success/10 border-success/40'
                                        : 'bg-base-100 border-base-300'
                                    }`}
                            >
                                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2.5">
                                        <span
                                            className={`w-7 h-7 rounded-full grid place-items-center text-xs font-bold shrink-0 ${isDone
                                                    ? 'bg-success text-success-content'
                                                    : 'bg-primary text-primary-content'
                                                }`}
                                        >
                                            {isDone ? '✓' : num(idx + 1)}
                                        </span>
                                        <h4 className="font-bold text-base sm:text-lg">{step.phase[lang]}</h4>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => toggleStep(step.id)}
                                        className={`btn btn-xs rounded-full ${isDone ? 'btn-success' : 'btn-outline'
                                            }`}
                                    >
                                        {isDone ? `✓ ${t.doneBadgeLabel}` : t.markDoneLabel}
                                    </button>
                                </div>

                                <p className="text-xs sm:text-sm opacity-85 leading-relaxed mb-3 pl-9">
                                    {step.detail[lang]}
                                </p>

                                <div className="flex flex-wrap gap-2 pl-9 text-xs">
                                    <span className="badge badge-ghost">
                                        ⏱ {t.estTimeLabel}: <b className="ml-1">{step.time[lang]}</b>
                                    </span>
                                    <span className="badge badge-ghost">
                                        💰 {t.estOfficialCostLabel}: <b className="ml-1">{step.costBdt[lang]}</b>
                                    </span>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="mt-6 flex justify-end">
                    <button type="button" onClick={onClose} className="btn btn-primary btn-sm rounded-full px-6">
                        {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    )
}

export default RoadmapModal