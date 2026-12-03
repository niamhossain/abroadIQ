import { createPortal } from 'react-dom'
import { useLang } from '../context/LanguageContext'

const SettingsModal = ({ open, onClose }) => {
    const { lang, toggleLang, num, preferredTrack, setPreferredTrack, savedCountries, savedAgencies, t } = useLang()

    if (!open) return null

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
                <div className="flex justify-between items-start gap-3 mb-4">
                    <div>
                        <h3 className="text-2xl font-bold">{t.settingsTitle}</h3>
                        <p className="text-xs opacity-70 mt-0.5">{t.settingsSub}</p>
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

                <div className="space-y-4 bg-base-200 rounded-2xl p-4 text-sm">
                    <div className="flex items-center justify-between">
                        <span className="font-semibold">{t.defaultTrack}</span>
                        <div className="join">
                            <button
                                type="button"
                                onClick={() => setPreferredTrack('Study')}
                                className={`btn btn-xs join-item ${preferredTrack === 'Study' ? 'btn-primary' : ''}`}
                            >
                                {t.study}
                            </button>
                            <button
                                type="button"
                                onClick={() => setPreferredTrack('Work')}
                                className={`btn btn-xs join-item ${preferredTrack === 'Work' ? 'btn-primary' : ''}`}
                            >
                                {t.work}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="font-semibold">{t.currentLang}</span>
                        <button type="button" onClick={toggleLang} className="btn btn-xs btn-outline">
                            {lang === 'en' ? 'English (Switch to বাংলা)' : 'বাংলা (Switch to English)'}
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="font-semibold">{t.currencyLabel}</span>
                        <span className="badge badge-neutral badge-sm">BDT (৳) · {t.rateBadge}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-base-300 text-xs opacity-80">
                        <span>{t.countries} ({t.savedCount}): <b>{num(savedCountries.length)}</b></span>
                        <span>{t.agencies} ({t.savedCount}): <b>{num(savedAgencies.length)}</b></span>
                    </div>
                </div>

                <div className="mt-6 flex justify-end">
                    <button type="button" onClick={onClose} className="btn btn-primary btn-sm rounded-full px-6">
                        {lang === 'bn' ? 'সংরক্ষণ ও বন্ধ করুন' : 'Done'}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    )
}

export default SettingsModal