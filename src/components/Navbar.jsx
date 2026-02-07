import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav className="navbar">
            <h1>MarkdownBlog</h1>
            <div>
                <Link to="/">Home</Link>
                <Link to="/write">Write</Link>
                <Link to="/login">Login</Link>
                <Link to="/signup">Signup</Link>
            </div>
        </nav>
    )
}