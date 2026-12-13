import React, { useEffect, useState } from 'react'
import { Link, replace } from 'react-router-dom'
import { supabase } from '../supabaseClient/supabase-client'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    })
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const auth = useAuth();

    useEffect(() => {
        if (auth.session) {
            navigate("/favourites", replace)
        }
    }, [navigate])

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setLoginData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!loginData.email || !loginData.password) {
            setError("Enter email and password!")
        }

        const { data, error } = await supabase.auth.signInWithPassword({
            email: loginData.email,
            password: loginData.password,
        })

        if (error) {
            setError(error.message);
            return;
        } else {
            navigate("/favourites", replace)
        }
    }

    const handleKeyDown = (e) => {
    if (e.target.key === "Enter") {
      handleLogin(e);
    }
  }

    return (
        <div className="login_page">
            <form>
                <label>Login</label>
                <input name="email" value={loginData.email} type="email" onChange={handleInputChange} placeholder="Email"></input>
                <input name="password" value={loginData.password} type="password"
                    onChange={handleInputChange} placeholder='Password' onKeyDown={handleKeyDown}></input>
                {error.length > 0 && <p className="error_message">{error}</p>}
                <Link to={"/register"}>You don't have an account?</Link>
                <button onClick={handleLogin}>Login</button>
            </form>
        </div>
    )
}

export default LoginPage