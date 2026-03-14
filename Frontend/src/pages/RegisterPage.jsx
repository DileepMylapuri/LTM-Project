import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiCalendar, FiHeart, FiAlertCircle } from 'react-icons/fi'
import { GiDiamondRing } from 'react-icons/gi'
import { registerUser } from '../redux/slices/authSlice'
import { getPasswordStrength } from '../utils/helpers'

export default function RegisterPage() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { loading, error } = useSelector(state => state.auth)

    const [form, setForm] = useState({
        name: '', email: '', partnerName: '', weddingDate: '',
        password: '', confirmPassword: '', terms: false
    })
    const [showPwd, setShowPwd] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [errors, setErrors] = useState({})

    const pwdStrength = getPasswordStrength(form.password)

    const validate = () => {
        const e = {}
        if (!form.name.trim()) e.name = 'Name is required'
        else if (form.name.trim().length < 2) e.name = 'Name must be at least 2 characters'
        if (!form.email.trim()) e.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
        if (!form.password) e.password = 'Password is required'
        else if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
        if (!form.confirmPassword) e.confirmPassword = 'Please confirm your password'
        else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
        if (!form.terms) e.terms = 'You must accept the terms to continue'
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
        if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate()) return
        const { confirmPassword, terms, ...userData } = form
        const result = await dispatch(registerUser(userData))
        if (!result.error) navigate('/home')
    }

    return (
        <div className="min-h-screen flex">
            {/* Left panel */}
            <div className="hidden lg:flex flex-col justify-between w-2/5 bg-gradient-to-br from-rose-800 to-rose-950 p-12 relative overflow-hidden">
                <div className="absolute top-12 right-6 text-6xl opacity-20 animate-float">🌸</div>
                <div className="absolute bottom-20 left-6 text-7xl opacity-20 animate-float" style={{ animationDelay: '2s' }}>💍</div>

                <Link to="/" className="flex items-center gap-2 relative z-10">
                    <GiDiamondRing className="text-rose-200 text-2xl" />
                    <span className="font-serif text-xl text-white font-semibold">Lifetime Memory</span>
                </Link>

                <div className="relative z-10 space-y-6">
                    <h2 className="font-serif text-4xl text-white font-bold leading-tight">
                        Begin Your Memory Journey Today
                    </h2>
                    <div className="space-y-4">
                        {[
                            '✦  Free to create & organize albums',
                            '✦  Secure photo & video storage',
                            '✦  Share memories with loved ones',
                            '✦  Beautiful gallery experience',
                        ].map(item => (
                            <p key={item} className="font-sans text-sm text-rose-200">{item}</p>
                        ))}
                    </div>
                </div>

                <p className="font-sans text-xs text-rose-400 relative z-10">© {new Date().getFullYear()} Lifetime Memory</p>
            </div>

            {/* Right panel - form */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-cream-50 overflow-y-auto">
                <div className="w-full max-w-lg py-8">
                    {/* Mobile logo */}
                    <div className="flex items-center gap-2 mb-6 lg:hidden">
                        <GiDiamondRing className="text-rose-800 text-2xl" />
                        <span className="font-serif text-xl text-rose-900 font-semibold">Lifetime Memory</span>
                    </div>

                    <div className="mb-7">
                        <h1 className="font-serif text-4xl text-gray-800 font-bold mb-2">Create Your Account</h1>
                        <p className="font-sans text-sm text-gray-500">Start preserving your precious memories today</p>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm font-sans px-4 py-3 rounded-xl mb-5">
                            <FiAlertCircle size={16} className="flex-shrink-0" /> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Row: Name + Partner */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Your Full Name *</label>
                                <div className="relative">
                                    <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                                    <input name="name" type="text" value={form.name} onChange={handleChange}
                                        placeholder="Your name" className={`input-field pl-10 ${errors.name ? 'input-error' : ''}`} />
                                </div>
                                {errors.name && <p className="font-sans text-xs text-red-500 mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">
                                    Partner's Name <span className="text-gray-400 font-normal">(optional)</span>
                                </label>
                                <div className="relative">
                                    <FiHeart className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                                    <input name="partnerName" type="text" value={form.partnerName} onChange={handleChange}
                                        placeholder="Partner's name" className="input-field pl-10" />
                                </div>
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                            <div className="relative">
                                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                                <input name="email" type="email" value={form.email} onChange={handleChange}
                                    autoComplete="email" placeholder="you@example.com"
                                    className={`input-field pl-10 ${errors.email ? 'input-error' : ''}`} />
                            </div>
                            {errors.email && <p className="font-sans text-xs text-red-500 mt-1">{errors.email}</p>}
                        </div>

                        {/* Wedding Date */}
                        <div>
                            <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">
                                Wedding Date <span className="text-gray-400 font-normal">(optional)</span>
                            </label>
                            <div className="relative">
                                <FiCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                                <input name="weddingDate" type="date" value={form.weddingDate} onChange={handleChange}
                                    className="input-field pl-10" />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Password *</label>
                            <div className="relative">
                                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                                <input name="password" type={showPwd ? 'text' : 'password'} value={form.password}
                                    onChange={handleChange} placeholder="Min. 8 characters"
                                    className={`input-field pl-10 pr-12 ${errors.password ? 'input-error' : ''}`} />
                                <button type="button" onClick={() => setShowPwd(v => !v)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                                    {showPwd ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                                </button>
                            </div>

                            {/* Strength bar */}
                            {form.password && (
                                <div className="mt-2">
                                    <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-300 ${pwdStrength.color}`}
                                            style={{ width: pwdStrength.width }}
                                        />
                                    </div>
                                    <p className={`font-sans text-xs mt-1 ${pwdStrength.score <= 1 ? 'text-red-500' :
                                            pwdStrength.score <= 2 ? 'text-orange-500' :
                                                pwdStrength.score <= 3 ? 'text-yellow-600' : 'text-green-600'
                                        }`}>
                                        Password strength: {pwdStrength.label}
                                    </p>
                                </div>
                            )}
                            {errors.password && <p className="font-sans text-xs text-red-500 mt-1">{errors.password}</p>}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Confirm Password *</label>
                            <div className="relative">
                                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                                <input name="confirmPassword" type={showConfirm ? 'text' : 'password'}
                                    value={form.confirmPassword} onChange={handleChange}
                                    placeholder="Repeat your password"
                                    className={`input-field pl-10 pr-12 ${errors.confirmPassword ? 'input-error' : ''}`} />
                                <button type="button" onClick={() => setShowConfirm(v => !v)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                    {showConfirm ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                                </button>
                            </div>
                            {errors.confirmPassword && <p className="font-sans text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
                        </div>

                        {/* Terms */}
                        <div>
                            <label className="flex items-start gap-3 cursor-pointer group">
                                <input name="terms" type="checkbox" checked={form.terms} onChange={handleChange}
                                    className="mt-0.5 w-4 h-4 accent-rose-800 cursor-pointer flex-shrink-0" />
                                <span className="font-sans text-sm text-gray-600 leading-relaxed">
                                    I agree to the{' '}
                                    <span className="text-rose-800 font-semibold cursor-pointer hover:underline">Terms of Service</span>
                                    {' '}and{' '}
                                    <span className="text-rose-800 font-semibold cursor-pointer hover:underline">Privacy Policy</span>
                                </span>
                            </label>
                            {errors.terms && <p className="font-sans text-xs text-red-500 mt-1">{errors.terms}</p>}
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base">
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                    </svg>
                                    Creating your account...
                                </span>
                            ) : 'Create My Memory Vault 💍'}
                        </button>
                    </form>

                    <p className="font-sans text-sm text-gray-500 text-center mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="text-rose-800 font-semibold hover:underline">Sign in →</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}