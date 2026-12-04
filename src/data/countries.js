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
        roadmap: {
            study: [
                {
                    id: 'de-s1',
                    phase: { en: 'Step 1 · Paper Collection & Attestation', bn: 'ধাপ ১ · কাগজপত্র সংগ্রহ ও সত্যায়ন' },
                    time: { en: '2–4 Weeks', bn: '২–৪ সপ্তাহ' },
                    costBdt: { en: '৳6,000 – ৳12,000', bn: '৳৬,০০০ – ৳১২,০০০' },
                    detail: {
                        en: 'Apply for a 10-year e-Passport (NID/Birth Certificate required). Collect SSC, HSC, and Bachelor transcripts/certificates, get Board/UGC verification, and attest copies at the Ministry of Foreign Affairs (MoFA), Dhaka.',
                        bn: '১০ বছর মেয়াদী ই-পাসপোর্ট করুন। এসএসসি, এইচএসসি ও অনার্সের ট্রান্সক্রিপ্ট ও সনদ সংগ্রহ করে শিক্ষা বোর্ড/ইউজিসি এবং পররাষ্ট্র মন্ত্রণালয় (MoFA) থেকে সত্যায়িত করুন।',
                    },
                },
                {
                    id: 'de-s2',
                    phase: { en: 'Step 2 · IELTS & German A1/A2 Prep', bn: 'ধাপ ২ · আইইএলটিএস ও জার্মান ভাষা প্রস্তুতি' },
                    time: { en: '1–3 Months', bn: '১–৩ মাস' },
                    costBdt: { en: '৳28,000 – ৳45,000', bn: '৳২৮,০০০ – ৳৪৫,০০০' },
                    detail: {
                        en: 'Take IELTS (target 6.5+) for English-taught programs and optionally complete Goethe-Institut A1/A2 for daily life and part-time jobs. Draft your CV (Europass format), SOP, and 2 Recommendation Letters.',
                        bn: 'ইংরেজি মাধ্যমের কোর্সের জন্য আইইএলটিএস (৬.৫+) দিন এবং পার্ট-টাইম চাকরির সুবিধার্থে গ্যেটে ইনস্টিটিউট থেকে জার্মান A1/A2 শিখুন। Europass সিভি, SOP ও ২টি রিকমেন্ডেশন লেটার তৈরি করুন।',
                    },
                },
                {
                    id: 'de-s3',
                    phase: { en: 'Step 3 · University & Uni-Assist Application', bn: 'ধাপ ৩ · বিশ্ববিদ্যালয় ও Uni-Assist আবেদন' },
                    time: { en: '4–8 Weeks', bn: '৪–৮ সপ্তাহ' },
                    costBdt: { en: '৳10,000 – ৳20,000', bn: '৳১০,০০০ – ৳২০,০০০' },
                    detail: {
                        en: 'Shortlist public universities on DAAD.de and submit applications directly or via Uni-Assist before Jan 15 (Summer) or Jul 15 (Winter) to receive your Offer Letter.',
                        bn: 'DAAD.de থেকে সরকারি বিশ্ববিদ্যালয় বাছাই করে সরাসরি অথবা Uni-Assist-এর মাধ্যমে আবেদন করুন এবং অফার লেটার সংগ্রহ করুন।',
                    },
                },
                {
                    id: 'de-s4',
                    phase: { en: 'Step 4 · Blocked Account & Health Insurance', bn: 'ধাপ ৪ · ব্লকড অ্যাকাউন্ট ও স্বাস্থ্য বীমা' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳14,80,000 (Refundable Living Fund)', bn: '৳১৪,৮০,০০০ (নিজের খরচের জন্য ফেরতযোগ্য)' },
                    detail: {
                        en: 'Open a German Blocked Account (Expatrio / Fintiba) via a Bangladeshi student file bank and transfer the required yearly living deposit (~€11,904), plus activate German student health insurance (TK/AOK).',
                        bn: 'বাংলাদেশের ব্যাংকের স্টুডেন্ট ফাইলের মাধ্যমে জার্মান ব্লকড অ্যাকাউন্ট (Expatrio/Fintiba) খুলে বাৎসরিক জীবনযাত্রার টাকা জমা দিন এবং জার্মান হেলথ ইন্স্যুরেন্স চালু করুন।',
                    },
                },
                {
                    id: 'de-s5',
                    phase: { en: 'Step 5 · German Embassy Visa Appointment & Biometrics', bn: 'ধাপ ৫ · জার্মান দূতাবাসে ভিসা ও বায়োমেট্রিক্স' },
                    time: { en: '4–10 Weeks', bn: '৪–১০ সপ্তাহ' },
                    costBdt: { en: '৳11,250 (€75 Visa Fee)', bn: '৳১১,২৫০ (€৭৫ ভিসা ফি)' },
                    detail: {
                        en: 'Join the German Embassy Dhaka / VFS appointment waitlist early, attend the visa interview with originals, blocked-account confirmation, and offer letter, and submit biometrics.',
                        bn: 'ঢাকাস্থ জার্মান দূতাবাস / VFS-এ অ্যাপয়েন্টমেন্ট নিয়ে মূল কাগজপত্র, ব্লকড অ্যাকাউন্ট কনফার্মেশন ও অফার লেটারসহ ইন্টারভিউ এবং বায়োমেট্রিক্স দিন।',
                    },
                },
                {
                    id: 'de-s6',
                    phase: { en: 'Step 6 · Student Accommodation, Air Ticket & Departure', bn: 'ধাপ ৬ · বাসা বুকিং, বিমান টিকিট ও যাত্রা' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳85,000 – ৳1,35,000', bn: '৳৮৫,০০০ – ৳১,৩৫,০০০' },
                    detail: {
                        en: 'Once the visa sticker arrives, book student dorm/WG housing, buy a student-fare air ticket (Qatar/Emirates/Turkish Airlines with extra baggage), carry €300–€500 cash for first-week expenses, and fly!',
                        bn: 'ভিসা পাওয়ার পর স্টুডেন্ট ডর্ম বা শেয়ার্ড বাসা নিশ্চিত করুন, অতিরিক্ত লাগেজ সুবিধাসহ স্টুডেন্ট এয়ার টিকিট কাটুন এবং প্রথম সপ্তাহের খরচের জন্য ইউরো সাথে নিয়ে যাত্রা করুন।',
                    },
                },
            ],
            work: [
                {
                    id: 'de-w1',
                    phase: { en: 'Step 1 · Passport, NID & Experience Papers', bn: 'ধাপ ১ · পাসপোর্ট, এনআইডি ও অভিজ্ঞতার সনদ' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳6,000 – ৳10,000', bn: '৳৬,০০০ – ৳১০,০০০' },
                    detail: {
                        en: 'Ensure e-Passport has 18+ months validity. Gather academic/trade certificates, employment letters, and police clearance certificate.',
                        bn: 'কমপক্ষে ১৮ মাস মেয়াদী ই-পাসপোর্ট, কারিগরি/শিক্ষাগত সনদ, পূর্বের কাজের অভিজ্ঞতার সার্টিফিকেট এবং পুলিশ ক্লিয়ারেন্স সংগ্রহ করুন।',
                    },
                },
                {
                    id: 'de-w2',
                    phase: { en: 'Step 2 · Qualification Recognition (ZAB / Anabin)', bn: 'ধাপ ২ · যোগ্যতা যাচাই (ZAB / Anabin)' },
                    time: { en: '4–8 Weeks', bn: '৪–৮ সপ্তাহ' },
                    costBdt: { en: '৳25,000 – ৳30,000', bn: '৳২৫,০০০ – ৳৩০,০০০' },
                    detail: {
                        en: 'Verify your degree or vocational trade on Anabin or apply for a Statement of Comparability (ZAB) required for EU Blue Card / Opportunity Card.',
                        bn: 'Anabin পোর্টালে আপনার ডিগ্রি বা কারিগরি সনদ যাচাই করুন অথবা ZAB থেকে তুলনামূলক সনদের জন্য আবেদন করুন।',
                    },
                },
                {
                    id: 'de-w3',
                    phase: { en: 'Step 3 · German Job Offer / Opportunity Card Prep', bn: 'ধাপ ৩ · চাকরির অফার বা অপরচুনিটি কার্ড প্রস্তুতি' },
                    time: { en: '1–3 Months', bn: '১–৩ মাস' },
                    costBdt: { en: '৳0 – ৳15,000', bn: '৳০ – ৳১৫,০০০' },
                    detail: {
                        en: 'Apply directly on Make-it-in-Germany, LinkedIn, or StepStone for a signed employment contract—or prepare Opportunity Card points (language + experience + financial proof).',
                        bn: 'Make-it-in-Germany, LinkedIn বা StepStone-এ আবেদন করে চাকরির চুক্তিপত্র সংগ্রহ করুন অথবা অপরচুনিটি কার্ডের পয়েন্ট ও ব্যাংক সলভেন্সি প্রস্তুত করুন।',
                    },
                },
                {
                    id: 'de-w4',
                    phase: { en: 'Step 4 · National Work Visa & BMET Smart Card', bn: 'ধাপ ৪ · ওয়ার্ক ভিসা ও বিএমইটি স্মার্ট কার্ড' },
                    time: { en: '4–8 Weeks', bn: '৪–৮ সপ্তাহ' },
                    costBdt: { en: '৳15,000 – ৳22,000', bn: '৳১৫,০০০ – ৳২২,০০০' },
                    detail: {
                        en: 'Submit your employment contract and Federal Employment Agency approval at the German Embassy Dhaka, then complete BMET registration and immigration clearance card.',
                        bn: 'ঢাকাস্থ জার্মান দূতাবাসে চাকরির চুক্তিপত্র জমা দিয়ে ভিসা নিন এবং প্রবাসী কল্যাণ ও বিএমইটি (BMET) থেকে ইমিগ্রেশন ক্লিয়ারেন্স কার্ড সংগ্রহ করুন।',
                    },
                },
                {
                    id: 'de-w5',
                    phase: { en: 'Step 5 · Travel Insurance, Air Ticket & Arrival', bn: 'ধাপ ৫ · ভ্রমণ বীমা, বিমান টিকিট ও যাত্রা' },
                    time: { en: '1–2 Weeks', bn: '১–২ সপ্তাহ' },
                    costBdt: { en: '৳90,000 – ৳1,40,000', bn: '৳৯০,০০০ – ৳১,৪০,০০০' },
                    detail: {
                        en: 'Arrange incoming travel health insurance, confirm initial accommodation with your employer, book a one-way flight to Frankfurt/Munich/Berlin, and register address (Anmeldung) upon arrival.',
                        bn: 'ট্রাভেল হেলথ ইন্স্যুরেন্স করুন, নিয়োগকর্তার সাথে আবাসন নিশ্চিত করে বিমান টিকিট কাটুন এবং পৌঁছে সিটি অফিসে ঠিকানা নিবন্ধন করুন।',
                    },
                },
            ],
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
        roadmap: {
            study: [
                {
                    id: 'ca-s1',
                    phase: { en: 'Step 1 · Passport, Academic Papers & IELTS/PTE', bn: 'ধাপ ১ · পাসপোর্ট, একাডেমিক কাগজ ও আইইএলটিএস' },
                    time: { en: '1–2 Months', bn: '১–২ মাস' },
                    costBdt: { en: '৳32,000 – ৳40,000', bn: '৳৩২,০০০ – ৳৪০,০০০' },
                    detail: {
                        en: 'Prepare e-Passport, sealed SSC/HSC/University transcripts, and complete IELTS Academic (6.5 overall, no band below 6.0) or PTE.',
                        bn: 'ই-পাসপোর্ট, সিলগালাকৃত একাডেমিক ট্রান্সক্রিপ্ট প্রস্তুত করুন এবং আইইএলটিএস (৬.৫+) বা পিটিই সম্পন্ন করুন।',
                    },
                },
                {
                    id: 'ca-s2',
                    phase: { en: 'Step 2 · DLI University Admission & PAL', bn: 'ধাপ ২ · বিশ্ববিদ্যালয়ে আবেদন ও PAL সংগ্রহ' },
                    time: { en: '4–8 Weeks', bn: '৪–৮ সপ্তাহ' },
                    costBdt: { en: '৳12,000 – ৳20,000', bn: '৳১২,০০০ – ৳২০,০০০' },
                    detail: {
                        en: 'Apply to a Designated Learning Institution (DLI), pay the tuition deposit upon receiving your Letter of Acceptance (LOA), and obtain your Provincial Attestation Letter (PAL).',
                        bn: 'অনুমোদিত প্রতিষ্ঠানে (DLI) আবেদন করে অফার লেটার (LOA) পাওয়ার পর টিউশন ডিপোজিট জমা দিন এবং প্রাদেশিক সত্যায়ন পত্র (PAL) সংগ্রহ করুন।',
                    },
                },
                {
                    id: 'ca-s3',
                    phase: { en: 'Step 3 · Financial Proof & Upfront Medical', bn: 'ধাপ ৩ · ব্যাংক সলভেন্সি ও মেডিকেল পরীক্ষা' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳12,000 – ৳18,000 (Medical Fee)', bn: '৳১২,০০০ – ৳১৮,০০০ (মেডিকেল ফি)' },
                    detail: {
                        en: 'Prepare 4–6 months bank statements, sponsor tax/income papers, and complete an upfront medical exam at an IRCC-approved panel clinic in Dhaka (IOM / Green Crescent).',
                        bn: '৪–৬ মাসের ব্যাংক স্টেটমেন্ট, স্পনসরের আয়কর নথি তৈরি করুন এবং ঢাকার অনুমোদিত প্যানেল ক্লিনিকে মেডিকেল পরীক্ষা সম্পন্ন করুন।',
                    },
                },
                {
                    id: 'ca-s4',
                    phase: { en: 'Step 4 · IRCC Study Permit & VFS Biometrics', bn: 'ধাপ ৪ · স্টাডি পারমিট আবেদন ও বায়োমেট্রিক্স' },
                    time: { en: '6–12 Weeks', bn: '৬–১২ সপ্তাহ' },
                    costBdt: { en: '৳22,000 (CAD $150 + Biometrics)', bn: '৳২২,০০০ (ভিসা ও বায়োমেট্রিক্স ফি)' },
                    detail: {
                        en: 'Submit your online Study Permit application with SOP, LOA, PAL, and financial proof on IRCC, then give fingerprints/photo at VFS Global Dhaka.',
                        bn: 'IRCC পোর্টালে SOP, LOA, PAL ও ব্যাংক নথিসহ অনলাইন আবেদন জমা দিন এবং VFS Global ঢাকায় বায়োমেট্রিক্স সম্পন্ন করুন।',
                    },
                },
                {
                    id: 'ca-s5',
                    phase: { en: 'Step 5 · Passport Stamping, Air Ticket & Arrival', bn: 'ধাপ ৫ · পাসপোর্ট স্ট্যাম্পিং, বিমান টিকিট ও যাত্রা' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳1,40,000 – ৳2,10,000', bn: '৳১,৪০,০০০ – ৳২,১০,০০০' },
                    detail: {
                        en: 'Submit passport to VFS upon approval, book a flight to Toronto/Vancouver/Montreal, carry printed LOA, PAL, and tuition receipts in hand luggage for immigration.',
                        bn: 'ভিসা অনুমোদনের পর পাসপোর্ট স্ট্যাম্পিং করান, কানাডার বিমান টিকিট কাটুন এবং ইমিগ্রেশনের জন্য হাতব্যাগে LOA, PAL ও টিউশন রসিদ রাখুন।',
                    },
                },
            ],
            work: [
                {
                    id: 'ca-w1',
                    phase: { en: 'Step 1 · Passport, ECA & Language Test', bn: 'ধাপ ১ · পাসপোর্ট, ECA ও ভাষা পরীক্ষা' },
                    time: { en: '1–2 Months', bn: '১–২ মাস' },
                    costBdt: { en: '৳55,000 – ৳70,000', bn: '৳৫৫,০০০ – ৳৭০,০০০' },
                    detail: {
                        en: 'Complete IELTS General or CELPIP and get an Educational Credential Assessment (WES) for your degrees/diplomas.',
                        bn: 'IELTS General বা CELPIP পরীক্ষা দিন এবং WES-এর মাধ্যমে আপনার শিক্ষাগত সনদের মূল্যায়ন (ECA) করান।',
                    },
                },
                {
                    id: 'ca-w2',
                    phase: { en: 'Step 2 · LMIA Job Offer or Express Entry Profile', bn: 'ধাপ ২ · LMIA চাকরির অফার বা এক্সপ্রেস এন্ট্রি' },
                    time: { en: '2–4 Months', bn: '২–৪ মাস' },
                    costBdt: { en: '৳0 (Employer pays LMIA)', bn: '৳০ (নিয়োগকর্তা LMIA ফি দেন)' },
                    detail: {
                        en: 'Secure an LMIA-approved job offer via Canada Job Bank / employer portals or enter the Express Entry / Provincial Nominee (PNP) pool.',
                        bn: 'Canada Job Bank থেকে LMIA-অনুমোদিত চাকরির অফার সংগ্রহ করুন অথবা Express Entry / PNP পুলে প্রোফাইল খুলুন।',
                    },
                },
                {
                    id: 'ca-w3',
                    phase: { en: 'Step 3 · Work Permit, Medical & Police Clearance', bn: 'ধাপ ৩ · ওয়ার্ক পারমিট, মেডিকেল ও পুলিশ ক্লিয়ারেন্স' },
                    time: { en: '6–12 Weeks', bn: '৬–১২ সপ্তাহ' },
                    costBdt: { en: '৳35,000 – ৳45,000', bn: '৳৩৫,০০০ – ৳৪৫,০০০' },
                    detail: {
                        en: 'Submit Work Permit application online with LMIA, job contract, police clearance, and IRCC panel medical exam, then complete VFS biometrics.',
                        bn: 'LMIA, চাকরির চুক্তিপত্র, পুলিশ ক্লিয়ারেন্স ও মেডিকেল রিপোর্টসহ অনলাইনে ওয়ার্ক পারমিটের আবেদন করুন এবং VFS-এ বায়োমেট্রিক্স দিন।',
                    },
                },
                {
                    id: 'ca-w4',
                    phase: { en: 'Step 4 · BMET Clearance, Air Ticket & SIN Setup', bn: 'ধাপ ৪ · বিএমইটি ক্লিয়ারেন্স, বিমান টিকিট ও যাত্রা' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳1,45,000 – ৳2,15,000', bn: '৳১,৪৫,০০০ – ৳২,১৫,০০০' },
                    detail: {
                        en: 'Obtain BMET smart card in Dhaka, book your flight, collect your physical Work Permit at the Canadian airport port of entry, and apply for your SIN number.',
                        bn: 'ঢাকা থেকে BMET স্মার্ট কার্ড নিন, বিমান টিকিট কাটুন এবং কানাডা বিমানবন্দরে পৌঁছানোর পর ওয়ার্ক পারমিট ও SIN নম্বর সংগ্রহ করুন।',
                    },
                },
            ],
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
        roadmap: {
            study: [
                {
                    id: 'au-s1',
                    phase: { en: 'Step 1 · Passport, Academic Papers & IELTS/PTE', bn: 'ধাপ ১ · পাসপোর্ট, একাডেমিক কাগজ ও আইইএলটিএস/পিটিই' },
                    time: { en: '1–2 Months', bn: '১–২ মাস' },
                    costBdt: { en: '৳32,000 – ৳38,000', bn: '৳৩২,০০০ – ৳৩৮,০০০' },
                    detail: {
                        en: 'Prepare e-Passport, notarized academic transcripts/certificates, and take IELTS (6.5+) or PTE Academic (58+).',
                        bn: 'ই-পাসপোর্ট, নোটারাইজড একাডেমিক কাগজপত্র প্রস্তুত করুন এবং IELTS (৬.৫+) বা PTE (৫৮+) পরীক্ষা দিন।',
                    },
                },
                {
                    id: 'au-s2',
                    phase: { en: 'Step 2 · Offer Letter, GS Statement & CoE', bn: 'ধাপ ২ · অফার লেটার, GS স্টেটমেন্ট ও CoE' },
                    time: { en: '3–6 Weeks', bn: '৩–৬ সপ্তাহ' },
                    costBdt: { en: '৳1,20,000 (OSHC Health Cover)', bn: '৳১,২০,০০০ (OSHC স্বাস্থ্য বীমা)' },
                    detail: {
                        en: 'Apply to an Australian university, pass the Genuine Student (GS) financial & interview check, pay first-semester tuition + Overseas Student Health Cover (OSHC) to receive your Confirmation of Enrolment (CoE).',
                        bn: 'বিশ্ববিদ্যালয়ে আবেদন করে Genuine Student (GS) যাচাই পাস করুন, প্রথম সেমিস্টার ফি ও OSHC হেলথ ইন্স্যুরেন্স জমা দিয়ে CoE সংগ্রহ করুন।',
                    },
                },
                {
                    id: 'au-s3',
                    phase: { en: 'Step 3 · Subclass 500 Visa, Medical & Biometrics', bn: 'ধাপ ৩ · সাবক্লাস ৫০০ ভিসা, মেডিকেল ও বায়োমেট্রিক্স' },
                    time: { en: '4–8 Weeks', bn: '৪–৮ সপ্তাহ' },
                    costBdt: { en: '৳1,35,000 (AUD $1,600 Visa + Medical)', bn: '৳১,৩৫,০০০ (ভিসা ও মেডিকেল ফি)' },
                    detail: {
                        en: 'Lodge your Subclass 500 Student Visa on ImmiAccount with CoE and bank solvency documents, then complete medicals and VFS biometrics in Dhaka.',
                        bn: 'ImmiAccount-এ CoE ও ব্যাংক সলভেন্সি নথিসহ সাবক্লাস ৫০০ ভিসার আবেদন করুন এবং ঢাকায় মেডিকেল ও VFS বায়োমেট্রিক্স দিন।',
                    },
                },
                {
                    id: 'au-s4',
                    phase: { en: 'Step 4 · Visa Grant, Housing & Air Ticket', bn: 'ধাপ ৪ · ভিসা গ্রান্ট, আবাসন ও বিমান টিকিট' },
                    time: { en: '2 Weeks', bn: '২ সপ্তাহ' },
                    costBdt: { en: '৳1,10,000 – ৳1,65,000', bn: '৳১,১০,০০০ – ৳১,৬৫,০০০' },
                    detail: {
                        en: 'Download your e-Visa grant notice, arrange shared housing or university pickup, book your flight (Singapore/Malaysia/Emirates), and depart.',
                        bn: 'ই-ভিসা গ্রান্ট লেটার ডাউনলোড করুন, আবাসন বা এয়ারপোর্ট পিকআপ ঠিক করে বিমান টিকিট কাটুন এবং যাত্রা করুন।',
                    },
                },
            ],
            work: [
                {
                    id: 'au-w1',
                    phase: { en: 'Step 1 · Skills Assessment & English Test', bn: 'ধাপ ১ · স্কিল অ্যাসেসমেন্ট ও ইংরেজি পরীক্ষা' },
                    time: { en: '1–3 Months', bn: '১–৩ মাস' },
                    costBdt: { en: '৳70,000 – ৳1,10,000', bn: '৳৭০,০০০ – ৳১,১০,০০০' },
                    detail: {
                        en: 'Obtain a positive Skills Assessment from the relevant Australian assessing body (e.g., ACS for IT, TRA for trades) alongside IELTS/PTE.',
                        bn: 'সংশ্লিষ্ট অস্ট্রেলিয়ান কর্তৃপক্ষ (যেমন আইটির জন্য ACS, ট্রেডের জন্য TRA) থেকে স্কিল অ্যাসেসমেন্ট এবং IELTS/PTE সম্পন্ন করুন।',
                    },
                },
                {
                    id: 'au-w2',
                    phase: { en: 'Step 2 · Employer Sponsorship / Subclass 482 Visa', bn: 'ধাপ ২ · স্পনসরশিপ ও সাবক্লাস ৪৮২ ভিসা' },
                    time: { en: '6–12 Weeks', bn: '৬–১২ সপ্তাহ' },
                    costBdt: { en: '৳1,40,000 – ৳2,50,000', bn: '৳১,৪০,০০০ – ৳২,৫০,০০০' },
                    detail: {
                        en: 'Secure a job nomination from an approved Australian sponsor, lodge Subclass 482/186 visa on ImmiAccount, and complete medicals + biometrics.',
                        bn: 'অনুমোদিত নিয়োগকর্তার কাছ থেকে স্পনসরশিপ নিয়ে ImmiAccount-এ ভিসার আবেদন করুন এবং মেডিকেল ও বায়োমেট্রিক্স সম্পন্ন করুন।',
                    },
                },
                {
                    id: 'au-w3',
                    phase: { en: 'Step 3 · BMET Clearance, Air Ticket & Tax File Number', bn: 'ধাপ ৩ · বিএমইটি কার্ড, বিমান টিকিট ও TFN' },
                    time: { en: '1–2 Weeks', bn: '১–২ সপ্তাহ' },
                    costBdt: { en: '৳1,15,000 – ৳1,70,000', bn: '৳১,১৫,০০০ – ৳১,৭০,০০০' },
                    detail: {
                        en: 'Collect BMET clearance card in Dhaka, book your flight, and apply online for your Australian Tax File Number (TFN) upon landing.',
                        bn: 'ঢাকা থেকে BMET কার্ড সংগ্রহ করে বিমান টিকিট কাটুন এবং অস্ট্রেলিয়ায় পৌঁছে অনলাইনে Tax File Number (TFN) এর জন্য আবেদন করুন।',
                    },
                },
            ],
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
        roadmap: {
            study: [
                {
                    id: 'jp-s1',
                    phase: { en: 'Step 1 · Passport, Academic Papers & JLPT N5 / IELTS', bn: 'ধাপ ১ · পাসপোর্ট, কাগজপত্র ও JLPT N5 / আইইএলটিএস' },
                    time: { en: '2–4 Months', bn: '২–৪ মাস' },
                    costBdt: { en: '৳15,000 – ৳30,000', bn: '৳১৫,০০০ – ৳৩০,০০০' },
                    detail: {
                        en: 'Prepare e-Passport and attested transcripts. Complete JLPT N5 / NAT-TEST 5Q (150+ hours Japanese study) for language schools or IELTS for English university degrees.',
                        bn: 'ই-পাসপোর্ট ও সত্যায়িত সনদ প্রস্তুত করুন। ল্যাঙ্গুয়েজ স্কুলের জন্য JLPT N5 / NAT-TEST এবং ইংরেজি ডিগ্রির জন্য আইইএলটিএস সম্পন্ন করুন।',
                    },
                },
                {
                    id: 'jp-s2',
                    phase: { en: 'Step 2 · School Admission & Certificate of Eligibility (CoE)', bn: 'ধাপ ২ · ভর্তি ও Certificate of Eligibility (CoE)' },
                    time: { en: '2–3 Months', bn: '২–৩ মাস' },
                    costBdt: { en: '৳20,000 – ৳35,000', bn: '৳২০,০০০ – ৳৩৫,০০০' },
                    detail: {
                        en: 'Submit admission forms and sponsor bank solvency (~৳15–18 Lakh) to your Japanese university/language school so they apply for your CoE from Japan Immigration.',
                        bn: 'স্পনসরের ব্যাংক সলভেন্সি ও ভর্তির আবেদন জাপানি প্রতিষ্ঠানে পাঠান যাতে তারা জাপান ইমিগ্রেশন থেকে আপনার CoE সংগ্রহ করতে পারে।',
                    },
                },
                {
                    id: 'jp-s3',
                    phase: { en: 'Step 3 · Tuition Transfer & Japan Embassy Visa', bn: 'ধাপ ৩ · টিউশন ফি ও জাপান দূতাবাসে ভিসা' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳3,800 (Visa Fee)', bn: '৳৩,৮০০ (ভিসা ফি)' },
                    detail: {
                        en: 'Once the original CoE arrives, remit tuition via bank, submit CoE + passport at the Embassy of Japan in Dhaka / VFS, and collect your student visa.',
                        bn: 'মূল CoE আসার পর ব্যাংকের মাধ্যমে টিউশন ফি পাঠান এবং ঢাকাস্থ জাপান দূতাবাস / VFS-এ CoE ও পাসপোর্ট জমা দিয়ে ভিসা নিন।',
                    },
                },
                {
                    id: 'jp-s4',
                    phase: { en: 'Step 4 · Dormitory, Air Ticket & Residence Card', bn: 'ধাপ ৪ · ডরমিটরি, বিমান টিকিট ও রেসিডেন্স কার্ড' },
                    time: { en: '1–2 Weeks', bn: '১–২ সপ্তাহ' },
                    costBdt: { en: '৳65,000 – ৳95,000', bn: '৳৬৫,০০০ – ৳৯৫,০০০' },
                    detail: {
                        en: 'Confirm school dormitory, book your flight to Tokyo/Osaka, and collect your Residence Card + 28-hr/week work permit stamp right at Narita/Haneda airport.',
                        bn: 'ডরমিটরি নিশ্চিত করে টোকিও/ওসাকার বিমান টিকিট কাটুন এবং বিমানবন্দরে নেমেই রেসিডেন্স কার্ড ও সপ্তাহে ২৮ ঘণ্টা কাজের অনুমতি নিন।',
                    },
                },
            ],
            work: [
                {
                    id: 'jp-w1',
                    phase: { en: 'Step 1 · Passport, JLPT N4 & SSW Skill Exam', bn: 'ধাপ ১ · পাসপোর্ট, JLPT N4 ও SSW স্কিল পরীক্ষা' },
                    time: { en: '3–5 Months', bn: '৩–৫ মাস' },
                    costBdt: { en: '৳12,000 – ৳25,000', bn: '৳১২,০০০ – ৳২৫,০০০' },
                    detail: {
                        en: 'Pass JLPT N4 / JFT-Basic and the Specified Skilled Worker (SSW) sector test (or hold a B.Sc. degree for Engineer/IT tracks).',
                        bn: 'JLPT N4 / JFT-Basic এবং নির্দিষ্ট কাজের (SSW) স্কিল পরীক্ষায় উত্তীর্ণ হোন (অথবা ইঞ্জিনিয়ার/আইটি পদের জন্য বি.এসসি. সনদ রাখুন)।',
                    },
                },
                {
                    id: 'jp-w2',
                    phase: { en: 'Step 2 · Employer Interview & CoE Issuance', bn: 'ধাপ ২ · নিয়োগকর্তার ইন্টারভিউ ও CoE প্রাপ্তি' },
                    time: { en: '1–3 Months', bn: '১–৩ মাস' },
                    costBdt: { en: '৳0 (Employer files CoE)', bn: '৳০ (নিয়োগকর্তা CoE আবেদন করেন)' },
                    detail: {
                        en: 'Pass online interviews with Japanese companies (or IM Japan / BOESL govt channels) and receive your employment contract and CoE.',
                        bn: 'জাপানি কোম্পানির ইন্টারভিউ (অথবা BOESL / IM Japan সরকারি মাধ্যম) পাস করে চাকরির চুক্তিপত্র ও CoE সংগ্রহ করুন।',
                    },
                },
                {
                    id: 'jp-w3',
                    phase: { en: 'Step 3 · Embassy Visa, BMET Card & Air Ticket', bn: 'ধাপ ৩ · দূতাবাস ভিসা, বিএমইটি কার্ড ও বিমান টিকিট' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳70,000 – ৳1,00,000', bn: '৳৭০,০০০ – ৳১,০০,০০০' },
                    detail: {
                        en: 'Get your visa stamped at the Japan Embassy Dhaka, complete BMET smart card clearance, and book your flight to Japan.',
                        bn: 'ঢাকাস্থ জাপান দূতাবাস থেকে ভিসা স্ট্যাম্পিং ও BMET স্মার্ট কার্ড সম্পন্ন করে জাপানের বিমান টিকিট কাটুন।',
                    },
                },
            ],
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
        roadmap: {
            study: [
                {
                    id: 'my-s1',
                    phase: { en: 'Step 1 · Passport & Academic Documents', bn: 'ধাপ ১ · পাসপোর্ট ও একাডেমিক কাগজপত্র' },
                    time: { en: '1–2 Weeks', bn: '১–২ সপ্তাহ' },
                    costBdt: { en: '৳5,000 – ৳8,000', bn: '৳৫,০০০ – ৳৮,০০০' },
                    detail: {
                        en: 'Scan your e-Passport (all pages, 18+ months valid), white-background photo, and SSC/HSC/Bachelor certificates & transcripts.',
                        bn: 'ই-পাসপোর্টের সব পাতার স্ক্যান কপি, সাদা ব্যাকগ্রাউন্ডের ছবি এবং এসএসসি, এইচএসসি ও স্নাতকের সনদ প্রস্তুত করুন।',
                    },
                },
                {
                    id: 'my-s2',
                    phase: { en: 'Step 2 · University Offer Letter & EMGS VAL', bn: 'ধাপ ২ · অফার লেটার ও EMGS ভিসা অনুমোদন (VAL)' },
                    time: { en: '4–6 Weeks', bn: '৪–৬ সপ্তাহ' },
                    costBdt: { en: '৳85,000 – ৳1,10,000 (EMGS + Registration)', bn: '৳৮৫,০০০ – ৳১,১০,০০০ (EMGS ও রেজিস্ট্রেশন)' },
                    detail: {
                        en: 'Receive your university Offer Letter, pay the EMGS processing & initial registration fee, and track your Visa Approval Letter (VAL) online until 100% green.',
                        bn: 'বিশ্ববিদ্যালয়ের অফার লেটার পাওয়ার পর EMGS প্রসেসিং ফি জমা দিন এবং অনলাইনে আপনার Visa Approval Letter (VAL) অনুমোদন ট্র্যাক করুন।',
                    },
                },
                {
                    id: 'my-s3',
                    phase: { en: 'Step 3 · Single Entry Visa (SEV) & Air Ticket', bn: 'ধাপ ৩ · সিঙ্গেল এন্ট্রি ভিসা (SEV) ও বিমান টিকিট' },
                    time: { en: '1–2 Weeks', bn: '১–২ সপ্তাহ' },
                    costBdt: { en: '৳35,000 – ৳55,000', bn: '৳৩৫,০০০ – ৳৫৫,০০০' },
                    detail: {
                        en: 'Apply for your eVISA / Single Entry Visa using the VAL, book a direct 4-hour flight from Dhaka to Kuala Lumpur (Biman/US-Bangla/AirAsia), and notify university airport pickup.',
                        bn: 'VAL দিয়ে অনলাইনে ই-ভিসা নিন, ঢাকা থেকে কুয়ালালামপুরের সরাসরি বিমান টিকিট কাটুন এবং বিশ্ববিদ্যালয়কে এয়ারপোর্ট পিকআপের জন্য জানান।',
                    },
                },
            ],
            work: [
                {
                    id: 'my-w1',
                    phase: { en: 'Step 1 · e-Passport, NID & Medical Fitness', bn: 'ধাপ ১ · ই-পাসপোর্ট, এনআইডি ও মেডিকেল ফিটনেস' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳12,000 – ৳18,000', bn: '৳১২,০০০ – ৳১৮,০০০' },
                    detail: {
                        en: 'Ensure valid e-Passport and NID, and complete biometric medical screening at an authorized clinic in Bangladesh.',
                        bn: 'বৈধ ই-পাসপোর্ট ও এনআইডি নিশ্চিত করুন এবং অনুমোদিত মেডিকেল সেন্টারে বায়োমেট্রিক স্বাস্থ্য পরীক্ষা সম্পন্ন করুন।',
                    },
                },
                {
                    id: 'my-w2',
                    phase: { en: 'Step 2 · Employer Demand & Calling Visa', bn: 'ধাপ ২ · নিয়োগকর্তার চাহিদাপত্র ও কলিং ভিসা' },
                    time: { en: '3–6 Weeks', bn: '৩–৬ সপ্তাহ' },
                    costBdt: { en: '৳78,990 (Govt-fixed Migration Cap)', bn: '৳৭৮,৯৯০ (সরকারি নির্ধারিত অভিবাসন ব্যয়)' },
                    detail: {
                        en: 'Verify your Malaysian employer quota and Calling Visa approval (via BOESL or BMET-licensed recruiting agency) before making any payment—always take official bank receipts.',
                        bn: 'যেকোনো টাকা দেওয়ার আগে BOESL বা বৈধ লাইসেন্সপ্রাপ্ত এজেন্সির মাধ্যমে কলিং ভিসা যাচাই করুন এবং ব্যাংকের মাধ্যমে রসিদসহ লেনদেন করুন।',
                    },
                },
                {
                    id: 'my-w3',
                    phase: { en: 'Step 3 · BMET Training, Smart Card & Air Ticket', bn: 'ধাপ ৩ · বিএমইটি প্রশিক্ষণ, স্মার্ট কার্ড ও বিমান টিকিট' },
                    time: { en: '1–2 Weeks', bn: '১–২ সপ্তাহ' },
                    costBdt: { en: 'Included in Govt Cap / ৳35,000 Flight', bn: 'সরকারি খরচের অন্তর্ভুক্ত / ৳৩৫,০০০ ফ্লাইট' },
                    detail: {
                        en: 'Complete the 3-day Pre-Departure Orientation (PDO) at TTC, collect your BMET Smart Card, and board your flight to Kuala Lumpur with your contract copies.',
                        bn: 'টিটিসি থেকে ৩ দিনের প্রাক-বহির্গমন ওরিয়েন্টেশন প্রশিক্ষণ ও BMET স্মার্ট কার্ড নিয়ে চুক্তিপত্রের কপিসহ কুয়ালালামপুরের ফ্লাইটে উঠুন।',
                    },
                },
            ],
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
        roadmap: {
            study: [
                {
                    id: 'hu-s1',
                    phase: { en: 'Step 1 · Passport, Transcripts & English Proof', bn: 'ধাপ ১ · পাসপোর্ট, ট্রান্সক্রিপ্ট ও ইংরেজি সনদ' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳6,000 – ৳32,000', bn: '৳৬,০০০ – ৳৩২,০০০' },
                    detail: {
                        en: 'Prepare e-Passport, attested SSC/HSC/University transcripts, medical certificate, and IELTS (5.5–6.0+) or Medium of Instruction (MOI) certificate.',
                        bn: 'ই-পাসপোর্ট, সত্যায়িত একাডেমিক ট্রান্সক্রিপ্ট, মেডিকেল সনদ এবং আইইএলটিএস অথবা Medium of Instruction (MOI) সনদ প্রস্তুত করুন।',
                    },
                },
                {
                    id: 'hu-s2',
                    phase: { en: 'Step 2 · University Admission / Stipendium Hungaricum', bn: 'ধাপ ২ · বিশ্ববিদ্যালয়ে ভর্তি / স্টিপেন্ডিয়াম হাঙ্গেরিকাম' },
                    time: { en: '4–8 Weeks', bn: '৪–৮ সপ্তাহ' },
                    costBdt: { en: '৳0 (Scholarship) or ৳15,000 App Fee', bn: '৳০ (স্কলারশিপ) অথবা ৳১৫,০০০ আবেদন ফি' },
                    detail: {
                        en: 'Apply via Stipendium Hungaricum (Jan 15 deadline via SHED Bangladesh) or directly to Hungarian universities, pass the online entrance interview, and get your Letter of Acceptance.',
                        bn: 'স্টিপেন্ডিয়াম হাঙ্গেরিকাম স্কলারশিপ অথবা সরাসরি হাঙ্গেরীয় বিশ্ববিদ্যালয়ে আবেদন করে অনলাইন ইন্টারভিউ পাস করুন এবং অফার লেটার নিন।',
                    },
                },
                {
                    id: 'hu-s3',
                    phase: { en: 'Step 3 · Schengen D-Type Visa & Accommodation', bn: 'ধাপ ৩ · শেনজেন D-টাইপ ভিসা ও আবাসন' },
                    time: { en: '4–6 Weeks', bn: '৪–৬ সপ্তাহ' },
                    costBdt: { en: '৳14,000 (€110 Residence Permit Fee)', bn: '৳১৪,০০০ (€১১০ রেসিডেন্স পারমিট ফি)' },
                    detail: {
                        en: 'Book dorm/tenancy agreement, prepare bank statement (waived for Stipendium scholars), and submit your Schengen D-Type Residence Permit application in Dhaka/New Delhi VFS.',
                        bn: 'ডর্ম বা বাসা ভাড়ার চুক্তিপত্র ও ব্যাংক স্টেটমেন্টসহ ঢাকা/দিল্লি VFS-এ শেনজেন D-টাইপ রেসিডেন্স পারমিট ভিসার আবেদন জমা দিন।',
                    },
                },
                {
                    id: 'hu-s4',
                    phase: { en: 'Step 4 · Travel Insurance, Air Ticket & Budapest Arrival', bn: 'ধাপ ৪ · ভ্রমণ বীমা, বিমান টিকিট ও বুদাপেস্ট যাত্রা' },
                    time: { en: '1–2 Weeks', bn: '১–২ সপ্তাহ' },
                    costBdt: { en: '৳80,000 – ৳1,25,000', bn: '৳৮০,০০০ – ৳১,২৫,০০০' },
                    detail: {
                        en: 'Purchase Schengen travel health insurance, book a flight to Budapest (Qatar/Turkish/Emirates), and collect your Residence Permit card within 30 days of arrival.',
                        bn: 'শেনজেন ট্রাভেল হেলথ ইন্স্যুরেন্স করুন, বুদাপেস্টের বিমান টিকিট কাটুন এবং পৌঁছানোর ৩০ দিনের মধ্যে রেসিডেন্স পারমিট কার্ড সংগ্রহ করুন।',
                    },
                },
            ],
            work: [
                {
                    id: 'hu-w1',
                    phase: { en: 'Step 1 · Passport, Police Clearance & Skill Docs', bn: 'ধাপ ১ · পাসপোর্ট, পুলিশ ক্লিয়ারেন্স ও দক্ষতার সনদ' },
                    time: { en: '2–3 Weeks', bn: '২–৩ সপ্তাহ' },
                    costBdt: { en: '৳6,000 – ৳10,000', bn: '৳৬,০০০ – ৳১০,০০০' },
                    detail: {
                        en: 'Prepare e-Passport (18+ months validity), Police Clearance Certificate, and technical/trade experience documents.',
                        bn: 'কমপক্ষে ১৮ মাস মেয়াদী ই-পাসপোর্ট, পুলিশ ক্লিয়ারেন্স সার্টিফিকেট এবং কাজের অভিজ্ঞতার সনদ প্রস্তুত করুন।',
                    },
                },
                {
                    id: 'hu-w2',
                    phase: { en: 'Step 2 · Hungarian Employer Contract & Work Permit', bn: 'ধাপ ২ · হাঙ্গেরীয় নিয়োগ চুক্তি ও ওয়ার্ক পারমিট' },
                    time: { en: '6–10 Weeks', bn: '৬–১০ সপ্তাহ' },
                    costBdt: { en: '৳14,000 (€110 Permit Fee)', bn: '৳১৪,০০০ (€১১০ পারমিট ফি)' },
                    detail: {
                        en: 'Receive a preliminary employment agreement from a Hungarian employer, submit biometrics at VFS, and wait for Single Permit approval.',
                        bn: 'হাঙ্গেরীয় নিয়োগকর্তার কাছ থেকে চাকরির চুক্তিপত্র নিয়ে VFS-এ বায়োমেট্রিক্স দিন এবং সিঙ্গেল পারমিট অনুমোদনের জন্য অপেক্ষা করুন।',
                    },
                },
                {
                    id: 'hu-w3',
                    phase: { en: 'Step 3 · BMET Clearance, Air Ticket & Arrival', bn: 'ধাপ ৩ · বিএমইটি ক্লিয়ারেন্স, বিমান টিকিট ও যাত্রা' },
                    time: { en: '1–2 Weeks', bn: '১–২ সপ্তাহ' },
                    costBdt: { en: '৳85,000 – ৳1,30,000', bn: '৳৮৫,০০০ – ৳১,৩০,০০০' },
                    detail: {
                        en: 'Complete BMET immigration clearance card in Dhaka, purchase Schengen travel insurance and flight ticket to Budapest, and join your workplace.',
                        bn: 'ঢাকা থেকে BMET ইমিগ্রেশন ক্লিয়ারেন্স কার্ড নিন, শেনজেন ট্রাভেল বীমা ও বুদাপেস্টের বিমান টিকিট কেটে কর্মস্থলে যোগ দিন।',
                    },
                },
            ],
        },
    },
]

export const living = (c) => c.rent + c.food + c.transport + c.other
export const studyCost = (c) => c.tuition + living(c)