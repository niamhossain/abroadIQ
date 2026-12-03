import { NavLink } from 'react-router-dom'

const links = [
    { to: '/', label: 'Home' },
    { to: '/countries', label: 'Countries' },
    { to: '/agencies', label: 'Agencies' },
]

const item = ({ isActive }) => (isActive ? 'menu-active' : '')

const Navbar = ({ handleLogin }) => {
    const handleLogout = () => {
        handleLogin(null, null)
    }
    return (
        <nav className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={-1}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links.map((l) => (
                            <li key={l.to}><NavLink to={l.to} end={l.to === '/'} className={item}>{l.label}</NavLink></li>
                        ))}
                    </ul>
                </div>
                <NavLink to="/" className="text-xs min-[350px]:text-base sm:text-xl xl:text-2xl"><span className='text-amber-600 ml-1  sm:ml-4'>Abroad</span><span className='text-indigo-400'>Checker</span></NavLink>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-1">
                    {links.map((l) => (
                        <li key={l.to}><NavLink to={l.to} end={l.to === '/'} className={item}>{l.label}</NavLink></li>
                    ))}
                </ul>
            </div>
            <div className="navbar-end">
                <label className="flex cursor-pointer gap-1 sm:gap-2 scale-75 min-[350px]:scale-100">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className='h-3 w-3 sm:h-5 sm:w-5'
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <circle cx="12" cy="12" r="5" />
                        <path
                            d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
                    </svg>
                    <input type="checkbox" value="forest" className="toggle theme-controller" />
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className='h-4 w-4 sm:h-5 sm:w-5'
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                </label>
                <details className="dropdown">
                    <summary className="btn m-1 scale-75 min-[350px]:btn-lg">Profile</summary>
                    <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><a>Settings</a></li>
                        <li><a onClick={handleLogout}>Sign out</a></li>
                    </ul>
                </details>
            </div>
        </nav>
    )
}

export default Navbar