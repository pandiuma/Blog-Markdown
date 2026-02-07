import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/auth.css'

export default function Signup() {
    const [success, setSuccess] = useState(false)
    const navigate = useNavigate()

    const handleSignup = e => {
        e.preventDefault()
        setSuccess(true)
        setTimeout(() => navigate('/login'), 1500)
    }

    return (
        <form className="auth" onSubmit={handleSignup}>
            <h2>Signup</h2>
            {success && <div className="success">Signup Successful 🎉</div>}
            <input placeholder="Name" />
            <input placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button>Signup</button>
        </form>
    )
}