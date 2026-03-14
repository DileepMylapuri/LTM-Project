import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi'
import { GiDiamondRing } from 'react-icons/gi'
import { loginUser } from '../redux/slices/authSlice'

export default function LoginPage() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { loading, error } = useSelector(state => state.auth)

    const [form, setForm] = useState({ email: '', password: '' })
    const [showPwd, setShowPwd] = useState(false)
    const [errors, setErrors] = useState({})

    const validate = () => {
        const e = {}
        if (!form.email) e.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address'
        if (!form.password) e.password = 'Password is required'
        else if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(f => ({ ...f, [name]: value }))
        if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate()) return
        const result = await dispatch(loginUser(form))
        if (!result.error) navigate('/home')
    }

    return (
        <div className="min-h-screen flex">
            {/* Left panel */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-rose-900 via-rose-800 to-rose-950 p-12 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/svg%3E\")" }} />

                <div className="absolute top-16 right-8 text-7xl opacity-20 animate-float">💍</div>
                <div className="absolute bottom-24 left-8 text-5xl opacity-15 animate-float" style={{ animationDelay: '1.5s' }}>🌸</div>

                <Link to="/" className="flex items-center gap-2 relative z-10">
                    <GiDiamondRing className="text-rose-200 text-2xl" />
                    <span className="font-serif text-xl text-white font-semibold">Lifetime Memory</span>
                </Link>

                <div className="relative z-10">
                    <p className="font-cursive text-5xl text-rose-200 italic leading-tight mb-6">
                        "Every love story is beautiful, but yours is our favorite."
                    </p>
                    <p className="font-sans text-rose-300 text-sm">Welcome back to your memory vault 💕</p>
                </div>

                <div className="flex gap-2 relative z-10">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-10 h-10 rounded-full bg-white/10 border border-white/20 overflow-hidden flex items-center justify-center">
                            <span className="text-lg">{['👰', '🤵', '💒', '🥂', '💐'][i]}</span>
                        </div>
                    ))}
                    <p className="font-sans text-xs text-rose-300 ml-2 self-center">1000+ couples trust us</p>
                </div>
            </div>

            {/* Right panel - form */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-cream-50">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="flex items-center gap-2 mb-8 lg:hidden">
                        <GiDiamondRing className="text-rose-800 text-2xl" />
                        <span className="font-serif text-xl text-rose-900 font-semibold">Lifetime Memory</span>
                    </div>

                    <div className="mb-8">
                        <h1 className="font-serif text-4xl text-gray-800 font-bold mb-2">Welcome back</h1>
                        <p className="font-sans text-sm text-gray-500">Sign in to relive your precious memories</p>
                    </div>

                    {/* Error banner */}
                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm font-sans px-4 py-3 rounded-xl mb-5">
                            <FiAlertCircle size={16} className="flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                            <div className="relative">
                                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className={`input-field pl-10 ${errors.email ? 'input-error' : ''}`}
                                />
                            </div>
                            {errors.email && <p className="font-sans text-xs text-red-500 mt-1">{errors.email}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="font-sans text-sm font-medium text-gray-700">Password</label>
                                <button type="button" className="font-sans text-xs text-rose-700 hover:underline">
                                    Forgot password?
                                </button>
                            </div>
                            <div className="relative">
                                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    name="password"
                                    type={showPwd ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Your password"
                                    className={`input-field pl-10 pr-12 ${errors.password ? 'input-error' : ''}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPwd(v => !v)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPwd ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                </button>
                            </div>
                            {errors.password && <p className="font-sans text-xs text-red-500 mt-1">{errors.password}</p>}
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base mt-2">
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                    </svg>
                                    Signing in...
                                </span>
                            ) : 'Sign In to Your Memories 💍'}
                        </button>
                    </form>

                    <p className="font-sans text-sm text-gray-500 text-center mt-6">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-rose-800 font-semibold hover:underline">
                            Create one free →
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}