import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'
import './Dashboard.css'

export default function Dashboard() {
  const [count,setCount] = useState(0)
  const [blogs,setBlogs] = useState([])
  const navigate = useNavigate()
  const userId = localStorage.getItem('token')

  useEffect(()=>{
    if(!userId) return navigate('/login')
    API.get(`/blogs/user/${userId}/count`)
      .then(r=>setCount(r.data.count))
      .catch(console.error)
    API.get(`/blogs/user/${userId}`)
      .then(r=>setBlogs(r.data))
      .catch(console.error)
  },[navigate,userId])

  return (
    <>
      <header className="header">
        <h1>My Blog Dashboard</h1>
        <button className="logout-btn" onClick={()=>{
          localStorage.clear(); navigate('/')
        }}>Logout</button>
      </header>
      <div className="container">
        <div className="profile">
          <h2>User ID</h2>
          <p>{userId}</p>
        </div>
        <div className="dashboard">
          <div className="dashboard-header">
            <span className="blog-count">Blogs Posted: {count}</span>
            <button className="create-blog-btn" onClick={()=>navigate('/new')}>Create Blog</button>
          </div>
          <div className="blogs">
            {blogs.map(b=>(
              <div key={b._id} className="blog-post" onClick={()=>navigate(`/blog/${b._id}`)}>
                <h3>{b.title}</h3>
                <small>Posted on: {new Date(b.createdAt).toLocaleDateString()}</small>
                <p>{b.content.slice(0,80)}...</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
