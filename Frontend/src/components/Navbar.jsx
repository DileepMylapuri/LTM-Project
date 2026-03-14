import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../redux/slices/authSlice'
import {
    FiHome, FiImage, FiUploadCloud, FiUser, FiInfo, FiShield,
    FiMenu, FiX, FiLogOut, FiChevronDown, FiCamera
} from 'react-icons/fi'
import { GiDiamondRing } from 'react-icons/gi'

const BASE_LINKS = [
    { to: '/home', label: 'Home', icon: FiHome },
    { to: '/gallery', label: 'Gallery', icon: FiImage },
    { to: '/upload', label: 'Upload', icon: FiUploadCloud },
    { to: '/profile', label: 'Profile', icon: FiUser },
    { to: '/about', label: 'About', icon: FiInfo },
]

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const { user } = useSelector(state => state.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const dropdownRef = useRef(null)

    const navLinks = user?.role === 'admin'
        ? [...BASE_LINKS, { to: '/admin', label: 'Admin', icon: FiShield }]
        : BASE_LINKS

    // Close dropdown on outside click
    useEffect(() => {
        function handleClick(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [])

    const handleLogout = () => {
        dispatch(logout())
        setDropdownOpen(false)
        navigate('/')
    }

    const avatar = (size = 'md') => {
        const s = size === 'sm' ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-base'
        return (
            <div className={`${s} rounded-full bg-rose-100 border-2 border-rose-200 flex items-center justify-center overflow-hidden flex-shrink-0`}>
                {user?.profilePicture
                    ? <img src={user.profilePicture} alt={user.name} className="w-full h-full object-cover" />
                    : <span className="font-sans font-semibold text-rose-800">{user?.name?.[0]?.toUpperCase() || 'U'}</span>
                }
            </div>
        )
    }

    return (
        <div className="min-h-screen flex flex-col bg-cream-50">
            {/* ── Header ── */}
            <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-soft">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">

                        {/* Logo */}
                        <Link to="/home" className="flex items-center gap-2 group flex-shrink-0">
                            <GiDiamondRing className="text-rose-800 text-2xl transition-transform duration-300 group-hover:rotate-12" />
                            <span className="font-serif text-xl text-rose-900 font-semibold hidden sm:block">Lifetime Memory</span>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {navLinks.map(({ to, label, icon: Icon }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    className={({ isActive }) =>
                                        `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-sans font-medium transition-all duration-200
                    ${isActive
                                            ? 'bg-rose-50 text-rose-800 font-semibold'
                                            : 'text-gray-500 hover:text-rose-800 hover:bg-rose-50'
                                        }`
                                    }
                                >
                                    <Icon size={15} />
                                    {label}
                                </NavLink>
                            ))}
                        </nav>

                        {/* Desktop User Menu */}
                        <div className="hidden lg:flex items-center gap-3" ref={dropdownRef}>
                            <div className="relative">
                                <button
                                    onClick={() => setDropdownOpen(v => !v)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-rose-50 transition-all duration-200"
                                >
                                    {avatar('sm')}
                                    <div className="text-left leading-tight">
                                        <p className="text-sm font-sans font-semibold text-gray-800">{user?.name}</p>
                                        {user?.partnerName && (
                                            <p className="text-xs text-gray-400">& {user.partnerName}</p>
                                        )}
                                    </div>
                                    <FiChevronDown
                                        size={14}
                                        className={`text-gray-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                                    />
                                </button>

                                {dropdownOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden z-50 animate-fade-in-up">
                                        <div className="px-4 py-3 bg-rose-50 border-b border-rose-100">
                                            <p className="text-xs font-sans font-semibold text-rose-800 uppercase tracking-wide">Signed in as</p>
                                            <p className="text-sm font-sans font-medium text-gray-700 mt-0.5 truncate">{user?.email}</p>
                                        </div>
                                        <div className="py-1">
                                            <Link
                                                to="/profile"
                                                onClick={() => setDropdownOpen(false)}
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm font-sans text-gray-700 hover:bg-rose-50 hover:text-rose-800 transition-colors"
                                            >
                                                <FiUser size={15} /> My Profile
                                            </Link>
                                            <Link
                                                to="/upload"
                                                onClick={() => setDropdownOpen(false)}
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm font-sans text-gray-700 hover:bg-rose-50 hover:text-rose-800 transition-colors"
                                            >
                                                <FiCamera size={15} /> Upload Memories
                                            </Link>
                                        </div>
                                        <div className="border-t border-gray-100 py-1">
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-sans text-red-600 hover:bg-red-50 transition-colors"
                                            >
                                                <FiLogOut size={15} /> Sign Out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setMobileOpen(v => !v)}
                            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-rose-50 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="lg:hidden bg-white border-t border-rose-100 px-4 py-3 space-y-1 shadow-lg">
                        {navLinks.map(({ to, label, icon: Icon }) => (
                            <NavLink
                                key={to}
                                to={to}
                                onClick={() => setMobileOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-sm font-medium transition-all duration-200
                  ${isActive ? 'bg-rose-50 text-rose-800 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`
                                }
                            >
                                <Icon size={17} /> {label}
                            </NavLink>
                        ))}

                        {/* Mobile user section */}
                        <div className="border-t border-gray-100 mt-2 pt-3">
                            <div className="flex items-center gap-3 px-4 py-2 mb-2">
                                {avatar()}
                                <div>
                                    <p className="font-sans font-semibold text-gray-800 text-sm">{user?.name}</p>
                                    <p className="font-sans text-xs text-gray-400">{user?.email}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => { handleLogout(); setMobileOpen(false) }}
                                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-sans font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                            >
                                <FiLogOut size={17} /> Sign Out
                            </button>
                        </div>
                    </div>
                )}
            </header>

            {/* ── Page Content ── */}
            <main className="flex-1 overflow-auto">
                <Outlet />
            </main>
        </div>
    )
}