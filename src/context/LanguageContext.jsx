import { createContext, useContext, useEffect, useState } from 'react'
import { toBanglaDigits } from '../data/countries'

const LanguageContext = createContext()

const TEXT = {
    en: {
        home: 'Home',
        countries: 'Countries',
        agencies: 'Agencies',
        profile: 'Profile',
        settings: 'Settings',
        signOut: 'Sign out',
        themeLabel: 'Theme',
        study: 'Study',
        work: 'Work',
        studyBadge: 'Study abroad, planned properly',
        workBadge: 'Work abroad, planned properly',
        heroTitle1: 'Go into the ',
        heroTitleHighlight: 'COUNTRY',
        heroTitle2Study: ' that suits your budget!',
        heroTitle2Work: ' that suits your earning goals!',
        heroDesc1: 'We compare costs, visas and earning potential, then show trusted agencies near you so ',
        heroDescBold: "YOU DON'T HAVE TO!",
        getStarted: 'Get Started',
        exploreTitle: 'Explore countries',
        matchText: 'match. Click a card for the full breakdown. Figures are sample data.',
        perYearStudy: '/ year to study',
        perYearSalary: '/ year salary',
        noMatch: 'No match yet. Try a wider range or another region.',
        anyBudget: 'Any budget',
        anySalary: 'Any salary',
        under: 'Under',
        to: 'to',
        over: 'Over',
        yearlyCost: 'Yearly cost breakdown',
        yearlyLiving: 'Yearly living costs',
        tuition: 'Tuition',
        rent: 'Rent',
        food: 'Food',
        transport: 'Transport',
        other: 'Other',
        totalYear: 'Total / year (Typical)',
        earningPartTime: 'EARNING POTENTIAL (PART-TIME)',
        earningFullTime: 'EARNING POTENTIAL (FULL-TIME)',
        perMonth: '/ month',
        perYear: '/ year',
        studentVisaFee: 'Student visa fee',
        workRoute: 'Work route',
        mainIntake: 'Main intake',
        agenciesNearYou: 'Agencies near you',
        away: 'away',
        contact: 'Contact',
        backHome: '← Back to Home',
        countriesSubtitle: 'Hover (or tap) a card for costs, earnings, visa and intake. Figures are sample data.',
        studyPerYear: 'Study / year',
        salaryPerYear: 'Salary / year',
        studentVisa: 'Student visa',
        findAgencies: 'Find agencies',
        agenciesSubtitle: 'Hover (or tap) a card for services and contact. Figures and reviews are sample data.',
        allCountries: 'All countries',
        services: 'Services',
        helpsWith: 'Helps with',
        noAgencies: 'No agencies for this country yet.',
        welcomeBack: 'Welcome back,',
        userName: 'Niam Hossain',
        dashboardSub: 'Choose an action below to plan your study or career abroad.',
        getReport: 'Get Report',
        getReportDesc: 'AI career & country match based on your profile and budget',
        findAgenciesCard: 'Find Agencies',
        findAgenciesDesc: 'Browse verified agencies with ratings & review summaries',
        exploreCountriesCard: 'Explore Countries',
        exploreCountriesDesc: 'Compare tuition, living costs, and salary in Taka',
        roadmapCard: 'Step-by-Step Guide',
        roadmapCardDesc: 'Complete process from paper collection to air ticket (no agency needed)',
        viewRoadmapBtn: 'Step-by-Step Roadmap (Paper to Flight)',
        roadmapTitle: 'From-Scratch Step-by-Step Roadmap',
        roadmapSub: 'Follow every stage from collecting papers in Bangladesh to booking your air ticket—no middleman required.',
        selectCountryLabel: 'Select Destination Country',
        estTimeLabel: 'Est. Time',
        estOfficialCostLabel: 'Est. Official Cost',
        completedLabel: 'Completed',
        markDoneLabel: 'Mark Step Done',
        doneBadgeLabel: 'Done',
        reportFormTitle: 'AI Career & Country Assessment',
        reportFormSub: 'Fill in your profile details so our AI can analyze the best destination for you.',
        biodataLabel: 'Biodata / Short Bio',
        biodataPlaceholder: 'Age, current city, language proficiency (e.g., IELTS 7.0, German A2)...',
        educationLabel: 'Educational Qualifications',
        educationPlaceholder: 'e.g., BSc in CSE (CGPA 3.65), HSC GPA 5.00...',
        specializationLabel: 'Field of Specialization',
        gradStatusLabel: 'Graduation Status',
        graduated: 'Graduated',
        notGraduated: 'Not Graduated Yet',
        careerGoalLabel: 'Where do you want to build your career?',
        careerGoalPlaceholder: 'e.g., Software Engineering, Systems Programming, Data Science...',
        cocurricularLabel: 'Extra Co-curricular Activities',
        cocurricularPlaceholder: 'e.g., Hackathon finalist, Debate club, Open-source contributor...',
        budgetLabel: 'Maximum Yearly Budget (in BDT ৳)',
        submitReport: 'Submit',
        analyzingText: 'AI is analyzing your qualifications, global job demand, and budget...',
        aiReportBadge: 'AI Assessment Report',
        suggestedCountry: 'Suggested Country',
        advantages: 'Advantages',
        disadvantages: 'Disadvantages',
        trustedAgenciesTitle: 'Suggested Trusted Agencies',
        reviewsLabel: 'reviews',
        aiReviewOverview: 'AI Overview of User Comments',
        positiveLabel: 'Positive',
        negativeLabel: 'Negative',
        noComments: 'No comments were posted by users',
        backToDashboard: '← Back to Dashboard',
        docChecklistTitle: 'Document Readiness Checklist',
        docChecklistSub: 'Tick items you already have ready for your application:',
        readyLabel: 'Ready',
        compareBtn: 'Compare',
        compareSelected: 'Compare Selected',
        compareTitle: 'Side-by-Side Country Comparison',
        clearCompare: 'Clear',
        rateBadge: '1 USD = ৳125 (Sample Rate)',
        savedOnly: 'Saved Only',
        savedCount: 'Saved',
        settingsTitle: 'User Preferences',
        settingsSub: 'Customize your AbroadIQ dashboard defaults.',
        defaultTrack: 'Preferred Track',
        currentLang: 'Language',
        currencyLabel: 'Display Currency',
        footerNote: 'AbroadIQ — Preliminary Hackathon Prototype (Sample Data for Demonstration)',
        regions: {
            All: 'All',
            Europe: 'Europe',
            Asia: 'Asia',
            'N. America': 'N. America',
            Oceania: 'Oceania',
        },
    },
    bn: {
        home: 'হোম',
        countries: 'দেশসমূহ',
        agencies: 'এজেন্সি',
        profile: 'প্রোফাইল',
        settings: 'সেটিংস',
        signOut: 'সাইন আউট',
        themeLabel: 'থিম',
        study: 'পড়াশোনা',
        work: 'কাজ',
        studyBadge: 'বিদেশে পড়াশোনা, সঠিক পরিকল্পনায়',
        workBadge: 'বিদেশে চাকরি, সঠিক পরিকল্পনায়',
        heroTitle1: 'আপনার ',
        heroTitleHighlight: 'পছন্দের দেশে',
        heroTitle2Study: ' যান সাধ্যের মধ্যেই!',
        heroTitle2Work: ' যান আয়ের লক্ষ্য অনুযায়ী!',
        heroDesc1: 'আমরা খরচ, ভিসা এবং আয়ের সম্ভাবনা তুলনা করি এবং আপনার কাছের বিশ্বস্ত এজেন্সি দেখাই, যাতে ',
        heroDescBold: 'আপনাকে ঝামেলা পোহাতে না হয়!',
        getStarted: 'শুরু করুন',
        exploreTitle: 'দেশসমূহ দেখুন',
        matchText: 'টি দেশ মিলেছে। বিস্তারিত জানতে কার্ডে ক্লিক করুন। তথ্যগুলো নমুনা মাত্র।',
        perYearStudy: '/ বছর (পড়াশোনা)',
        perYearSalary: '/ বছর (বেতন)',
        noMatch: 'কোনো দেশ পাওয়া যায়নি। অন্য রেঞ্জ বা অঞ্চল চেষ্টা করুন।',
        anyBudget: 'যেকোনো বাজেট',
        anySalary: 'যেকোনো বেতন',
        under: 'কম',
        to: 'থেকে',
        over: 'বেশি',
        yearlyCost: 'বাৎসরিক খরচের হিসাব',
        yearlyLiving: 'বাৎসরিক জীবনযাত্রার খরচ',
        tuition: 'টিউশন ফি',
        rent: 'বাসা ভাড়া',
        food: 'খাবার',
        transport: 'যাতায়াত',
        other: 'অন্যান্য',
        totalYear: 'মোট / বছর (গড় নমুনা)',
        earningPartTime: 'আয়ের সম্ভাবনা (পার্ট-টাইম)',
        earningFullTime: 'আয়ের সম্ভাবনা (ফুল-টাইম)',
        perMonth: '/ মাস',
        perYear: '/ বছর',
        studentVisaFee: 'স্টুডেন্ট ভিসা ফি',
        workRoute: 'ওয়ার্ক ভিসার ধরন',
        mainIntake: 'মূল সেশন',
        agenciesNearYou: 'আপনার কাছের এজেন্সি',
        away: 'দূরে',
        contact: 'যোগাযোগ',
        backHome: '← হোমে ফিরে যান',
        countriesSubtitle: 'খরচ, আয়, ভিসা ও সেশন দেখতে কার্ডে মাউস রাখুন বা ট্যাপ করুন। তথ্যগুলো নমুনা মাত্র।',
        studyPerYear: 'পড়াশোনা / বছর',
        salaryPerYear: 'বেতন / বছর',
        studentVisa: 'স্টুডেন্ট ভিসা',
        findAgencies: 'এজেন্সি খুঁজুন',
        agenciesSubtitle: 'সেবা ও যোগাযোগের জন্য কার্ডে মাউস রাখুন বা ট্যাপ করুন। তথ্য ও রিভিউ নমুনা মাত্র।',
        allCountries: 'সব দেশ',
        services: 'সেবাসমূহ',
        helpsWith: 'সহায়তা করে',
        noAgencies: 'এই দেশের জন্য এখনো কোনো এজেন্সি নেই।',
        welcomeBack: 'স্বাগতম,',
        userName: 'নিয়াম হোসেন',
        dashboardSub: 'বিদেশে পড়াশোনা বা ক্যারিয়ার পরিকল্পনার জন্য নিচের অপশন বেছে নিন।',
        getReport: 'রিপোর্ট পান',
        getReportDesc: 'আপনার প্রোফাইল ও বাজেট অনুযায়ী এআই দেশ ও ক্যারিয়ার পরামর্শ',
        findAgenciesCard: 'এজেন্সি খুঁজুন',
        findAgenciesDesc: 'রেটিং ও রিভিউ সারসংক্ষেপসহ বিশ্বস্ত এজেন্সি দেখুন',
        exploreCountriesCard: 'দেশসমূহ দেখুন',
        exploreCountriesDesc: 'টাকায় টিউশন ফি, থাকা-খাওয়ার খরচ ও বেতন তুলনা করুন',
        roadmapCard: 'ধাপে ধাপে গাইড',
        roadmapCardDesc: 'কাগজপত্র সংগ্রহ থেকে বিমান টিকিট পর্যন্ত সম্পূর্ণ প্রক্রিয়া (এজেন্সি ছাড়াই)',
        viewRoadmapBtn: 'ধাপে ধাপে রোডম্যাপ (কাগজপত্র থেকে ফ্লাইট)',
        roadmapTitle: 'শুরু থেকে শেষ পর্যন্ত ধাপে ধাপে রোডম্যাপ',
        roadmapSub: 'বাংলাদেশে কাগজপত্র সংগ্রহ থেকে শুরু করে বিমানের টিকিট কাটা পর্যন্ত প্রতিটি ধাপ নিজেই জানুন।',
        selectCountryLabel: 'গন্তব্য দেশ নির্বাচন করুন',
        estTimeLabel: 'আনুমানিক সময়',
        estOfficialCostLabel: 'সরকারি/দাপ্তরিক খরচ',
        completedLabel: 'সম্পন্ন',
        markDoneLabel: 'ধাপ সম্পন্ন চিহ্নিত করুন',
        doneBadgeLabel: 'সম্পন্ন',
        reportFormTitle: 'এআই ক্যারিয়ার ও দেশ মূল্যায়ন',
        reportFormSub: 'আপনার তথ্য দিন যাতে আমাদের এআই আপনার জন্য সেরা দেশ বিশ্লেষণ করতে পারে।',
        biodataLabel: 'বায়োডাটা / সংক্ষিপ্ত পরিচিতি',
        biodataPlaceholder: 'বয়স, বর্তমান শহর, ভাষার দক্ষতা (যেমন: IELTS 7.0, German A2)...',
        educationLabel: 'শিক্ষাগত যোগ্যতা',
        educationPlaceholder: 'যেমন: বিএসসি ইন সিএসই (সিজিপিএ ৩.৬৫), এইচএসসি জিপিএ ৫.০০...',
        specializationLabel: 'বিশেষায়িত ক্ষেত্র (Specialization)',
        gradStatusLabel: 'স্নাতক অবস্থা',
        graduated: 'স্নাতক সম্পন্ন',
        notGraduated: 'এখনো স্নাতক সম্পন্ন হয়নি',
        careerGoalLabel: 'কোন ক্ষেত্রে ক্যারিয়ার গড়তে চান?',
        careerGoalPlaceholder: 'যেমন: সফটওয়্যার ইঞ্জিনিয়ারিং, সিস্টেম প্রোগ্রামিং, ডেটা সায়েন্স...',
        cocurricularLabel: 'সহ-শিক্ষা কার্যক্রম (Co-curricular)',
        cocurricularPlaceholder: 'যেমন: হ্যাকাথন ফাইনালিস্ট, বিতর্ক ক্লাব, ভলান্টিয়ারিং...',
        budgetLabel: 'সর্বোচ্চ বাৎসরিক বাজেট (টাকায় ৳)',
        submitReport: 'সাবমিট করুন',
        analyzingText: 'এআই আপনার যোগ্যতা, বৈশ্বিক চাকরির চাহিদা এবং বাজেট বিশ্লেষণ করছে...',
        aiReportBadge: 'এআই মূল্যায়ন রিপোর্ট',
        suggestedCountry: 'প্রস্তাবিত দেশ',
        advantages: 'সুবিধাসমূহ',
        disadvantages: 'অসুবিধাসমূহ',
        trustedAgenciesTitle: 'প্রস্তাবিত বিশ্বস্ত এজেন্সিসমূহ',
        reviewsLabel: 'রিভিউ',
        aiReviewOverview: 'পূর্ববর্তী ব্যবহারকারীদের মন্তব্যের এআই সারসংক্ষেপ',
        positiveLabel: 'ইতিবাচক',
        negativeLabel: 'নেতিবাচক',
        noComments: 'ব্যবহারকারীদের দ্বারা কোনো মন্তব্য পোস্ট করা হয়নি',
        backToDashboard: '← ড্যাশবোর্ডে ফিরে যান',
        docChecklistTitle: 'প্রয়োজনীয় কাগজপত্রের চেকলিস্ট',
        docChecklistSub: 'আবেদনের জন্য যেসব কাগজপত্র প্রস্তুত আছে সেগুলোতে টিক দিন:',
        readyLabel: 'প্রস্তুত',
        compareBtn: 'তুলনা করুন',
        compareSelected: 'নির্বাচিত দেশ তুলনা করুন',
        compareTitle: 'পাশাপাশি দেশের তুলনা',
        clearCompare: 'মুছুন',
        rateBadge: '১ USD = ৳১২৫ (নমুনা হার)',
        savedOnly: 'সংরক্ষিত',
        savedCount: 'সংরক্ষিত',
        settingsTitle: 'ব্যবহারকারীর পছন্দসমূহ',
        settingsSub: 'আপনার AbroadIQ ড্যাশবোর্ডের ডিফল্ট সেটিংস পরিবর্তন করুন।',
        defaultTrack: 'পছন্দের ধরন',
        currentLang: 'ভাষা',
        currencyLabel: 'মুদ্রা',
        footerNote: 'AbroadIQ — প্রিলিমিনারি হ্যাকাথন প্রোটোটাইপ (প্রদর্শনের জন্য নমুনা তথ্য)',
        regions: {
            All: 'সব',
            Europe: 'ইউরোপ',
            Asia: 'এশিয়া',
            'N. America': 'উত্তর আমেরিকা',
            Oceania: 'ওশেনিয়া',
        },
    },
}

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState('en')
    const [theme, setTheme] = useState(() => localStorage.getItem('abroadiq_theme') || 'forest')
    const [homeResetKey, setHomeResetKey] = useState(0)

    const [savedCountries, setSavedCountries] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('abroadiq_saved_countries')) || []
        } catch {
            return []
        }
    })
    const [savedAgencies, setSavedAgencies] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('abroadiq_saved_agencies')) || []
        } catch {
            return []
        }
    })
    const [completedSteps, setCompletedSteps] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('abroadiq_completed_steps')) || []
        } catch {
            return []
        }
    })
    const [preferredTrack, setPreferredTrack] = useState(() => {
        return localStorage.getItem('abroadiq_track') || 'Study'
    })

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('abroadiq_theme', theme)
    }, [theme])

    useEffect(() => {
        localStorage.setItem('abroadiq_saved_countries', JSON.stringify(savedCountries))
    }, [savedCountries])

    useEffect(() => {
        localStorage.setItem('abroadiq_saved_agencies', JSON.stringify(savedAgencies))
    }, [savedAgencies])

    useEffect(() => {
        localStorage.setItem('abroadiq_completed_steps', JSON.stringify(completedSteps))
    }, [completedSteps])

    useEffect(() => {
        localStorage.setItem('abroadiq_track', preferredTrack)
    }, [preferredTrack])

    const toggleLang = () => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))
    const toggleTheme = () => setTheme((prev) => (prev === 'forest' ? 'emerald' : 'forest'))
    const resetHome = () => setHomeResetKey((k) => k + 1)

    const num = (value) => (lang === 'bn' ? toBanglaDigits(value) : String(value))

    const toggleSaveCountry = (id) => {
        setSavedCountries((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    }

    const toggleSaveAgency = (id) => {
        setSavedAgencies((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    }

    const toggleStep = (stepId) => {
        setCompletedSteps((prev) => (prev.includes(stepId) ? prev.filter((x) => x !== stepId) : [...prev, stepId]))
    }

    return (
        <LanguageContext.Provider
            value={{
                lang,
                toggleLang,
                theme,
                toggleTheme,
                homeResetKey,
                resetHome,
                num,
                t: TEXT[lang],
                savedCountries,
                toggleSaveCountry,
                savedAgencies,
                toggleSaveAgency,
                completedSteps,
                toggleStep,
                preferredTrack,
                setPreferredTrack,
            }}
        >
            <div style={{ fontFamily: lang === 'bn' ? "'Noto Sans Bengali', sans-serif" : undefined }}>
                {children}
            </div>
        </LanguageContext.Provider>
    )
}

export const useLang = () => useContext(LanguageContext)