import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Public Pages
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetail from './pages/ProjectDetail'
import ContactPage from './pages/ContactPage'

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProjects from './pages/admin/AdminProjects'
import AdminProjectForm from './pages/admin/AdminProjectForm'

// Layout
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Auth guard
const isAuthenticated = () => {
  const token = localStorage.getItem('adminToken')
  return !!token
}

const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/admin/login" replace />
}

function App() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={
          <>
            <Navbar />
            <HomePage />
            <Footer />
          </>
        } />
        <Route path="/projects" element={
          <>
            <Navbar />
            <ProjectsPage />
            <Footer />
          </>
        } />
        <Route path="/projects/:id" element={
          <>
            <Navbar />
            <ProjectDetail />
            <Footer />
          </>
        } />
        <Route path="/contact" element={
          <>
            <Navbar />
            <ContactPage />
            <Footer />
          </>
        } />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/projects" element={
          <ProtectedRoute>
            <AdminProjects />
          </ProtectedRoute>
        } />
        <Route path="/admin/projects/new" element={
          <ProtectedRoute>
            <AdminProjectForm />
          </ProtectedRoute>
        } />
        <Route path="/admin/projects/edit/:id" element={
          <ProtectedRoute>
            <AdminProjectForm />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  )
}

export default App
