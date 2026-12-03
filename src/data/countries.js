export const REGIONS = ['All', 'Europe', 'Asia', 'N. America', 'Oceania']

const USD_TO_BDT = 125

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']

export const toBanglaDigits = (value) =>
    String(value).replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)])

export const bdt = (usdAmount, lang = 'en') => {
    const taka = Math.round(usdAmount * USD_TO_BDT)
    const formatted = taka.toLocaleString('en-IN')
    return `৳${lang === 'bn' ? toBanglaDigits(formatted) : formatted}`
}

export const bdtRange = ([minUsd, maxUsd], lang = 'en') =>
    `${bdt(minUsd, lang)} – ${bdt(maxUsd, lang)}`

export const COUNTRIES = [
    {
        id: 'de',
        code: 'DE',
        name: { en: 'Germany', bn: 'জার্মানি' },
        region: 'Europe',
        lang: { en: 'German / English', bn: 'জার্মান / ইংরেজি' },
        tuition: 500,
        rent: 5400,
        food: 2800,
        transport: 900,
        other: 1900,
        studyRange: [9500, 14500],
        partTime: 900,
        hrs: 20,
        salary: 45000,
        salaryRange: [34000, 58000],
        visa: 90,
        workVisa: { en: 'EU Blue Card / Opportunity Card', bn: 'ইইউ ব্লু কার্ড / অপরচুনিটি কার্ড' },
        intake: { en: 'Oct / Apr', bn: 'অক্টোবর / এপ্রিল' },
        note: {
            en: 'Public universities charge little or no tuition; you only fund a blocked living account.',
            bn: 'সরকারি বিশ্ববিদ্যালয়ে টিউশন ফি নেই বললেই চলে; শুধু জীবনযাত্রার খরচের জন্য ব্লকড অ্যাকাউন্ট দেখাতে হয়।',
        },
    },
    {
        id: 'ca',
        code: 'CA',
        name: { en: 'Canada', bn: 'কানাডা' },
        region: 'N. America',
        lang: { en: 'English / French', bn: 'ইংরেজি / ফরাসি' },
        tuition: 16000,
        rent: 8400,
        food: 3600,
        transport: 1200,
        other: 2200,
        studyRange: [24000, 38000],
        partTime: 1100,
        hrs: 24,
        salary: 52000,
        salaryRange: [38000, 68000],
        visa: 115,
        workVisa: { en: 'PGWP → Express Entry', bn: 'পিজিডব্লিউপি → এক্সপ্রেস এন্ট্রি' },
        intake: { en: 'Sep / Jan', bn: 'সেপ্টেম্বর / জানুয়ারি' },
        note: {
            en: 'Up to 3-year post-graduation work permit depending on program length.',
            bn: 'কোর্সের মেয়াদ অনুযায়ী পড়াশোনা শেষে সর্বোচ্চ ৩ বছর পর্যন্ত কাজের অনুমতি পাওয়া যায়।',
        },
    },
    {
        id: 'au',
        code: 'AU',
        name: { en: 'Australia', bn: 'অস্ট্রেলিয়া' },
        region: 'Oceania',
        lang: { en: 'English', bn: 'ইংরেজি' },
        tuition: 21000,
        rent: 10200,
        food: 4200,
        transport: 1400,
        other: 2400,
        studyRange: [30000, 45000],
        partTime: 1450,
        hrs: 24,
        salary: 60000,
        salaryRange: [44000, 76000],
        visa: 490,
        workVisa: { en: 'Temporary Graduate (485)', bn: 'টেম্পোরারি গ্র্যাজুয়েট (৪৮৫)' },
        intake: { en: 'Feb / Jul', bn: 'ফেব্রুয়ারি / জুলাই' },
        note: {
            en: 'High hourly minimum wage helps part-time earners offset living costs.',
            bn: 'ঘণ্টাপ্রতি ন্যূনতম মজুরি বেশি হওয়ায় পার্ট-টাইম কাজে জীবনযাত্রার খরচ সামলানো সহজ।',
        },
    },
    {
        id: 'jp',
        code: 'JP',
        name: { en: 'Japan', bn: 'জাপান' },
        region: 'Asia',
        lang: { en: 'Japanese / English', bn: 'জাপানি / ইংরেজি' },
        tuition: 6500,
        rent: 5000,
        food: 3000,
        transport: 900,
        other: 1500,
        studyRange: [13000, 21000],
        partTime: 950,
        hrs: 28,
        salary: 36000,
        salaryRange: [26000, 48000],
        visa: 30,
        workVisa: { en: 'Engineer / Specialist / SSW', bn: 'ইঞ্জিনিয়ার / স্পেশালিস্ট / এসএসডব্লিউ' },
        intake: { en: 'Apr / Oct', bn: 'এপ্রিল / অক্টোবর' },
        note: {
            en: 'Up to 28 hrs/week student work allowed; strong demand in tech and manufacturing.',
            bn: 'শিক্ষার্থীরা সপ্তাহে সর্বোচ্চ ২৮ ঘণ্টা কাজের সুযোগ পায়; প্রযুক্তি ও শিল্পখাতে ব্যাপক চাহিদা রয়েছে।',
        },
    },
    {
        id: 'my',
        code: 'MY',
        name: { en: 'Malaysia', bn: 'মালয়েশিয়া' },
        region: 'Asia',
        lang: { en: 'English / Malay', bn: 'ইংরেজি / মালয়' },
        tuition: 4500,
        rent: 2600,
        food: 1800,
        transport: 500,
        other: 900,
        studyRange: [8000, 14000],
        partTime: 400,
        hrs: 20,
        salary: 18000,
        salaryRange: [12000, 26000],
        visa: 60,
        workVisa: { en: 'Employment Pass / Sector Visa', bn: 'এমপ্লয়মেন্ট পাস / সেক্টর ভিসা' },
        intake: { en: 'Feb / Sep', bn: 'ফেব্রুয়ারি / সেপ্টেম্বর' },
        note: {
            en: 'Affordable English-taught degrees and branch campuses close to Bangladesh.',
            bn: 'বাংলাদেশের কাছাকাছি সাশ্রয়ী খরচে ইংরেজি মাধ্যমে ডিগ্রি ও বিদেশি বিশ্ববিদ্যালয়ের শাখা ক্যাম্পাস।',
        },
    },
    {
        id: 'hu',
        code: 'HU',
        name: { en: 'Hungary', bn: 'হাঙ্গেরি' },
        region: 'Europe',
        lang: { en: 'Hungarian / English', bn: 'হাঙ্গেরীয় / ইংরেজি' },
        tuition: 4200,
        rent: 3600,
        food: 2100,
        transport: 500,
        other: 1100,
        studyRange: [9000, 15000],
        partTime: 550,
        hrs: 24,
        salary: 22000,
        salaryRange: [16000, 32000],
        visa: 70,
        workVisa: { en: 'EU Work / Residence Permit', bn: 'ইইউ ওয়ার্ক / রেসিডেন্স পারমিট' },
        intake: { en: 'Sep / Feb', bn: 'সেপ্টেম্বর / ফেব্রুয়ারি' },
        note: {
            en: 'Stipendium Hungaricum scholarship covers tuition and stipend for selected Bangladeshi students.',
            bn: 'স্টিপেন্ডিয়াম হাঙ্গেরিকাম স্কলারশিপের মাধ্যমে নির্বাচিত বাংলাদেশি শিক্ষার্থীরা বিনামূল্যে পড়াশোনা ও ভাতা পায়।',
        },
    },
]

export const living = (c) => c.rent + c.food + c.transport + c.other
export const studyCost = (c) => c.tuition + living(c)