import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { AGENCIES } from '../data/agencies'
import { bdt, COUNTRIES, living, studyCost, toBanglaDigits } from '../data/countries'
import AgencyContactModal from './AgencyContactModal'

const STUDENT_SPECIALIZATIONS = [
    { id: 'tech', en: 'System Engineering / Programming / IT', bn: 'সিস্টেম ইঞ্জিনিয়ারিং / প্রোগ্রামিং / আইটি' },
    { id: 'business', en: 'Business / Finance / Management', bn: 'ব্যবসা / ফিন্যান্স / ম্যানেজমেন্ট' },
    { id: 'health', en: 'Healthcare / Nursing / Life Sciences', bn: 'স্বাস্থ্যসেবা / নার্সিং / লাইফ সায়েন্স' },
    { id: 'engineering', en: 'Mechanical / Electrical / Civil Engineering', bn: 'মেকানিক্যাল / ইলেকট্রিক্যাল / সিভিল ইঞ্জিনিয়ারিং' },
]

const WORKER_TRADES = [
    { id: 'construction', en: 'Construction / Electrician / Plumbing / Welding', bn: 'নির্মাণ / ইলেকট্রিশিয়ান / প্লাম্বিং / ওয়েল্ডিং' },
    { id: 'factory', en: 'Factory / Manufacturing / Warehouse', bn: 'ফ্যাক্টরি / ম্যানুফ্যাকচারিং / ওয়্যারহাউস' },
    { id: 'hospitality', en: 'Hospitality / Hotel / Restaurant / Driving', bn: 'হসপিটালিটি / হোটেল / রেস্তোরাঁ / ড্রাইভিং' },
    { id: 'skilled_tech', en: 'Skilled IT / System Engineer / Technician', bn: 'দক্ষ আইটি / সিস্টেম ইঞ্জিনিয়ার / টেকনিশিয়ান' },
]

const STUDENT_DOCS = [
    { id: 'passport', en: 'Valid Passport (18+ months validity)', bn: 'বৈধ পাসপোর্ট (কমপক্ষে ১৮ মাস মেয়াদ)' },
    { id: 'transcripts', en: 'SSC, HSC & University Academic Transcripts', bn: 'এসএসসি, এইচএসসি ও বিশ্ববিদ্যালয়ের একাডেমিক ট্রান্সক্রিপ্ট' },
    { id: 'ielts', en: 'IELTS / TOEFL / Language Proficiency Certificate', bn: 'আইইএলটিএস / টোফেল / ভাষা দক্ষতার সনদ' },
    { id: 'solvency', en: 'Bank Solvency / Blocked Account Proof', bn: 'ব্যাংক সলভেন্সি / ব্লকড অ্যাকাউন্ট প্রমাণপত্র' },
    { id: 'sop', en: 'Statement of Purpose (SOP) & Recommendation Letters', bn: 'স্টেটমেন্ট অব পারপাস (SOP) ও সুপারিশপত্র' },
]

const WORKER_DOCS = [
    { id: 'passport', en: 'Valid MRP / e-Passport', bn: 'বৈধ এমআরপি / ই-পাসপোর্ট' },
    { id: 'nid', en: 'National ID (NID) & Birth Certificate', bn: 'জাতীয় পরিচয়পত্র (NID) ও জন্ম নিবন্ধন' },
    { id: 'medical', en: 'GAMCA / Approved Medical Fitness Certificate', bn: 'মেডিকেল ফিটনেস সার্টিফিকেট' },
    { id: 'police', en: 'Police Clearance Certificate', bn: 'পুলিশ ক্লিয়ারেন্স সার্টিফিকেট' },
    { id: 'trade_cert', en: 'Technical Training / Trade Experience Certificate', bn: 'কারিগরি প্রশিক্ষণ / কাজের অভিজ্ঞতার সনদ' },
]

const EMPTY_FORM = {
    biodata: '',
    education: '',
    specialization: 'tech',
    gradStatus: 'notGraduated',
    careerGoal: '',
    cocurricular: '',
    trade: 'construction',
    experience: '',
    budgetBdt: 1400000,
}

const GetReport = ({ onBack, user }) => {
    const { lang, t } = useLang()
    const [applicantType, setApplicantType] = useState('student')
    const [form, setForm] = useState(EMPTY_FORM)
    const [analyzing, setAnalyzing] = useState(false)
    const [report, setReport] = useState(null)
    const [selectedAgency, setSelectedAgency] = useState(null)
    const [checkedDocs, setCheckedDocs] = useState(['passport'])

    const toggleDoc = (id) => {
        setCheckedDocs((prev) => (prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]))
    }

    const switchType = (nextType) => {
        setApplicantType(nextType)
        setReport(null)
        setCheckedDocs(['passport'])
        setForm({
            ...EMPTY_FORM,
            budgetBdt: nextType === 'student' ? 1400000 : 450000,
        })
    }

    const handleAutoFill = () => {
        if (applicantType === 'student') {
            setForm({
                ...EMPTY_FORM,
                biodata:
                    lang === 'bn'
                        ? 'বয়স ২১, মেরুল বাড্ডা, ঢাকা, বাংলাদেশ। আইইএলটিএস ৭.০ এবং প্রাথমিক জার্মান (A1) দক্ষতা।'
                        : 'Age 21, Merul Badda, Dhaka, Bangladesh. IELTS 7.0, basic German (A1) proficiency.',
                education:
                    lang === 'bn'
                        ? 'বি.এসসি. ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (CSE), ব্র্যাক ইউনিভার্সিটি (সিজিপিএ ৩.৭২); এইচএসসি জিপিএ ৫.০০ (ঢাকা বোর্ড)'
                        : 'B.Sc. in Computer Science & Engineering (CSE), BRAC University (CGPA 3.72); HSC GPA 5.00 (Dhaka Board)',
                specialization: 'tech',
                gradStatus: 'notGraduated',
                careerGoal:
                    lang === 'bn'
                        ? 'সিস্টেম ইঞ্জিনিয়ারিং, ফুল-স্ট্যাক সফটওয়্যার ডেভেলপমেন্ট এবং ক্লাউড আর্কিটেকচার'
                        : 'System Engineering, Full-Stack Software Development & Cloud Architecture',
                cocurricular:
                    lang === 'bn'
                        ? 'ব্র্যাকইউ কম্পিউটার ক্লাব (BUCC) সদস্য, ন্যাশনাল হ্যাকাথন ফাইনালিস্ট এবং ওপেন-সোর্স কন্ট্রিবিউটর'
                        : 'BRAC University Computer Club (BUCC) member, National Hackathon Finalist, and Open-Source Contributor',
                budgetBdt: 1400000,
            })
        } else {
            setForm({
                ...EMPTY_FORM,
                biodata:
                    lang === 'bn'
                        ? 'নাম: মোঃ রহিম মিয়া, বয়স ২৮, নারায়ণগঞ্জ, ঢাকা। বৈধ পাসপোর্ট ও মেডিকেল ফিটনেস সম্পন্ন।'
                        : 'Name: Md. Rahim Mia, Age 28, Narayanganj, Dhaka. Valid passport and medical clearance ready.',
                education:
                    lang === 'bn'
                        ? 'কোনো প্রাতিষ্ঠানিক ডিগ্রি নেই (কারিগরি প্রশিক্ষণ সনদপ্রাপ্ত)'
                        : 'No formal academic degree (Technical Trade Certified)',
                trade: 'construction',
                experience:
                    lang === 'bn'
                        ? '৪ বছর ইন্ডাস্ট্রিয়াল ইলেকট্রিক্যাল ওয়্যারিং ও রক্ষণাবেক্ষণের বাস্তব অভিজ্ঞতা'
                        : '4 years of hands-on experience in industrial electrical wiring & maintenance',
                careerGoal:
                    lang === 'bn'
                        ? 'ইলেকট্রিশিয়ান / টেকনিক্যাল মেইনটেন্যান্স ওয়ার্কার'
                        : 'Electrician / Technical Maintenance Worker',
                budgetBdt: 450000,
            })
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setAnalyzing(true)

        setTimeout(() => {
            const budgetUsd = Number(form.budgetBdt) / 125
            const isStudent = applicantType === 'student'
            let suggestedId = 'de'

            if (isStudent) {
                if (form.specialization === 'tech') {
                    if (budgetUsd >= 22000) suggestedId = 'ca'
                    else if (budgetUsd >= 14000) suggestedId = 'jp'
                    else suggestedId = 'de'
                } else if (form.specialization === 'health') {
                    suggestedId = budgetUsd >= 25000 ? 'au' : 'hu'
                } else if (form.specialization === 'business') {
                    suggestedId = budgetUsd >= 20000 ? 'ca' : 'my'
                } else {
                    suggestedId = budgetUsd >= 15000 ? 'de' : 'my'
                }
            } else {
                if (form.trade === 'skilled_tech') {
                    suggestedId = budgetUsd >= 10000 ? 'ca' : 'de'
                } else if (budgetUsd >= 7000) {
                    suggestedId = 'hu'
                } else {
                    suggestedId = 'my'
                }
            }

            const country = COUNTRIES.find((c) => c.id === suggestedId) || COUNTRIES[0]
            const matchedAgencies = AGENCIES.filter((a) => a.countries.includes(country.id))
            const agenciesToShow = matchedAgencies.length > 0 ? matchedAgencies : AGENCIES.slice(0, 2)

            const advantages = isStudent
                ? {
                    en: [
                        `High market demand in ${country.name.en} for ${form.careerGoal || 'your specialization'}, with average annual salaries around ${bdt(country.salary, 'en')}.`,
                        `Estimated annual study + living cost (~${bdt(studyCost(country), 'en')}) aligns well with your stated budget of ${bdt(budgetUsd, 'en')}.`,
                        form.cocurricular
                            ? `Your co-curricular background (${form.cocurricular}) strengthens scholarship and university admission prospects.`
                            : `Strong post-study work pathway (${country.workVisa.en}) and part-time work allowance up to ${country.hrs} hrs/week.`,
                    ],
                    bn: [
                        `${country.name.bn}-এ ${form.careerGoal || 'আপনার বিশেষায়িত ক্ষেত্রে'} উচ্চ চাহিদা রয়েছে এবং গড় বাৎসরিক বেতন প্রায় ${bdt(country.salary, 'bn')}।`,
                        `বাৎসরিক পড়াশোনা ও জীবনযাত্রার আনুমানিক খরচ (~${bdt(studyCost(country), 'bn')}) আপনার ${bdt(budgetUsd, 'bn')} বাজেটের সাথে সামঞ্জস্যপূর্ণ।`,
                        form.cocurricular
                            ? `আপনার সহ-শিক্ষা কার্যক্রম (${form.cocurricular}) স্কলারশিপ ও বিশ্ববিদ্যালয়ে ভর্তির সুযোগ বাড়াবে।`
                            : `পড়াশোনা শেষে কাজের সুযোগ (${country.workVisa.bn}) এবং সপ্তাহে ${toBanglaDigits(country.hrs)} ঘণ্টা পার্ট-টাইম কাজের সুবিধা রয়েছে।`,
                    ],
                }
                : {
                    en: [
                        `No university degree required for ${form.careerGoal || 'this work track'} in ${country.name.en} under the ${country.workVisa.en} route.`,
                        `Your hands-on background (${form.experience || 'practical trade skills'}) matches active employer demand, with average yearly earnings around ${bdt(country.salary, 'en')}.`,
                        `Low upfront migration & visa processing cost (~${bdt(country.visa, 'en')}) fits safely within your ${bdt(budgetUsd, 'en')} budget.`,
                    ],
                    bn: [
                        `${country.name.bn}-এ ${country.workVisa.bn} রুটে ${form.careerGoal || 'এই কাজের জন্য'} কোনো প্রাতিষ্ঠানিক ডিগ্রির প্রয়োজন নেই।`,
                        `আপনার বাস্তব কাজের অভিজ্ঞতা (${form.experience || 'কারিগরি দক্ষতা'}) নিয়োগকর্তাদের চাহিদার সাথে মানানসই, যেখানে গড় বাৎসরিক আয় প্রায় ${bdt(country.salary, 'bn')}।`,
                        `কম ভিসা ও অভিবাসন খরচ (~${bdt(country.visa, 'bn')}) আপনার ${bdt(budgetUsd, 'bn')} বাজেটের মধ্যেই সম্ভব।`,
                    ],
                }

            const disadvantages = isStudent
                ? {
                    en: [
                        country.lang.en !== 'English' && country.lang.en !== 'English OK'
                            ? `Local language proficiency (${country.lang.en}) is strongly recommended for faster part-time and full-time job placement.`
                            : `Competitive admission intakes (${country.intake.en}) require applying 6–8 months in advance.`,
                        `Initial visa processing (${bdt(country.visa, 'en')}) and blocked-account/bank solvency proof require early financial documentation.`,
                    ],
                    bn: [
                        country.lang.en !== 'English' && country.lang.en !== 'English OK'
                            ? `দ্রুত পার্ট-টাইম ও ফুল-টাইম চাকরি পাওয়ার জন্য স্থানীয় ভাষা (${country.lang.bn}) জানা অত্যন্ত সহায়ক।`
                            : `প্রতিযোগিতামূলক সেশন (${country.intake.bn}) হওয়ায় ৬–৮ মাস আগে আবেদন সম্পন্ন করতে হয়।`,
                        `প্রাথমিক ভিসা প্রসেসিং (${bdt(country.visa, 'bn')}) এবং ব্যাংক সলভেন্সি ডকুমেন্ট আগেভাগে প্রস্তুত রাখতে হবে।`,
                    ],
                }
                : {
                    en: [
                        `Physical labor and shift schedules can be demanding; ensure employer contract and accommodation terms are verified before departure.`,
                        `Estimated annual living expenses (~${bdt(living(country), 'en')}) must be factored into your monthly savings plan.`,
                    ],
                    bn: [
                        `শারীরিক পরিশ্রম ও শিফট ডিউটি তুলনামূলক কঠিন হতে পারে; যাওয়ার আগে নিয়োগ চুক্তি ও আবাসন সুবিধা যাচাই করে নেওয়া জরুরি।`,
                        `বাৎসরিক জীবনযাত্রার আনুমানিক খরচ (~${bdt(living(country), 'bn')}) মাসিক সঞ্চয়ের পরিকল্পনায় রাখতে হবে।`,
                    ],
                }

            setReport({
                isStudent,
                country,
                agencies: agenciesToShow,
                advantages,
                disadvantages,
            })
            setAnalyzing(false)
        }, 900)
    }

    if (report) {
        const { isStudent, country, agencies, advantages, disadvantages } = report
        const docList = isStudent ? STUDENT_DOCS : WORKER_DOCS
        const readyCount = docList.filter((d) => checkedDocs.includes(d.id)).length
        const readyDisplay = lang === 'bn' ? toBanglaDigits(readyCount) : readyCount
        const totalDocsDisplay = lang === 'bn' ? toBanglaDigits(docList.length) : docList.length

        return (
            <section className="max-w-4xl mx-auto px-4 py-8">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
                    <button onClick={() => setReport(null)} className="btn btn-ghost btn-sm">
                        ← {lang === 'bn' ? 'তথ্য পরিবর্তন করুন' : 'Edit Inputs'}
                    </button>
                    <button onClick={onBack} className="btn btn-outline btn-sm rounded-full">
                        {t.backToDashboard}
                    </button>
                </div>

                <div className="card bg-base-100 border-2 border-primary/30 shadow-md p-6 sm:p-8 mb-8">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-4 pb-3 border-b border-base-300">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary text-primary-content grid place-items-center font-bold">
                                AI
                            </div>
                            <div>
                                <div className="font-bold text-base sm:text-lg">{t.aiReportBadge}</div>
                                <div className="text-xs opacity-70">
                                    {lang === 'bn'
                                        ? `প্রস্তুতকৃত: ${user.name} (${isStudent ? 'শিক্ষার্থী প্রোফাইল' : 'কর্মী প্রোফাইল'})`
                                        : `Generated for ${user.name} (${isStudent ? 'Student Track' : 'Worker Track'})`}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="badge badge-ghost badge-sm">{t.rateBadge}</span>
                            <span className={`badge ${isStudent ? 'badge-primary' : 'badge-secondary'} font-semibold`}>
                                {isStudent ? t.study : t.work}
                            </span>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-accent/30 border border-accent p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="text-xs font-bold uppercase tracking-wider opacity-75">{t.suggestedCountry}</div>
                            <div className="text-3xl font-bold text-primary mt-1">
                                {country.name[lang]} ({country.code})
                            </div>
                            <p className="text-sm mt-1">
                                {isStudent
                                    ? country.note[lang]
                                    : `${t.workRoute}: ${country.workVisa[lang]}`}
                            </p>
                        </div>
                        <div className="bg-base-100 rounded-xl p-3 text-sm shrink-0">
                            {isStudent ? (
                                <div>
                                    <span className="opacity-70">{t.studyPerYear}:</span>{' '}
                                    <b>~{bdt(studyCost(country), lang)}</b>
                                </div>
                            ) : (
                                <div>
                                    <span className="opacity-70">{t.yearlyLiving}:</span>{' '}
                                    <b>~{bdt(living(country), lang)}</b>
                                </div>
                            )}
                            <div>
                                <span className="opacity-70">{t.salaryPerYear}:</span>{' '}
                                <b>~{bdt(country.salary, lang)}</b>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2 mb-6">
                        <div className="rounded-2xl bg-success/15 border border-success/30 p-5">
                            <h3 className="font-bold text-lg text-success mb-3">✓ {t.advantages}</h3>
                            <ul className="space-y-2.5 text-sm list-disc pl-4">
                                {advantages[lang].map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="rounded-2xl bg-error/10 border border-error/30 p-5">
                            <h3 className="font-bold text-lg text-error mb-3">! {t.disadvantages}</h3>
                            <ul className="space-y-2.5 text-sm list-disc pl-4">
                                {disadvantages[lang].map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Interactive Document Readiness Checklist */}
                    <div className="rounded-2xl bg-base-200 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div>
                                <h3 className="font-bold text-base sm:text-lg">{t.docChecklistTitle}</h3>
                                <p className="text-xs opacity-70">{t.docChecklistSub}</p>
                            </div>
                            <span className="badge badge-primary font-bold">
                                {readyDisplay}/{totalDocsDisplay} {t.readyLabel}
                            </span>
                        </div>
                        <progress
                            className="progress progress-primary w-full mb-4"
                            value={readyCount}
                            max={docList.length}
                        ></progress>
                        <div className="grid gap-2 sm:grid-cols-2">
                            {docList.map((doc) => {
                                const isChecked = checkedDocs.includes(doc.id)
                                return (
                                    <label
                                        key={doc.id}
                                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${isChecked
                                                ? 'bg-primary/10 border-primary/40'
                                                : 'bg-base-100 border-base-300'
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            className="checkbox checkbox-primary checkbox-sm"
                                            checked={isChecked}
                                            onChange={() => toggleDoc(doc.id)}
                                        />
                                        <span className={`text-xs sm:text-sm ${isChecked ? 'line-through opacity-75' : ''}`}>
                                            {doc[lang]}
                                        </span>
                                    </label>
                                )
                            })}
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold mb-4">{t.trustedAgenciesTitle}</h2>
                    <div className="grid gap-5 md:grid-cols-2">
                        {agencies.map((a) => {
                            const ratingStr = lang === 'bn' ? toBanglaDigits(a.rating) : a.rating
                            const posRevStr = lang === 'bn' ? toBanglaDigits(a.positiveReviews) : a.positiveReviews
                            const totRevStr = lang === 'bn' ? toBanglaDigits(a.totalReviews) : a.totalReviews

                            return (
                                <div key={a.id} className="card bg-base-100 border border-base-300 shadow-sm p-5 flex flex-col justify-between gap-4">
                                    <div>
                                        <div className="flex justify-between items-start gap-2">
                                            <div>
                                                <h3 className="text-xl font-bold">{a.name[lang]}</h3>
                                                <div className="text-xs opacity-70">{a.area[lang]} · {a.dist[lang]} {t.away}</div>
                                            </div>
                                            {a.rating > 0 && (
                                                <span className="badge badge-warning font-bold">
                                                    ★ {ratingStr}/5 ({posRevStr}/{totRevStr} {t.reviewsLabel})
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap gap-1 mt-3">
                                            {a.services[lang].map((s) => (
                                                <span key={s} className="badge badge-outline badge-sm">{s}</span>
                                            ))}
                                        </div>

                                        <div className="mt-4 pt-3 border-t border-base-300">
                                            <div className="text-xs font-bold uppercase opacity-70 mb-2">
                                                {t.aiReviewOverview}
                                            </div>
                                            {a.aiSummary ? (
                                                <div className="space-y-2 text-xs">
                                                    <div className="p-2.5 rounded-lg bg-success/15">
                                                        <span className="font-bold text-success">{t.positiveLabel}: </span>
                                                        {a.aiSummary.positive[lang]}
                                                    </div>
                                                    <div className="p-2.5 rounded-lg bg-error/10">
                                                        <span className="font-bold text-error">{t.negativeLabel}: </span>
                                                        {a.aiSummary.negative[lang]}
                                                    </div>
                                                </div>
                                            ) : (
                                                <p className="text-xs italic opacity-70 bg-base-200 p-3 rounded-lg">
                                                    {t.noComments}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setSelectedAgency(a)}
                                        className="btn btn-primary btn-sm rounded-full w-full"
                                    >
                                        {t.contact}
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <AgencyContactModal agency={selectedAgency} onClose={() => setSelectedAgency(null)} />
            </section>
        )
    }

    const isStudent = applicantType === 'student'
    const minBudget = isStudent ? 600000 : 200000
    const maxBudget = isStudent ? 4500000 : 2000000
    const stepBudget = isStudent ? 100000 : 50000

    return (
        <section className="max-w-3xl mx-auto px-4 py-8">
            <button onClick={onBack} className="btn btn-ghost btn-sm mb-4">{t.backToDashboard}</button>
            <div className="card bg-base-100 border border-base-300 shadow-sm p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold">{t.reportFormTitle}</h1>
                        <p className="text-sm opacity-70 mt-1">{t.reportFormSub}</p>
                    </div>
                    <button
                        type="button"
                        onClick={handleAutoFill}
                        className="btn btn-secondary btn-sm rounded-full shrink-0"
                    >
                        {isStudent
                            ? lang === 'bn'
                                ? 'অটোফিল (শিক্ষার্থী ডেমো)'
                                : 'AutoFill (Student Demo)'
                            : lang === 'bn'
                                ? 'অটোফিল (কর্মী ডেমো)'
                                : 'AutoFill (Worker Demo)'}
                    </button>
                </div>

                <div className="mb-6">
                    <div className="text-xs font-bold uppercase opacity-70 mb-2">
                        {lang === 'bn' ? 'আবেদনকারীর ধরন নির্বাচন করুন' : 'Select Applicant Category'}
                    </div>
                    <div
                        role="group"
                        aria-label="Applicant Category"
                        className="relative grid grid-cols-2 w-full max-w-sm rounded-full p-1 bg-base-200 border border-base-300"
                    >
                        <span
                            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary
                            transition-transform duration-300 ease-out ${!isStudent ? 'translate-x-full' : ''}`}
                        />
                        <button
                            type="button"
                            onClick={() => switchType('student')}
                            className={`relative z-10 min-h-10 rounded-full text-sm font-semibold transition-colors ${isStudent ? 'text-primary-content' : 'text-base-content'
                                }`}
                        >
                            {lang === 'bn' ? 'শিক্ষার্থী (Student)' : 'Student'}
                        </button>
                        <button
                            type="button"
                            onClick={() => switchType('worker')}
                            className={`relative z-10 min-h-10 rounded-full text-sm font-semibold transition-colors ${!isStudent ? 'text-primary-content' : 'text-base-content'
                                }`}
                        >
                            {lang === 'bn' ? 'কর্মী / শ্রমিক (Worker)' : 'Worker / Labor'}
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label font-semibold text-sm">{t.biodataLabel}</label>
                        <textarea
                            required
                            rows={2}
                            className="textarea textarea-bordered w-full"
                            placeholder={
                                isStudent
                                    ? t.biodataPlaceholder
                                    : lang === 'bn'
                                        ? 'বয়স, জেলা, পাসপোর্ট বা মেডিকেল ফিটনেস তথ্য...'
                                        : 'Age, home district, passport or medical clearance status...'
                            }
                            value={form.biodata}
                            onChange={(e) => setForm({ ...form, biodata: e.target.value })}
                        />
                    </div>

                    {isStudent ? (
                        <>
                            <div>
                                <label className="label font-semibold text-sm">{t.educationLabel}</label>
                                <input
                                    required
                                    type="text"
                                    className="input input-bordered w-full"
                                    placeholder={t.educationPlaceholder}
                                    value={form.education}
                                    onChange={(e) => setForm({ ...form, education: e.target.value })}
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="label font-semibold text-sm">{t.specializationLabel}</label>
                                    <select
                                        className="select select-bordered w-full"
                                        value={form.specialization}
                                        onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                                    >
                                        {STUDENT_SPECIALIZATIONS.map((s) => (
                                            <option key={s.id} value={s.id}>{s[lang]}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="label font-semibold text-sm">{t.gradStatusLabel}</label>
                                    <select
                                        className="select select-bordered w-full"
                                        value={form.gradStatus}
                                        onChange={(e) => setForm({ ...form, gradStatus: e.target.value })}
                                    >
                                        <option value="notGraduated">{t.notGraduated}</option>
                                        <option value="graduated">{t.graduated}</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="label font-semibold text-sm">{t.careerGoalLabel}</label>
                                <input
                                    required
                                    type="text"
                                    className="input input-bordered w-full"
                                    placeholder={t.careerGoalPlaceholder}
                                    value={form.careerGoal}
                                    onChange={(e) => setForm({ ...form, careerGoal: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="label font-semibold text-sm">{t.cocurricularLabel}</label>
                                <input
                                    type="text"
                                    className="input input-bordered w-full"
                                    placeholder={t.cocurricularPlaceholder}
                                    value={form.cocurricular}
                                    onChange={(e) => setForm({ ...form, cocurricular: e.target.value })}
                                />
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="label font-semibold text-sm">
                                        {lang === 'bn' ? 'কাজের ধরন / দক্ষতা (Trade / Skill)' : 'Work Trade / Skill Sector'}
                                    </label>
                                    <select
                                        className="select select-bordered w-full"
                                        value={form.trade}
                                        onChange={(e) => setForm({ ...form, trade: e.target.value })}
                                    >
                                        {WORKER_TRADES.map((tr) => (
                                            <option key={tr.id} value={tr.id}>{tr[lang]}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="label font-semibold text-sm">
                                        {lang === 'bn' ? 'শিক্ষাগত যোগ্যতা (ঐচ্ছিক)' : 'Educational Qualification (Optional)'}
                                    </label>
                                    <input
                                        type="text"
                                        className="input input-bordered w-full"
                                        placeholder={
                                            lang === 'bn'
                                                ? 'প্রাতিষ্ঠানিক ডিগ্রি বাধ্যতামূলক নয়...'
                                                : 'Optional — leave blank if none'
                                        }
                                        value={form.education}
                                        onChange={(e) => setForm({ ...form, education: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="label font-semibold text-sm">
                                    {lang === 'bn' ? 'কাজের অভিজ্ঞতা' : 'Work Experience'}
                                </label>
                                <input
                                    required
                                    type="text"
                                    className="input input-bordered w-full"
                                    placeholder={
                                        lang === 'bn'
                                            ? 'যেমন: ৩ বছর ইলেকট্রিশিয়ান / ফ্যাক্টরি / ড্রাইভিং অভিজ্ঞতা...'
                                            : 'e.g., 3 years as Electrician / Factory Operator / Driver...'
                                    }
                                    value={form.experience}
                                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="label font-semibold text-sm">
                                    {lang === 'bn' ? 'কোন পদের জন্য যেতে চান?' : 'Target Job Role'}
                                </label>
                                <input
                                    required
                                    type="text"
                                    className="input input-bordered w-full"
                                    placeholder={
                                        lang === 'bn'
                                            ? 'যেমন: ইলেকট্রিশিয়ান, ওয়েল্ডার, হোটেল স্টাফ, টেকনিশিয়ান...'
                                            : 'e.g., Electrician, Welder, Hotel Staff, Technician...'
                                    }
                                    value={form.careerGoal}
                                    onChange={(e) => setForm({ ...form, careerGoal: e.target.value })}
                                />
                            </div>
                        </>
                    )}

                    <div>
                        <label className="label font-semibold text-sm">
                            {isStudent
                                ? t.budgetLabel
                                : lang === 'bn'
                                    ? 'ভিসা ও যাতায়াতের সর্বোচ্চ বাজেট (টাকায় ৳)'
                                    : 'Maximum Migration & Visa Budget (in BDT ৳)'}
                            : <span className="text-primary font-bold ml-1">{bdt(form.budgetBdt / 125, lang)}</span>
                        </label>
                        <input
                            type="range"
                            min={minBudget}
                            max={maxBudget}
                            step={stepBudget}
                            className="range range-primary"
                            value={form.budgetBdt}
                            onChange={(e) => setForm({ ...form, budgetBdt: Number(e.target.value) })}
                        />
                        <div className="flex justify-between text-xs opacity-60 mt-1">
                            <span>{bdt(minBudget / 125, lang)}</span>
                            <span>{bdt(((minBudget + maxBudget) / 2) / 125, lang)}</span>
                            <span>{bdt(maxBudget / 125, lang)}</span>
                        </div>
                    </div>

                    <button type="submit" disabled={analyzing} className="btn btn-primary w-full rounded-full mt-4">
                        {analyzing ? (
                            <>
                                <span className="loading loading-spinner loading-sm"></span>
                                {t.analyzingText}
                            </>
                        ) : (
                            t.submitReport
                        )}
                    </button>
                </form>
            </div>
        </section>
    )
}

export default GetReport