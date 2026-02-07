import { useState } from 'react'
import MarkdownEditor from '../components/MarkdownEditor'

export default function Write() {
    const [text, setText] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = () => {
        if (!text.trim()) {
            alert('Please write something before submitting')
            return
        }

        setSubmitted(true)
        setText('')

        setTimeout(() => {
            setSubmitted(false)
        }, 2000)
    }

    return (
        <div className="container">
            <h2>Write Blog</h2>

            <MarkdownEditor
                value={text}
                onChange={setText}
                onSubmit={handleSubmit}
                submitted={submitted}
            />
        </div>
    )
}