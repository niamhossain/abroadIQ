export const REGIONS = ['All', 'Europe', 'Asia', 'N. America', 'Oceania']

export const COUNTRIES = [
    {
        id: 'de',
        code: 'DE',
        name: { en: 'Germany', bn: 'জার্মানি' },
        region: 'Europe',
        lang: { en: 'German', bn: 'জার্মান' },
        tuition: 500,
        rent: 5000,
        food: 3000,
        transport: 900,
        other: 2100,
        partTime: 900,
        hrs: 20,
        salary: 45000,
        visa: 75,
        workVisa: { en: 'Opportunity Card', bn: 'অপরচুনিটি কার্ড' },
        intake: { en: 'Oct / Apr', bn: 'অক্টোবর / এপ্রিল' },
        note: {
            en: 'Low tuition at public universities; strong in engineering.',
            bn: 'সরকারি বিশ্ববিদ্যালয়ে কম টিউশন ফি; ইঞ্জিনিয়ারিংয়ে বেশ ভালো।',
        },
    },
    {
        id: 'hu',
        code: 'HU',
        name: { en: 'Hungary', bn: 'হাঙ্গেরি' },
        region: 'Europe',
        lang: { en: 'English OK', bn: 'ইংরেজি চলে' },
        tuition: 4500,
        rent: 2900,
        food: 1800,
        transport: 500,
        other: 1300,
        partTime: 600,
        hrs: 24,
        salary: 24000,
        visa: 90,
        workVisa: { en: 'Guest worker permit', bn: 'গেস্ট ওয়ার্কার পারমিট' },
        intake: { en: 'Sep', bn: 'সেপ্টেম্বর' },
        note: {
            en: 'Scholarship options for international students.',
            bn: 'আন্তর্জাতিক শিক্ষার্থীদের জন্য স্কলারশিপের সুযোগ রয়েছে।',
        },
    },
    {
        id: 'my',
        code: 'MY',
        name: { en: 'Malaysia', bn: 'মালয়েশিয়া' },
        region: 'Asia',
        lang: { en: 'English OK', bn: 'ইংরেজি চলে' },
        tuition: 4000,
        rent: 2000,
        food: 1300,
        transport: 400,
        other: 800,
        partTime: 450,
        hrs: 20,
        salary: 14000,
        visa: 60,
        workVisa: { en: 'Employment Pass', bn: 'এমপ্লয়মেন্ট পাস' },
        intake: { en: 'Feb / Sep', bn: 'ফেব্রুয়ারি / সেপ্টেম্বর' },
        note: {
            en: 'Affordable, with many international campuses.',
            bn: 'সাশ্রয়ী খরচ এবং অনেক আন্তর্জাতিক ক্যাম্পাস রয়েছে।',
        },
    },
    {
        id: 'jp',
        code: 'JP',
        name: { en: 'Japan', bn: 'জাপান' },
        region: 'Asia',
        lang: { en: 'Japanese', bn: 'জাপানি' },
        tuition: 5000,
        rent: 4000,
        food: 2400,
        transport: 900,
        other: 1700,
        partTime: 800,
        hrs: 28,
        salary: 32000,
        visa: 30,
        workVisa: { en: 'Engineer / Specialist', bn: 'ইঞ্জিনিয়ার / স্পেশালিস্ট' },
        intake: { en: 'Apr / Oct', bn: 'এপ্রিল / অক্টোবর' },
        note: {
            en: 'Language school pathways into university.',
            bn: 'ল্যাঙ্গুয়েজ স্কুলের মাধ্যমে বিশ্ববিদ্যালয়ে ভর্তির সুযোগ।',
        },
    },
    {
        id: 'ca',
        code: 'CA',
        name: { en: 'Canada', bn: 'কানাডা' },
        region: 'N. America',
        lang: { en: 'English / French', bn: 'ইংরেজি / ফরাসি' },
        tuition: 17000,
        rent: 5000,
        food: 2800,
        transport: 1000,
        other: 2200,
        partTime: 1300,
        hrs: 24,
        salary: 52000,
        visa: 110,
        workVisa: { en: 'Skilled worker route', bn: 'স্কিলড ওয়ার্কার রুট' },
        intake: { en: 'Sep / Jan', bn: 'সেপ্টেম্বর / জানুয়ারি' },
        note: {
            en: 'Post-study work options; higher tuition.',
            bn: 'পড়াশোনা শেষে কাজের সুযোগ; টিউশন ফি তুলনামূলক বেশি।',
        },
    },
    {
        id: 'au',
        code: 'AU',
        name: { en: 'Australia', bn: 'অস্ট্রেলিয়া' },
        region: 'Oceania',
        lang: { en: 'English', bn: 'ইংরেজি' },
        tuition: 22000,
        rent: 6000,
        food: 3200,
        transport: 1200,
        other: 2600,
        partTime: 1700,
        hrs: 24,
        salary: 55000,
        visa: 450,
        workVisa: { en: 'Skills in Demand visa', bn: 'স্কিলস ইন ডিমান্ড ভিসা' },
        intake: { en: 'Feb / Jul', bn: 'ফেব্রুয়ারি / জুলাই' },
        note: {
            en: 'Large student cities; highest overall cost here.',
            bn: 'বড় স্টুডেন্ট সিটি; এখানে সামগ্রিক খরচ সবচেয়ে বেশি।',
        },
    },
]

const USD_TO_BDT = 125

export const toBanglaDigits = (str) =>
    String(str).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])

export const living = (c) => c.rent + c.food + c.transport + c.other
export const studyCost = (c) => living(c) + c.tuition

export const bdt = (n, lang = 'en') => {
    const taka = Math.round(n * USD_TO_BDT)
    const formatted = taka.toLocaleString('en-IN')
    return '৳' + (lang === 'bn' ? toBanglaDigits(formatted) : formatted)
}