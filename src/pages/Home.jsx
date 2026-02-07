import blogs from '../assets/blogData'
import BlogCard from '../components/BlogCard'

export default function Home() {
    return (
        <div className="container">
            <h2>Latest Blogs</h2>
            <div className="grid">
                {blogs.map(blog => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}
            </div>
        </div>
    )
}