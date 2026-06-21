import { NavLink, useNavigate } from "react-router-dom"
import { useState } from "react";
import { AuthHooks } from "../hooks/authHooks";

export default function LoginPage() {
    const navigate = useNavigate();
    const {loading, handleLogin, userInformation } = AuthHooks()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleFormSubmit = async (evt) => {
        evt.preventDefault();
        await handleLogin({ email, password })
        navigate("/home")
        // (userInformation !==null) ? navigate("/home") : <h1>Invalid </h1>
    }

    if (loading) {
        return (<main><h1>Loading.......</h1></main>)
    }

    return (
        <>
            <form className="loginForm" onSubmit={handleFormSubmit}>
                <h1> Login Form</h1>
                <div className="loginDiv">
                    <label>Email</label>
                    <input
                        onChange={(e) => { setEmail(e.target.value) }}
                        type="email" id="email" name='email' placeholder='Enter email address' />
                    <label>Password</label>
                    <input
                        onChange={(e) => { setPassword(e.target.value) }}
                        type="password" id="password" name='password' placeholder='Enter password' />
                    <button type="submit"> Login</button>
                </div>
            </form>
            <li>Don't have account <NavLink to="/register">Register</NavLink></li>
        </>
    )
}