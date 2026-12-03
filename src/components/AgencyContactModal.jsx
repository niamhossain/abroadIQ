import { createPortal } from 'react-dom'
import { useLang } from '../context/LanguageContext'
import { COUNTRIES, toBanglaDigits } from '../data/countries'

const AgencyContactModal = ({ agency, onClose }) => {
    const { lang, t } = useLang()

    if (!agency) return null

    const nameOf = (id) => COUNTRIES.find((c) => c.id === id)?.name[lang]
    const ratingStr = lang === 'bn' ? toBanglaDigits(agency.rating) : agency.rating
    const posRevStr = lang === 'bn' ? toBanglaDigits(agency.positiveReviews) : agency.positiveReviews
    const totRevStr = lang === 'bn' ? toBanglaDigits(agency.totalReviews) : agency.totalReviews

    return createPortal(
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-md rounded-3xl bg-base-100 border border-base-300 p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-start gap-3">
                    <div>
                        <h3 className="text-2xl font-bold">{agency.name[lang]}</h3>
                        <p className="text-xs opacity-70 mt-0.5">
                            {agency.area[lang]} · {agency.dist[lang]} {t.away}
                        </p>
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

                {agency.rating > 0 && (
                    <div className="mt-3">
                        <span className="badge badge-warning font-bold">
                            ★ {ratingStr}/5 ({posRevStr}/{totRevStr} {t.reviewsLabel})
                        </span>
                    </div>
                )}

                <div className="mt-4 space-y-2.5 bg-base-200 rounded-2xl p-4 text-sm">
                    <div className="flex justify-between gap-2">
                        <span className="opacity-70">{lang === 'bn' ? 'ফোন:' : 'Phone:'}</span>
                        <span className="font-semibold">{agency.contactInfo?.phone || '+880 17XX-XXXXXX'}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                        <span className="opacity-70">{lang === 'bn' ? 'ইমেইল:' : 'Email:'}</span>
                        <span className="font-semibold">{agency.contactInfo?.email || 'info@agency-demo.com'}</span>
                    </div>
                    <div className="flex justify-between gap-2 text-right">
                        <span className="opacity-70 shrink-0">{lang === 'bn' ? 'ঠিকানা:' : 'Address:'}</span>
                        <span className="font-semibold">
                            {agency.contactInfo?.address?.[lang] || agency.area[lang]}
                        </span>
                    </div>
                    <div className="flex justify-between gap-2 text-right">
                        <span className="opacity-70 shrink-0">{lang === 'bn' ? 'সময়সূচি:' : 'Office Hours:'}</span>
                        <span className="font-semibold">
                            {agency.contactInfo?.hours?.[lang] || 'Sat – Thu, 10:00 AM – 7:00 PM'}
                        </span>
                    </div>
                    <div className="flex justify-between gap-2">
                        <span className="opacity-70">{lang === 'bn' ? 'ওয়েবসাইট:' : 'Website:'}</span>
                        <span className="font-semibold">{agency.contactInfo?.website || 'www.agency-demo.com'}</span>
                    </div>
                </div>

                <div className="mt-4">
                    <div className="text-xs opacity-70 mb-1.5">{t.services}</div>
                    <div className="flex flex-wrap gap-1.5">
                        {agency.services[lang].map((s) => (
                            <span key={s} className="badge badge-outline badge-sm">{s}</span>
                        ))}
                    </div>
                </div>

                {agency.countries?.length > 0 && (
                    <div className="mt-3">
                        <div className="text-xs opacity-70 mb-1">{t.helpsWith}</div>
                        <div className="text-sm font-semibold">{agency.countries.map(nameOf).join(', ')}</div>
                    </div>
                )}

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

export default AgencyContactModal