import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { FiUploadCloud, FiImage, FiFolder, FiPlus, FiCamera } from 'react-icons/fi'
import axiosInstance from '../utils/axiosInstance'
import StatCard from '../components/StatCard'
import WeddingQuote from '../components/WeddingQuote'
import { getWeddingStatus, formatDate, formatFileSize, timeAgo } from '../utils/helpers'

export default function HomePage() {
    const { user } = useSelector(state => state.auth)
    const navigate = useNavigate()
    const [stats, setStats] = useState(null)
    const [recentMedia, setRecentMedia] = useState([])
    const [loading, setLoading] = useState(true)

    const weddingStatus = getWeddingStatus(user?.weddingDate)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [profileRes, galleriesRes] = await Promise.all([
                    axiosInstance.get('/user/profile'),
                    axiosInstance.get('/galleries?sort=newest'),
                ])
                setStats(profileRes.data.stats)

                // Gather recent media from first few galleries
                const galleries = galleriesRes.data.galleries || []
                const previews = galleries.flatMap(g => (g.preview || []).map(p => ({ ...p, galleryName: g.name, galleryId: g._id })))
                setRecentMedia(previews.slice(0, 8))
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    const greetingTime = () => {
        const h = new Date().getHours()
        if (h < 12) return 'Good morning'
        if (h < 17) return 'Good afternoon'
        return 'Good evening'
    }

    return (
        <div className="page-container space-y-10">

            {/* ── Welcome Banner ── */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-800 via-rose-700 to-rose-900 p-8 sm:p-10 text-white">
                <div className="absolute top-0 right-0 text-[200px] opacity-5 leading-none select-none pointer-events-none">💍</div>
                <div className="absolute bottom-0 left-1/3 text-8xl opacity-10 animate-float select-none pointer-events-none">🌸</div>

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                    <div>
                        <p className="font-sans text-rose-200 text-sm font-medium mb-1">{greetingTime()},</p>
                        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-2">
                            {user?.name}
                            {user?.partnerName && (
                                <span className="font-cursive font-normal text-gold-300 italic"> & {user.partnerName}</span>
                            )}
                            &nbsp;💍
                        </h1>

                        {weddingStatus && (
                            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-sans font-semibold mt-2
                ${weddingStatus.color === 'rose' ? 'bg-white/20 text-white' : 'bg-gold-400/30 text-gold-200'}`}>
                                {weddingStatus.message}
                            </div>
                        )}

                        {!weddingStatus && user?.weddingDate && (
                            <p className="font-sans text-rose-200 text-sm mt-2">Wedding date: {formatDate(user.weddingDate)}</p>
                        )}
                    </div>

                    <div className="flex gap-3 flex-wrap">
                        <button
                            onClick={() => navigate('/upload')}
                            className="flex items-center gap-2 bg-white text-rose-900 font-sans font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-cream-50 transition-all duration-200 shadow-lg"
                        >
                            <FiUploadCloud size={16} /> Upload Memories
                        </button>
                        <button
                            onClick={() => navigate('/gallery')}
                            className="flex items-center gap-2 border-2 border-white/40 text-white font-sans font-medium text-sm px-5 py-2.5 rounded-xl hover:bg-white/10 transition-all duration-200"
                        >
                            <FiImage size={16} /> View Gallery
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Stats Row ── */}
            {loading ? (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="card p-5 space-y-3">
                            <div className="skeleton h-4 w-24 rounded" />
                            <div className="skeleton h-8 w-16 rounded" />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard icon="📸" label="Total Photos" value={stats?.totalImages ?? 0} color="rose" />
                    <StatCard icon="🎬" label="Total Videos" value={stats?.totalVideos ?? 0} color="purple" />
                    <StatCard icon="📁" label="Albums Created" value={stats?.totalGalleries ?? 0} color="gold" />
                    <StatCard icon="💾" label="Storage Used" value={stats?.storageUsed ?? '0 B'} color="green" />
                </div>
            )}

            {/* ── Quick Actions ── */}
            <div>
                <h2 className="font-serif text-2xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Link to="/upload"
                        className="group card p-6 flex flex-col items-center text-center gap-3 hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 border-transparent hover:border-rose-200">
                        <div className="w-14 h-14 rounded-2xl bg-rose-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">📤</div>
                        <div>
                            <p className="font-serif text-lg font-semibold text-gray-800">Upload Memories</p>
                            <p className="font-sans text-xs text-gray-400 mt-1">Add new photos & videos</p>
                        </div>
                    </Link>
                    <Link to="/gallery"
                        className="group card p-6 flex flex-col items-center text-center gap-3 hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 border-transparent hover:border-rose-200">
                        <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">🖼️</div>
                        <div>
                            <p className="font-serif text-lg font-semibold text-gray-800">Browse Gallery</p>
                            <p className="font-sans text-xs text-gray-400 mt-1">View your albums</p>
                        </div>
                    </Link>
                    <Link to="/profile"
                        className="group card p-6 flex flex-col items-center text-center gap-3 hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 border-transparent hover:border-rose-200">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">👤</div>
                        <div>
                            <p className="font-serif text-lg font-semibold text-gray-800">My Profile</p>
                            <p className="font-sans text-xs text-gray-400 mt-1">View your stats & details</p>
                        </div>
                    </Link>
                </div>
            </div>

            {/* ── Recent Uploads ── */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-serif text-2xl font-semibold text-gray-800">Recent Memories</h2>
                    <Link to="/gallery" className="font-sans text-sm font-semibold text-rose-700 hover:underline">
                        View all →
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="skeleton aspect-square rounded-xl" />
                        ))}
                    </div>
                ) : recentMedia.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {recentMedia.map((media, i) => (
                            <div
                                key={i}
                                onClick={() => navigate(`/gallery/${media.galleryId}`)}
                                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-gray-100"
                            >
                                <img
                                    src={media.url}
                                    alt=""
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
                                    <span className="font-sans text-white text-xs truncate">{media.galleryName}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="card p-12 text-center">
                        <div className="text-5xl mb-3">📷</div>
                        <p className="font-serif text-xl text-gray-600 mb-2">No memories yet</p>
                        <p className="font-sans text-sm text-gray-400 mb-5">Start by uploading your first wedding photos</p>
                        <Link to="/upload" className="btn-primary">
                            <FiUploadCloud size={16} /> Upload Now
                        </Link>
                    </div>
                )}
            </div>

            {/* ── Wedding Quote ── */}
            <div className="card p-10 bg-gradient-to-br from-rose-50 to-cream-100 border-0">
                <WeddingQuote />
            </div>

            {/* ── Coming Soon Teasers ── */}
            <div>
                <h2 className="font-serif text-2xl font-semibold text-gray-800 mb-4">Coming Soon ✨</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                    {[
                        { icon: '🖨️', title: 'Print Your Album', desc: 'Order beautiful printed photobooks' },
                        { icon: '🔗', title: 'Share Gallery', desc: 'Create sharable links for family' },
                        { icon: '🎂', title: 'Anniversary Reminders', desc: 'Never miss your special day' },
                    ].map(({ icon, title, desc }) => (
                        <div key={title} className="card p-5 flex items-center gap-4 opacity-60">
                            <div className="text-3xl">{icon}</div>
                            <div>
                                <p className="font-sans text-sm font-semibold text-gray-700">{title}</p>
                                <p className="font-sans text-xs text-gray-400">{desc}</p>
                            </div>
                            <span className="ml-auto badge bg-gray-100 text-gray-500 text-xs flex-shrink-0">Soon</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}