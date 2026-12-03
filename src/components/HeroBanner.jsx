import QuickChecklist from './QuickChecklist.jsx'

const HeroBanner = ({ select, handleSelect }) => {
    const study = select === 'Study'
    return (
        <section className="max-w-6xl mx-auto px-4 mt-6 sm:mt-10">
            <div className="rounded-4xl bg-accent/40 border-2 border-base-300 p-8 sm:p-14 flex flex-col lg:flex-row gap-10 items-center">
                <div className="flex-1">
                    <span className="badge badge-warning badge-lg mb-4">
                        {study ? 'Study abroad, planned properly' : 'Work abroad, planned properly'}
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
                        Go into the <span className="text-primary">COUNTRY</span> that suits your {study ? 'budget' : 'earning goals'}!
                    </h1>
                    <p className="py-6 max-w-xl">
                        We compare costs, visas and earning potential, then show trusted agencies near you so{' '}
                        <span className="font-bold">YOU DON'T HAVE TO!</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                        <QuickChecklist handleSelect={handleSelect} select={select} />
                        <button className="btn btn-neutral rounded-full" onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}>Get Started</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroBanner