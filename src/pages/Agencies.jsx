import { useState } from 'react'
import { Link } from 'react-router-dom'
import HoverCard from '../components/HoverCard'
import { AGENCIES } from '../data/agencies'
import { COUNTRIES } from '../data/countries'

const nameOf = (id) => COUNTRIES.find((c) => c.id === id)?.name

const Agencies = () => {
    const [country, setCountry] = useState('all')
    const list = AGENCIES.filter((a) => country === 'all' || a.countries.includes(country))

    return (
        <main className="max-w-6xl mx-auto px-4 py-10">
            <Link to="/" className="btn btn-ghost btn-sm mb-4">← Back to Home</Link>
            <h1 className="text-4xl font-bold">Agencies near you</h1>
            <p className="opacity-70 mb-6">Hover (or tap) a card for services and contact. Names and distances are placeholders.</p>

            <div className="flex flex-wrap gap-2 mb-8">
                <button onClick={() => setCountry('all')} aria-pressed={country === 'all'}
                    className={`btn rounded-full ${country === 'all' ? 'btn-primary' : 'btn-outline border-base-300 bg-base-100'}`}>
                    All countries
                </button>
                {COUNTRIES.map((c) => (
                    <button key={c.id} onClick={() => setCountry(c.id)} aria-pressed={country === c.id}
                        className={`btn rounded-full ${country === c.id ? 'btn-primary' : 'btn-outline border-base-300 bg-base-100'}`}>
                        {c.name}
                    </button>
                ))}
            </div>

            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(260px,1fr))] items-start">
                {list.map((a) => (
                    <HoverCard
                        key={a.id}
                        front={
                            <>
                                <div className="w-12 h-12 rounded-full bg-secondary text-secondary-content grid place-items-center font-bold text-lg">
                                    {a.name.replace(/[^A-Za-z]/g, '').charAt(0) || 'A'}
                                </div>
                                <div className="text-xl font-bold">{a.name}</div>
                                <div className="text-sm opacity-70">{a.area} · {a.dist} away</div>
                            </>
                        }
                        back={
                            <>
                                <div>
                                    <div className="text-xs opacity-70 mb-1">Services</div>
                                    <div className="flex flex-wrap gap-1">
                                        {a.services.map((s) => <span key={s} className="badge badge-outline">{s}</span>)}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs opacity-70 mb-1">Helps with</div>
                                    <div className="text-sm font-semibold">{a.countries.map(nameOf).join(', ')}</div>
                                </div>
                                <button className="btn btn-primary btn-sm rounded-full">Contact</button>
                            </>
                        }
                    />
                ))}
                {list.length === 0 && <div className="col-span-full card bg-base-100 p-8 opacity-70">No agencies for this country yet.</div>}
            </div>
        </main>
    )
}

export default Agencies