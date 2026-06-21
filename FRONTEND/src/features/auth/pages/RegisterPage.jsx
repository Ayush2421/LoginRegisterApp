import { NavLink, useNavigate } from "react-router-dom"
import React, { useState } from 'react'
import { AuthHooks } from "../hooks/authHooks";


export default function Register() {
    const navigate = useNavigate();
    const {loading,handleRegister} = AuthHooks()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleFormSubmit = async (evt) => {
        evt.preventDefault();
        await handleRegister({ username, email, password })
        navigate("/login")
    }
    
    if(loading){
        return (<main><h1>Loading.......</h1></main>)
    }
    return (
        <>
            <form className="loginForm" onSubmit={handleFormSubmit}>
                <h1>Register</h1>
                <div className="loginDiv">
                    <label>Username</label>
                    <input
                        onChange={(e) => { setUsername(e.target.value) }}
                        type="text" id="username" name='username' placeholder='Enter username' />
                    <label>Email</label>
                    <input
                        onChange={(e) => { setEmail(e.target.value) }}
                        type="email" id="email" name='email' placeholder='Enter email address' />
                    <label>Password</label>
                    <input
                        onChange={(e) => { setPassword(e.target.value) }}
                        type="password" id="password" name='password' placeholder='Enter password' />
                    <button type="submit"> Register</button>
                </div>
            </form>
            <li>Already have account <NavLink to="/login">Login</NavLink></li>
        </>
    )
}