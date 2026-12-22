import { useEffect, useState } from "react"

const FormCreatePost = ({ onAdd, editingBlog, onUpdate, onCancel }) => {

    const [formData, setFormData] = useState({
        title: '',
        content: ''
    })

    useEffect(() => {
        if (!editingBlog) return;
        setFormData({
            title: editingBlog.title,
            content: editingBlog.content
        })
    }, [editingBlog])

    const handlePublishPost = (e) => {
        e.preventDefault()
        if (!formData.title.trim() || !formData.content.trim()) return;

        if (editingBlog) {
            onUpdate({
                id: editingBlog.id,
                title: formData.title,
                content: formData.content
            });

            setFormData({
                title: '',
                content: ''
            });

            return
        }

        onAdd(formData.title, formData.content);

        setFormData({
            title: '',
            content: ''
        })

    }
    return (
        <form action="">
            <h2>Write a post</h2>
            <label htmlFor="title">Title</label>
            <input type="text" name="title" id="title" placeholder="Give your post a title"
                value={formData.title}
                onChange={(e) => setFormData({ title: e.target.value, content: formData.content })}
            />

            <label htmlFor="content">Content</label>
            <textarea name="content" id="content" placeholder="Start Writing..."
                value={formData.content}
                onChange={(e) => setFormData({ title: formData.title, content: e.target.value })}

            ></textarea>

            <div className="actions">
                <button className="primary" onClick={handlePublishPost}>{editingBlog ? 'Save Changes' : 'Publish post'}</button>
                {editingBlog && <button type="button" onClick={() => { onCancel(null); setFormData({ title: '', content: '' }) }}>Cancel</button>}
            </div>


        </form>

    )


}
export default FormCreatePost