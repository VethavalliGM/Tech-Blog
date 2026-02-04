import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API from '../api'

export default function BlogDetailPage() {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)

  useEffect(() => {
    API.get(`/blogs/${id}`)
      .then(r => setBlog(r.data))
      .catch(console.error)
  }, [id])

  if (!blog) return <div>Loading…</div>

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <small>By: {blog.author}</small>
      <p className="mt-4">{blog.content}</p>
    </div>
  )
}
