import { useState } from 'react'
import { useLang } from '../context/LanguageContext'

const Login = ({ handleLogin }) => {
    const { lang } = useLang()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onLogin = () => {
        handleLogin(email, password)
    }

    const autoFill = () => {
        setEmail('123@gmail.com')
        setPassword('password')
    }

    return (
        <div className="min-h-screen flex items-center justify-center">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <legend className="fieldset-legend">{lang === 'bn' ? 'লগইন' : 'Login'}</legend>

                <label className="label">{lang === 'bn' ? 'ইমেইল' : 'Email'}</label>
                <input
                    type="email"
                    className="input"
                    placeholder={lang === 'bn' ? 'ইমেইল' : 'Email'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label className="label">{lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}</label>
                <input
                    type="password"
                    className="input"
                    placeholder={lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="btn btn-neutral mt-4" onClick={onLogin}>
                    {lang === 'bn' ? 'লগইন' : 'Login'}
                </button>
                <button className="btn btn-neutral mt-4" onClick={autoFill}>
                    {lang === 'bn' ? 'অটোফিল' : 'AutoFill'}
                </button>
            </fieldset>
        </div>
    )
}

export default Login