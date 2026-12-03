import { Link } from 'react-router-dom'
import HoverCard from '../components/HoverCard'
import { COUNTRIES, studyCost, usd } from '../data/countries'

const Stat = ({ label, value }) => (
    <div className="bg-base-200 rounded-box p-3">
        <div className="text-xs opacity-70">{label}</div>
        <div className="font-semibold">{value}</div>
    </div>
)

const Countries = () => (
    <main className="max-w-6xl mx-auto px-4 py-10">
        <Link to="/" className="btn btn-ghost btn-sm mb-4">← Back to Home</Link>
        <h1 className="text-4xl font-bold">Countries</h1>
        <p className="opacity-70 mb-8">Hover (or tap) a card for costs, earnings, visa and intake. Figures are sample data.</p>

        <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(250px,1fr))] items-start">
            {COUNTRIES.map((c) => (
                <HoverCard
                    key={c.id}
                    front={
                        <>
                            <div className="w-12 h-12 rounded-xl bg-base-200 grid place-items-center font-bold text-lg">{c.code}</div>
                            <div className="text-2xl font-bold">{c.name}</div>
                            <div className="text-sm opacity-70">{c.region} · {c.lang}</div>
                        </>
                    }
                    back={
                        <>
                            <p className="text-sm">{c.note}</p>
                            <div className="grid grid-cols-2 gap-2">
                                <Stat label="Study / year" value={`~${usd(studyCost(c))}`} />
                                <Stat label="Salary / year" value={`~${usd(c.salary)}`} />
                                <Stat label="Student visa" value={`~${usd(c.visa)}`} />
                                <Stat label="Main intake" value={c.intake} />
                            </div>
                            <Link to="/agencies" className="btn btn-primary btn-sm rounded-full">Find agencies</Link>
                        </>
                    }
                />
            ))}
        </div>
    </main>
)

export default Countries