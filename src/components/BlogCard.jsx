import { Link } from 'react-router-dom'

export default function BlogCard({ blog }) {
    return (
        <div className="card">
            <img src={blog.image} />
            <h3>{blog.title}</h3>
            <Link to={`/category/${blog.category}`} className="tag">
                {blog.category}
            </Link>
            <Link to={`/blog/${blog.id}`}>Read More →</Link>
        </div>
    )
}