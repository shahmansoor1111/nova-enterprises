import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Blogs from './pages/Blogs'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Admin from './admin/Admin'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter><Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="about" element={<About />} />
    <Route path="services" element={<Services />} />
    <Route path="services/:slug" element={<ServiceDetail />} />
    <Route path="blogs" element={<Blogs />} />
    <Route path="blogs/:slug" element={<BlogPost />} />
    <Route path="contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} />
        <Route path="admin" element={<Admin />} />
  </Route></Routes></BrowserRouter>
)
