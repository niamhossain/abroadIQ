import { createPortal } from 'react-dom'
import { useLang } from '../context/LanguageContext'
import { bdt, bdtRange, living, toBanglaDigits } from '../data/countries'

const CompareModal = ({ countries, onClose }) => {
    const { lang, t } = useLang()

    if (!countries || countries.length < 2) return null

    const [c1, c2] = countries

    const rows = [
        { label: t.studyPerYear, v1: bdtRange(c1.studyRange, lang), v2: bdtRange(c2.studyRange, lang) },
        { label: t.yearlyLiving, v1: `~${bdt(living(c1), lang)}`, v2: `~${bdt(living(c2), lang)}` },
        { label: t.tuition, v1: `~${bdt(c1.tuition, lang)}`, v2: `~${bdt(c2.tuition, lang)}` },
        { label: t.salaryPerYear, v1: bdtRange(c1.salaryRange, lang), v2: bdtRange(c2.salaryRange, lang) },
        {
            label: t.earningPartTime,
            v1: `~${bdt(c1.partTime, lang)} ${t.perMonth} (${lang === 'bn' ? toBanglaDigits(c1.hrs) : c1.hrs}h)`,
            v2: `~${bdt(c2.partTime, lang)} ${t.perMonth} (${lang === 'bn' ? toBanglaDigits(c2.hrs) : c2.hrs}h)`,
        },
        { label: t.studentVisaFee, v1: `~${bdt(c1.visa, lang)}`, v2: `~${bdt(c2.visa, lang)}` },
        { label: t.workRoute, v1: c1.workVisa[lang], v2: c2.workVisa[lang] },
        { label: t.mainIntake, v1: c1.intake[lang], v2: c2.intake[lang] },
    ]

    return createPortal(
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-2xl rounded-3xl bg-base-100 border border-base-300 p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center gap-3 mb-4">
                    <div>
                        <h3 className="text-xl sm:text-2xl font-bold">{t.compareTitle}</h3>
                        <span className="badge badge-ghost badge-sm mt-1">{t.rateBadge}</span>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn btn-sm btn-circle btn-ghost"
                        aria-label="Close"
                    >
                        ✕
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full text-sm">
                        <thead>
                            <tr>
                                <th className="w-1/3"></th>
                                <th className="text-base font-bold text-primary">
                                    {c1.name[lang]} ({c1.code})
                                </th>
                                <th className="text-base font-bold text-secondary">
                                    {c2.name[lang]} ({c2.code})
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((r) => (
                                <tr key={r.label}>
                                    <td className="font-semibold opacity-80">{r.label}</td>
                                    <td className="font-bold">{r.v1}</td>
                                    <td className="font-bold">{r.v2}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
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

export default CompareModal