import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/auth.css'

export default function Login() {
    const [success, setSuccess] = useState(false)
    const navigate = useNavigate()

    const handleLogin = e => {
        e.preventDefault()
        setSuccess(true)
        setTimeout(() => navigate('/'), 1500)
    }

    return (
        <form className="auth" onSubmit={handleLogin}>
            <h2>Login</h2>
            {success && <div className="success">Login Successful 🎉</div>}
            <input placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button>Login</button>
        </form>
    )
}