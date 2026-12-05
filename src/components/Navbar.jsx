import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import SettingsModal from './SettingsModal'

const item = ({ isActive }) => (isActive ? 'menu-active' : '')

const Navbar = ({ handleLogin }) => {
    const { lang, toggleLang, theme, toggleTheme, resetHome, t } = useLang()
    const [settingsOpen, setSettingsOpen] = useState(false)

    const links = [
        { to: '/', label: t.home, onClick: resetHome },
        { to: '/countries', label: t.countries },
        { to: '/agencies', label: t.agencies },
    ]

    const handleLogout = () => {
        handleLogin(null, null)
    }

    const isLight = theme === 'emerald'

    return (
        <>
            <nav className="navbar bg-base-100 shadow-sm px-2 sm:px-4 py-0">
                <div className="navbar-start gap-1">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-sm sm:btn-md lg:hidden px-2">
                            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul tabIndex={-1} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-20 mt-3 w-56 p-3 shadow gap-1">
                            {links.map((l) => (
                                <li key={l.to}>
                                    <NavLink to={l.to} end={l.to === '/'} onClick={l.onClick} className={item}>
                                        {l.label}
                                    </NavLink>
                                </li>
                            ))}
                            <div className="divider my-1 sm:hidden"></div>
                            <li className="sm:hidden">
                                <div className="flex justify-between items-center py-1">
                                    <span className="text-xs font-semibold">EN / বাং</span>
                                    <input
                                        type="checkbox"
                                        className="toggle toggle-xs toggle-primary"
                                        checked={lang === 'bn'}
                                        onChange={toggleLang}
                                        aria-label="Toggle language"
                                    />
                                </div>
                            </li>
                            <li className="sm:hidden">
                                <div className="flex justify-between items-center py-1">
                                    <span className="text-xs font-semibold">{t.themeLabel}</span>
                                    <input
                                        type="checkbox"
                                        className="toggle toggle-xs"
                                        checked={isLight}
                                        onChange={toggleTheme}
                                        aria-label="Toggle theme"
                                    />
                                </div>
                            </li>
                        </ul>
                    </div>

                    <NavLink to="/" onClick={resetHome} className="flex items-center shrink-0 py-1">
                        <img
                            src={`${import.meta.env.BASE_URL}logo.png`}
                            alt="AbroadIQ"
                            className={`h-14 sm:h-16 xl:h-[76px] w-auto object-contain scale-125 origin-left transition ${!isLight ? 'brightness-0 invert' : ''
                                }`}
                        />
                    </NavLink>
                </div>

                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-1">
                        {links.map((l) => (
                            <li key={l.to}>
                                <NavLink to={l.to} end={l.to === '/'} onClick={l.onClick} className={item}>
                                    {l.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="navbar-end gap-2 sm:gap-3">
                    <label className="hidden sm:flex items-center cursor-pointer gap-1.5">
                        <span className={`text-xs font-bold ${lang === 'en' ? 'text-primary' : 'opacity-60'}`}>EN</span>
                        <input
                            type="checkbox"
                            className="toggle toggle-sm toggle-primary"
                            checked={lang === 'bn'}
                            onChange={toggleLang}
                            aria-label="Toggle language"
                        />
                        <span className={`text-xs font-bold ${lang === 'bn' ? 'text-primary' : 'opacity-60'}`}>বাং</span>
                    </label>

                    <label className="hidden sm:flex items-center cursor-pointer gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                        <input
                            type="checkbox"
                            className="toggle toggle-sm"
                            checked={isLight}
                            onChange={toggleTheme}
                            aria-label="Toggle theme"
                        />
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="5" />
                            <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
                        </svg>
                    </label>

                    <details className="dropdown dropdown-end">
                        <summary className="btn btn-sm sm:btn-md">{t.profile}</summary>
                        <ul className="menu dropdown-content bg-base-100 rounded-box z-20 w-44 p-2 shadow-sm mt-2">
                            <li><button type="button" onClick={() => setSettingsOpen(true)}>{t.settings}</button></li>
                            <li><button type="button" onClick={handleLogout}>{t.signOut}</button></li>
                        </ul>
                    </details>
                </div>
            </nav>

            <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
        </>
    )
}

export default Navbar