import ReactMarkdown from 'react-markdown'

export default function MarkdownEditor({
    value,
    onChange,
    onSubmit,
    submitted
}) {
    return (
        <div className="editor">
            {submitted && (
                <div className="success">
                    Blog Submitted Successfully 🎉
                </div>
            )}

            <textarea
                placeholder="Write your blog in markdown..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />

            <button onClick={onSubmit}>Submit Blog</button>

            <div className="preview">
                <h3>Live Preview</h3>
                <ReactMarkdown>{value}</ReactMarkdown>
            </div>
        </div>
    )
}