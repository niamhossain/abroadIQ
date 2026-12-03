// SAMPLE DATA: replace with real, sourced figures before launch (USD per year unless noted)
export const REGIONS = ['All', 'Europe', 'Asia', 'N. America', 'Oceania']

export const COUNTRIES = [
    { id: 'de', code: 'DE', name: 'Germany', region: 'Europe', lang: 'German', tuition: 500, rent: 5000, food: 3000, transport: 900, other: 2100, partTime: 900, hrs: 20, salary: 45000, visa: 75, workVisa: 'Opportunity Card', intake: 'Oct / Apr', note: 'Low tuition at public universities; strong in engineering.' },
    { id: 'hu', code: 'HU', name: 'Hungary', region: 'Europe', lang: 'English OK', tuition: 4500, rent: 2900, food: 1800, transport: 500, other: 1300, partTime: 600, hrs: 24, salary: 24000, visa: 90, workVisa: 'Guest worker permit', intake: 'Sep', note: 'Scholarship options for international students.' },
    { id: 'my', code: 'MY', name: 'Malaysia', region: 'Asia', lang: 'English OK', tuition: 4000, rent: 2000, food: 1300, transport: 400, other: 800, partTime: 450, hrs: 20, salary: 14000, visa: 60, workVisa: 'Employment Pass', intake: 'Feb / Sep', note: 'Affordable, with many international campuses.' },
    { id: 'jp', code: 'JP', name: 'Japan', region: 'Asia', lang: 'Japanese', tuition: 5000, rent: 4000, food: 2400, transport: 900, other: 1700, partTime: 800, hrs: 28, salary: 32000, visa: 30, workVisa: 'Engineer / Specialist', intake: 'Apr / Oct', note: 'Language school pathways into university.' },
    { id: 'ca', code: 'CA', name: 'Canada', region: 'N. America', lang: 'English / French', tuition: 17000, rent: 5000, food: 2800, transport: 1000, other: 2200, partTime: 1300, hrs: 24, salary: 52000, visa: 110, workVisa: 'Skilled worker route', intake: 'Sep / Jan', note: 'Post-study work options; higher tuition.' },
    { id: 'au', code: 'AU', name: 'Australia', region: 'Oceania', lang: 'English', tuition: 22000, rent: 6000, food: 3200, transport: 1200, other: 2600, partTime: 1700, hrs: 24, salary: 55000, visa: 450, workVisa: 'Skills in Demand visa', intake: 'Feb / Jul', note: 'Large student cities; highest overall cost here.' },
]

export const living = (c) => c.rent + c.food + c.transport + c.other
export const studyCost = (c) => living(c) + c.tuition
export const usd = (n) => '$' + n.toLocaleString('en-US')