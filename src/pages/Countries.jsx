import { Link } from 'react-router-dom'
import HoverCard from '../components/HoverCard'
import { useLang } from '../context/LanguageContext'
import { bdt, COUNTRIES, studyCost } from '../data/countries'

const Stat = ({ label, value }) => (
    <div className="bg-base-200 rounded-box p-3">
        <div className="text-xs opacity-70">{label}</div>
        <div className="font-semibold">{value}</div>
    </div>
)

const Countries = () => {
    const { lang, t } = useLang()

    return (
        <main className="max-w-6xl mx-auto px-4 py-10">
            <Link to="/" className="btn btn-ghost btn-sm mb-4">{t.backHome}</Link>
            <h1 className="text-4xl font-bold">{t.countries}</h1>
            <p className="opacity-70 mb-8">{t.countriesSubtitle}</p>

            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(250px,1fr))] items-start">
                {COUNTRIES.map((c) => (
                    <HoverCard
                        key={c.id}
                        front={
                            <>
                                <div className="w-12 h-12 rounded-xl bg-base-200 grid place-items-center font-bold text-lg">{c.code}</div>
                                <div className="text-2xl font-bold">{c.name[lang]}</div>
                                <div className="text-sm opacity-70">{t.regions[c.region]} · {c.lang[lang]}</div>
                            </>
                        }
                        back={
                            <>
                                <p className="text-sm">{c.note[lang]}</p>
                                <div className="grid grid-cols-2 gap-2">
                                    <Stat label={t.studyPerYear} value={`~${bdt(studyCost(c), lang)}`} />
                                    <Stat label={t.salaryPerYear} value={`~${bdt(c.salary, lang)}`} />
                                    <Stat label={t.studentVisa} value={`~${bdt(c.visa, lang)}`} />
                                    <Stat label={t.mainIntake} value={c.intake[lang]} />
                                </div>
                                <Link to="/agencies" className="btn btn-primary btn-sm rounded-full">{t.findAgencies}</Link>
                            </>
                        }
                    />
                ))}
            </div>
        </main>
    )
}

export default Countries