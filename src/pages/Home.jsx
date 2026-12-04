import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GetReport from '../components/GetReport'
import HeroBanner from '../components/HeroBanner'
import RoadmapModal from '../components/RoadmapModal'
import Study from '../components/Study'
import Work from '../components/Work'
import { useLang } from '../context/LanguageContext'

const USER_PHOTO = 'https://api.dicebear.com/9.x/avataaars/svg?seed=Niam'

const Home = () => {
    const { t, preferredTrack, homeResetKey } = useLang()
    const navigate = useNavigate()
    const [select, setSelect] = useState(preferredTrack)
    const [activeTool, setActiveTool] = useState('dashboard')
    const [roadmapOpen, setRoadmapOpen] = useState(false)

    useEffect(() => {
        setSelect(preferredTrack)
    }, [preferredTrack])

    useEffect(() => {
        setActiveTool('dashboard')
    }, [homeResetKey])

    const userProfile = {
        name: t.userName,
        photo: USER_PHOTO,
    }

    if (activeTool === 'report') {
        return <GetReport user={userProfile} onBack={() => setActiveTool('dashboard')} />
    }

    return (
        <>
            <section className="max-w-6xl mx-auto px-3 sm:px-4 pt-6 sm:pt-8">
                <div className="flex items-center gap-4 mb-6">
                    <img
                        src={userProfile.photo}
                        alt={userProfile.name}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-primary bg-base-200 object-cover"
                    />
                    <div>
                        <p className="text-xs sm:text-sm opacity-70">{t.welcomeBack}</p>
                        <h2 className="text-xl sm:text-2xl font-bold">{userProfile.name}</h2>
                        <p className="text-xs sm:text-sm opacity-70 hidden sm:block">{t.dashboardSub}</p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <button
                        type="button"
                        onClick={() => setActiveTool('report')}
                        className="card bg-base-100 border-2 border-primary/40 hover:border-primary shadow-sm hover:shadow-md transition p-4 text-left flex-row items-center gap-3.5 cursor-pointer"
                    >
                        <div className="w-11 h-11 rounded-2xl bg-primary/15 text-primary grid place-items-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <div>
                            <div className="font-bold text-base">{t.getReport}</div>
                            <div className="text-xs opacity-70">{t.getReportDesc}</div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => setRoadmapOpen(true)}
                        className="card bg-base-100 border-2 border-success/40 hover:border-success shadow-sm hover:shadow-md transition p-4 text-left flex-row items-center gap-3.5 cursor-pointer"
                    >
                        <div className="w-11 h-11 rounded-2xl bg-success/15 text-success grid place-items-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                        <div>
                            <div className="font-bold text-base">{t.roadmapCard}</div>
                            <div className="text-xs opacity-70">{t.roadmapCardDesc}</div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/agencies')}
                        className="card bg-base-100 border-2 border-base-300 hover:border-secondary shadow-sm hover:shadow-md transition p-4 text-left flex-row items-center gap-3.5 cursor-pointer"
                    >
                        <div className="w-11 h-11 rounded-2xl bg-secondary/15 text-secondary grid place-items-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                            </svg>
                        </div>
                        <div>
                            <div className="font-bold text-base">{t.findAgenciesCard}</div>
                            <div className="text-xs opacity-70">{t.findAgenciesDesc}</div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/countries')}
                        className="card bg-base-100 border-2 border-base-300 hover:border-accent shadow-sm hover:shadow-md transition p-4 text-left flex-row items-center gap-3.5 cursor-pointer"
                    >
                        <div className="w-11 h-11 rounded-2xl bg-accent/25 text-base-content grid place-items-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <div className="font-bold text-base">{t.exploreCountriesCard}</div>
                            <div className="text-xs opacity-70">{t.exploreCountriesDesc}</div>
                        </div>
                    </button>
                </div>
            </section>

            <HeroBanner select={select} handleSelect={setSelect} />
            {select === 'Study' ? <Study /> : <Work />}

            <footer className="border-t border-base-300 mt-10 py-6 px-4 text-center text-xs opacity-70">
                {t.footerNote}
            </footer>

            <RoadmapModal
                initialCountryId={roadmapOpen ? 'de' : null}
                initialMode={select.toLowerCase()}
                onClose={() => setRoadmapOpen(false)}
            />
        </>
    )
}

export default Home