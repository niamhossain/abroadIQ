import { useState } from "react";

const Login = ({ handleLogin }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const onLogin = () => {
        handleLogin(email, password);
    }
    const autoFill = () => {
        setEmail("123@gmail.com")
        setPassword("password")
    }
    return (
        <div className="min-h-screen flex items-center justify-center">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <legend className="fieldset-legend">Login</legend>

                <label className="label">Email</label>
                <input type="email" className="input" placeholder="Email"
                    value={email} onChange={(e) => setEmail(e.target.value)} />

                <label className="label">Password</label>
                <input type="password" className="input" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

                <button className="btn btn-neutral mt-4" onClick={onLogin}>Login</button>
                <button className="btn btn-neutral mt-4" onClick={autoFill}>AutoFill</button>
            </fieldset>
        </div>
    );
};

export default Login;