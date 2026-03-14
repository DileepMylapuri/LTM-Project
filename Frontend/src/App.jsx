import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { fetchCurrentUser, setInitialLoadingDone } from './redux/slices/authSlice'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import GalleryPage from './pages/GalleryPage'
import GalleryDetailPage from './pages/GalleryDetailPage'
import UploadPage from './pages/UploadPage'
import ProfilePage from './pages/ProfilePage'
import AboutPage from './pages/AboutPage'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import Navbar from './components/Navbar'

function FullPageLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cream-50">
      <div className="text-center animate-fade-in-up">
        <div className="text-5xl mb-4">💍</div>
        <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-800 rounded-full animate-spin mx-auto mb-6" />
        <h1 className="font-serif text-3xl text-rose-900 mb-1">Lifetime Memory</h1>
        <p className="font-sans text-sm text-gray-400">Loading your memories...</p>
      </div>
    </div>
  )
}

export default function App() {
  const dispatch = useDispatch()
  const { isAuthenticated, initialLoading, token } = useSelector(state => state.auth)

  useEffect(() => {
    if (token) {
      dispatch(fetchCurrentUser())
    } else {
      dispatch(setInitialLoadingDone())
    }
  }, [dispatch, token])

  if (token && initialLoading) return <FullPageLoader />

  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            fontFamily: '"DM Sans", sans-serif',
            borderRadius: '12px',
            fontSize: '14px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
          },
          success: {
            style: { background: '#fff', color: '#1f2937', borderLeft: '4px solid #9f1239' },
            iconTheme: { primary: '#9f1239', secondary: '#fff' },
          },
          error: {
            style: { background: '#fff', color: '#1f2937', borderLeft: '4px solid #dc2626' },
          },
        }}
      />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={!isAuthenticated ? <LandingPage /> : <Navigate to="/home" replace />} />
        <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/home" replace />} />
        <Route path="/register" element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/home" replace />} />

        {/* Protected user routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Navbar />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/gallery/:id" element={<GalleryDetailPage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Route>
        </Route>

        {/* Admin only routes */}
        <Route element={<AdminRoute />}>
          <Route element={<Navbar />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to={isAuthenticated ? '/home' : '/'} replace />} />
      </Routes>
    </Router>
  )
}