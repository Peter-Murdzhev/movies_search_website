import { useState } from "react";

const RegisterPage = () => {
    const [registerData, setRegisterData] = useState({
        email: "",
        password: "",
    })
    const [error, setError] = useState("");

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setRegisterData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleRegister = (e)=>{
        e.preventDefault();

        if(!registerData.email || !registerData.password){
            setError("Enter email and password!")
        }
    }

    return (
        <div className="register_page">
            <form>
                <label>Register</label>
                <p>Not implemented yet!</p>
                <input name="email" value={registerData.email} type="email" onChange={handleInputChange} placeholder="Email"></input>
                <input name="password" value={registerData.password} type="password"
                    onChange={handleInputChange} placeholder='Password'></input>
                {error.length > 0 && <p className="error_message">{error}</p>}
                <button onClick={handleRegister}>Register</button>
            </form>
        </div>
    )
}

export default RegisterPage