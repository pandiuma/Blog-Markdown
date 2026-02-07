import { useParams } from 'react-router-dom'
import blogs from '../assets/blogData'
import BlogCard from '../components/BlogCard'

export default function Category() {
    const { name } = useParams()
    const filtered = blogs.filter(b => b.category === name)

    return (
        <div className="container">
            <h2>{name} Blogs</h2>
            <div className="grid">
                {filtered.map(blog => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}
            </div>
        </div>
    )
}