import React, { useState, useEffect } from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'
import './NewBlogPage.css'

export default function NewBlogPage() {
  const [title,setTitle] = useState('')
  const [content,setContent] = useState('')
  const [author,setAuthor] = useState('')
  const navigate = useNavigate()

  useEffect(()=>{
    const token = localStorage.getItem('token')
    if(token) setAuthor(token)
  },[])

  const handleSubmit = e => {
    e.preventDefault()
    API.post('/blogs/create',{ title, content, author })
      .then(()=>{ alert('Blog created!'); navigate('/') })
      .catch(()=>alert('Failed to create'))
  }

  return (
    <div className="new-blog-container">
      <form id="new-blog-form" onSubmit={handleSubmit}>
        <h2>Create New Blog Post</h2>
        <label htmlFor="title">Blog Title</label>
        <input id="title" value={title} onChange={e=>setTitle(e.target.value)} required/>
        <label htmlFor="content">Content</label>
        <textarea id="content" rows="8" value={content} onChange={e=>setContent(e.target.value)} required/>
        <label htmlFor="author">Author ID</label>
        <input id="author" value={author} readOnly/>
        <button type="submit">Post Blog</button>
      </form>
    </div>
  )
}
