import { living, studyCost, usd } from '../data/countries'

const AGENCIES = [
    { name: '[AGENCY NAME]', dist: '[X km]' },
    { name: '[AGENCY NAME]', dist: '[X km]' },
    { name: '[AGENCY NAME]', dist: '[X km]' },
]

const CountryDetail = ({ c, mode }) => {
    const study = mode === 'study'
    const parts = [
        ...(study ? [{ label: 'Tuition', amt: c.tuition, bar: 'bg-accent' }] : []),
        { label: 'Rent', amt: c.rent, bar: 'bg-secondary' },
        { label: 'Food', amt: c.food, bar: 'bg-accent' },
        { label: 'Transport', amt: c.transport, bar: 'bg-info' },
        { label: 'Other', amt: c.other, bar: 'bg-warning' },
    ]
    const total = study ? studyCost(c) : living(c)
    const coverage = Math.min(100, Math.round((c.partTime * 12 / living(c)) * 100))

    return (
        <aside className="card bg-base-100 shadow-sm p-6 flex flex-col gap-5 lg:sticky lg:top-4">
            <div>
                <h3 className="text-3xl font-bold">{c.name}</h3>
                <p className="text-sm opacity-70">{c.note}</p>
            </div>

            <div>
                <h4 className="font-bold mb-2">{study ? 'Yearly cost breakdown' : 'Yearly living costs'}</h4>
                <div className="flex h-3.5 rounded-full overflow-hidden gap-0.5 bg-base-200">
                    {parts.map((p) => (
                        <div key={p.label} className={p.bar} style={{ flex: `${p.amt} 1 0` }} />
                    ))}
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                    {parts.map((p) => (
                        <li key={p.label} className="flex justify-between">
                            <span className="flex items-center gap-2">
                                <span className={`w-2.5 h-2.5 rounded-sm ${p.bar}`} />
                                {p.label}
                            </span>
                            <b>{usd(p.amt)}</b>
                        </li>
                    ))}
                    <li className="flex justify-between border-t border-base-300 pt-2 text-base">
                        <b>Total / year</b>
                        <b>{usd(total)}</b>
                    </li>
                </ul>
            </div>

            <div className="rounded-box bg-success/20 p-5">
                <div className="text-xs font-bold tracking-wide">
                    {study ? 'EARNING POTENTIAL (PART-TIME)' : 'EARNING POTENTIAL (FULL-TIME)'}
                </div>
                <div className="text-3xl font-bold my-1">
                    {study ? `~${usd(c.partTime)} / month` : `~${usd(c.salary)} / year`}
                </div>
                <p className="text-sm">
                    {study
                        ? `Part-time, up to about ${c.hrs} hrs a week. Could cover ~${coverage}% of living costs over a year.`
                        : `Before tax. About ${usd(Math.max(0, c.salary - living(c)))} left after living costs.`}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div className="bg-base-200 rounded-box p-3">
                    <div className="text-xs opacity-70">{study ? 'Student visa fee' : 'Work route'}</div>
                    <div className="font-semibold">{study ? `~${usd(c.visa)}` : c.workVisa}</div>
                </div>
                <div className="bg-base-200 rounded-box p-3">
                    <div className="text-xs opacity-70">Main intake</div>
                    <div className="font-semibold">{c.intake}</div>
                </div>
            </div>

            <div id="agencies">
                <h4 className="font-bold mb-2">Agencies near you</h4>
                <ul className="space-y-2">
                    {AGENCIES.map((a, i) => (
                        <li key={i} className="flex justify-between items-center border border-base-300 rounded-box px-3 py-2">
                            <div>
                                <div className="font-semibold">{a.name}</div>
                                <div className="text-xs opacity-70">{a.dist} away</div>
                            </div>
                            <button className="btn btn-sm btn-ghost">Contact</button>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    )
}

export default CountryDetail