import { useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import blogs from '../assets/blogData'

export default function Blog() {
    const { id } = useParams()
    const blog = blogs.find(b => b.id == id)

    return (
        <div className="container">
            <h2>{blog.title}</h2>
            <img src={blog.image} className="blog-img" />
            <ReactMarkdown>{blog.content}</ReactMarkdown>
        </div>
    )
}