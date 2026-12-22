import { useState } from "react";
import BlogsList from "./BlogsList";
import FormCreatePost from "./FormCreatePost";

const BlogApp = () => {
  const [blogs,setBlogs] = useState([]);
  const[draft,setDraft] = useState(null)

  const handleAddBlog = (title,content)=>{
    const newBlog = {
        id:crypto.randomUUID(),
        title:title,
        content:content
    }

    setBlogs((prevBlogs)=>[newBlog,...prevBlogs])
  }

  const  handleEditBlog = (blog)=>{
    setDraft(blog)
  }

  const handleBlogUpdate = (blog)=>{
   
    setBlogs((prevBlogs)=>prevBlogs.map((b)=>b.id === blog.id?{...b,...blog}:b))
    setDraft(null)

  }

  const handleBlogDelete = (blog)=>{
    setBlogs((prevBlogs)=>prevBlogs.filter((b)=>b.id !==blog.id))
  }


    return (
        <main>
            <section className="hero">handleEditBlog
                <h1>A Place to Write.</h1>
                <p>A personal blog for ideas, notes, and things worth sharing.</p>
            </section>

            <div className="layout">
                <FormCreatePost  onAdd={handleAddBlog} editingBlog={draft} onUpdate={handleBlogUpdate} onCancel={handleEditBlog}/>
                <BlogsList  blogs={blogs} onEdit={handleEditBlog} onDelete={handleBlogDelete}/>
            </div>


        </main>
    )
}

export default BlogApp