export const AGENCIES = [
    {
        id: 1,
        name: { en: 'GlobalPath Edu & Visa', bn: 'গ্লোবালপাথ এডু অ্যান্ড ভিসা' },
        area: { en: 'Dhanmondi, Dhaka', bn: 'ধানমন্ডি, ঢাকা' },
        dist: { en: '1.8 km', bn: '১.৮ কিমি' },
        countries: ['de', 'hu'],
        rating: 4.43,
        positiveReviews: 992,
        totalReviews: { en: '1.2k', bn: '১.২ হাজার' },
        contactInfo: {
            phone: '+880 17XX-XXXXXX',
            email: 'info@agency-demo1.com',
            address: { en: 'House XX, Road XX, Dhanmondi, Dhaka', bn: 'বাড়ি XX, রোড XX, ধানমন্ডি, ঢাকা' },
            hours: { en: 'Sat – Thu, 10:00 AM – 7:00 PM', bn: 'শনি – বৃহঃ, সকাল ১০:০০ – সন্ধ্যা ৭:০০' },
            website: 'www.agency-demo1.com',
        },
        services: {
            en: ['Counselling', 'Visa help', 'Application support'],
            bn: ['কাউন্সেলিং', 'ভিসা সহায়তা', 'আবেদন সহায়তা'],
        },
        aiSummary: {
            positive: {
                en: 'Fast German blocked-account guidance, transparent fee structure, and responsive counsellors.',
                bn: 'জার্মান ব্লকড অ্যাকাউন্টের দ্রুত নির্দেশনা, স্বচ্ছ ফি কাঠামো এবং আন্তরিক কাউন্সেলর।',
            },
            negative: {
                en: 'Peak-season appointment slots fill up quickly; phone support can be slow on weekends.',
                bn: 'ভর্তির মৌসুমে অ্যাপয়েন্টমেন্ট স্লট দ্রুত শেষ হয়ে যায়; সপ্তাহান্তে ফোনে সাড়া পেতে দেরি হয়।',
            },
        },
    },
    {
        id: 2,
        name: { en: 'Maple & Southern Cross Advisors', bn: 'ম্যাপল অ্যান্ড সাউদার্ন ক্রস অ্যাডভাইজার্স' },
        area: { en: 'Banani, Dhaka', bn: 'বনানী, ঢাকা' },
        dist: { en: '3.2 km', bn: '৩.২ কিমি' },
        countries: ['ca', 'au'],
        rating: 4.61,
        positiveReviews: 810,
        totalReviews: { en: '950', bn: '৯৫০' },
        contactInfo: {
            phone: '+880 18XX-XXXXXX',
            email: 'contact@agency-demo2.com',
            address: { en: 'Block X, Road XX, Banani, Dhaka', bn: 'ব্লক X, রোড XX, বনানী, ঢাকা' },
            hours: { en: 'Sat – Thu, 10:00 AM – 6:30 PM', bn: 'শনি – বৃহঃ, সকাল ১০:০০ – সন্ধ্যা ৬:৩০' },
            website: 'www.agency-demo2.com',
        },
        services: {
            en: ['Test prep', 'Visa help', 'Scholarships'],
            bn: ['টেস্ট প্রস্তুতি', 'ভিসা সহায়তা', 'স্কলারশিপ'],
        },
        aiSummary: {
            positive: {
                en: 'Strong SOP editing team and high visa approval rate for STEM and IT applicants.',
                bn: 'দক্ষ এসওপি এডিটিং টিম এবং আইটি ও ইঞ্জিনিয়ারিং শিক্ষার্থীদের ভিসা সাফল্যের হার বেশি।',
            },
            negative: {
                en: 'Service charges are higher than average compared to smaller agencies.',
                bn: 'অন্যান্য ছোট এজেন্সির তুলনায় সার্ভিস চার্জ কিছুটা বেশি।',
            },
        },
    },
    {
        id: 3,
        name: { en: 'Sakura & Straits Study Hub', bn: 'সাকুরা অ্যান্ড স্ট্রেইটস স্টাডি হাব' },
        area: { en: 'Uttara, Dhaka', bn: 'উত্তরা, ঢাকা' },
        dist: { en: '4.5 km', bn: '৪.৫ কিমি' },
        countries: ['my', 'jp'],
        rating: 4.28,
        positiveReviews: 415,
        totalReviews: { en: '520', bn: '৫২০' },
        contactInfo: {
            phone: '+880 19XX-XXXXXX',
            email: 'support@agency-demo3.com',
            address: { en: 'Sector X, Road XX, Uttara, Dhaka', bn: 'সেক্টর X, রোড XX, উত্তরা, ঢাকা' },
            hours: { en: 'Sat – Thu, 9:30 AM – 6:00 PM', bn: 'শনি – বৃহঃ, সকাল ৯:৩০ – সন্ধ্যা ৬:০০' },
            website: 'www.agency-demo3.com',
        },
        services: {
            en: ['Counselling', 'Language classes'],
            bn: ['কাউন্সেলিং', 'ভাষা শিক্ষা ক্লাস'],
        },
        aiSummary: {
            positive: {
                en: 'In-house JLPT N5/N4 classes and smooth university admission processing.',
                bn: 'নিজস্ব জাপানি ভাষা শেখার ক্লাস এবং সহজ বিশ্ববিদ্যালয় ভর্তি প্রক্রিয়া।',
            },
            negative: {
                en: 'Limited scholarship guidance for non-language-school tracks.',
                bn: 'ল্যাঙ্গুয়েজ স্কুল ছাড়া অন্যান্য কোর্সে স্কলারশিপ নির্দেশনা সীমিত।',
            },
        },
    },
    {
        id: 4,
        name: { en: 'EuroTech Career & Study', bn: 'ইউরোটেক ক্যারিয়ার অ্যান্ড স্টাডি' },
        area: { en: 'Mirpur, Dhaka', bn: 'মিরপুর, ঢাকা' },
        dist: { en: '2.4 km', bn: '২.৪ কিমি' },
        countries: ['de', 'ca', 'au'],
        rating: 0,
        positiveReviews: 0,
        totalReviews: { en: '0', bn: '০' },
        contactInfo: {
            phone: '+880 16XX-XXXXXX',
            email: 'hello@agency-demo4.com',
            address: { en: 'Section XX, Mirpur, Dhaka', bn: 'সেকশন XX, মিরপুর, ঢাকা' },
            hours: { en: 'Sat – Thu, 10:00 AM – 7:00 PM', bn: 'শনি – বৃহঃ, সকাল ১০:০০ – সন্ধ্যা ৭:০০' },
            website: 'www.agency-demo4.com',
        },
        services: {
            en: ['Application support', 'Work visa help'],
            bn: ['আবেদন সহায়তা', 'ওয়ার্ক ভিসা সহায়তা'],
        },
        aiSummary: null,
    },
]