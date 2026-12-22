const BlogsList = ({ blogs , onEdit , onDelete}) => {
    console.log(blogs)
    return (
        <section>
            <h2>Recent posts</h2>

            <div>

                {
                    blogs && blogs.map((blog) => {
                        return (
                            <article key={blog.id}>
                                <time dateTime="2026-12-18T12:00:00Z">Dec 18, 2026</time>
                                <h3>{blog.title}</h3>
                                <p>{blog.content}</p>

                                <div className="actions">
                                    <button className="like" aria-pressed="false">♡ Like · 0</button>
                                    <button className="edit" onClick={()=>onEdit(blog)}>Edit</button>

                                    <button className="danger" onClick={()=>onDelete(blog)}>Delete</button>
                                </div>

                            </article>
                        )
                    })
                }

            </div>
        </section>
    )
}

export default BlogsList