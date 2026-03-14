import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiEdit3, FiCalendar, FiMail, FiUser, FiHeart, FiX, FiSave } from 'react-icons/fi'
import { updateProfile } from '../redux/slices/authSlice'
import axiosInstance from '../utils/axiosInstance'
import StatCard from '../components/StatCard'
import { formatDate, timeAgo, getCategoryEmoji } from '../utils/helpers'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

export default function ProfilePage() {
    const dispatch = useDispatch()
    const { user } = useSelector(state => state.auth)

    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [editOpen, setEditOpen] = useState(false)
    const [saving, setSaving] = useState(false)

    const [form, setForm] = useState({
        name: user?.name || '',
        partnerName: user?.partnerName || '',
        weddingDate: user?.weddingDate ? user.weddingDate.slice(0, 10) : '',
        bio: user?.bio || '',
    })

    useEffect(() => {
        axiosInstance.get('/user/profile').then(res => {
            setStats(res.data.stats)
        }).catch(console.error).finally(() => setLoading(false))
    }, [])

    const handleSave = async (e) => {
        e.preventDefault()
        setSaving(true)
        await dispatch(updateProfile(form))
        setSaving(false)
        setEditOpen(false)
    }

    const chartData = (stats?.categoryBreakdown || []).map(c => ({
        name: c.category.length > 10 ? c.category.slice(0, 10) + '…' : c.category,
        count: c.count,
        emoji: getCategoryEmoji(c.category),
    }))

    const COLORS = ['#9f1239', '#be123c', '#e11d48', '#f43f5e', '#fb7185', '#fda4af', '#fecdd3', '#ffe4e6', '#d97706', '#f59e0b']

    return (
        <div className="page-container space-y-8">
            <h1 className="font-serif text-4xl font-bold text-gray-800">My Profile</h1>

            {/* Profile Header Card */}
            <div className="card p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                    {/* Avatar */}
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-rose-100 to-rose-200 border-4 border-rose-200 flex items-center justify-center flex-shrink-0 overflow-hidden shadow-rose">
                        {user?.profilePicture ? (
                            <img src={user.profilePicture} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                            <span className="font-serif text-4xl font-bold text-rose-800">{user?.name?.[0]?.toUpperCase()}</span>
                        )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                            <div>
                                <h2 className="font-serif text-3xl font-bold text-gray-800 leading-tight">
                                    {user?.name}
                                    {user?.partnerName && (
                                        <span className="font-cursive font-normal text-rose-700 italic"> & {user.partnerName}</span>
                                    )}
                                </h2>
                                <div className="flex items-center gap-1.5 mt-1 text-sm font-sans text-gray-400">
                                    <FiMail size={13} /> {user?.email}
                                </div>
                                {user?.weddingDate && (
                                    <div className="flex items-center gap-1.5 mt-1 text-sm font-sans text-rose-700">
                                        <FiCalendar size={13} /> Wedding: {formatDate(user.weddingDate)}
                                    </div>
                                )}
                                {user?.bio && (
                                    <p className="font-sans text-sm text-gray-500 mt-2 max-w-md">{user.bio}</p>
                                )}
                                <p className="font-sans text-xs text-gray-400 mt-2">
                                    Member since {formatDate(user?.createdAt)}
                                </p>
                            </div>
                            <button onClick={() => setEditOpen(true)} className="btn-secondary text-sm py-2 flex-shrink-0">
                                <FiEdit3 size={14} /> Edit Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats */}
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
                    <StatCard icon="📁" label="Albums Created" value={stats?.totalGalleries ?? 0} color="gold" />
                    <StatCard icon="📸" label="Photos Uploaded" value={stats?.totalImages ?? 0} color="rose" />
                    <StatCard icon="🎬" label="Videos Uploaded" value={stats?.totalVideos ?? 0} color="purple" />
                    <StatCard
                        icon="💾"
                        label="Storage Used"
                        value={stats?.storageUsed ?? '0 B'}
                        sub={stats?.lastUpload ? `Last upload ${timeAgo(stats.lastUpload)}` : 'No uploads yet'}
                        color="green"
                    />
                </div>
            )}

            {/* Category Chart */}
            {!loading && chartData.length > 0 && (
                <div className="card p-6">
                    <h2 className="font-serif text-2xl font-semibold text-gray-800 mb-5">Photos by Category</h2>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                            <XAxis dataKey="name" tick={{ fontFamily: 'DM Sans', fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontFamily: 'DM Sans', fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ fontFamily: 'DM Sans', fontSize: 12, borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                                formatter={(value) => [`${value} album${value !== 1 ? 's' : ''}`, 'Count']}
                            />
                            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                                {chartData.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}

            {/* Account details */}
            <div className="card p-6">
                <h2 className="font-serif text-2xl font-semibold text-gray-800 mb-4">Account Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    {[
                        { label: 'Full Name', value: user?.name, icon: FiUser },
                        { label: 'Email Address', value: user?.email, icon: FiMail },
                        { label: "Partner's Name", value: user?.partnerName || '—', icon: FiHeart },
                        { label: 'Wedding Date', value: user?.weddingDate ? formatDate(user.weddingDate) : '—', icon: FiCalendar },
                    ].map(({ label, value, icon: Icon }) => (
                        <div key={label} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                            <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center flex-shrink-0">
                                <Icon className="text-rose-700" size={15} />
                            </div>
                            <div>
                                <p className="font-sans text-xs text-gray-400">{label}</p>
                                <p className="font-sans text-sm font-medium text-gray-800 mt-0.5">{value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Edit Modal */}
            {editOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setEditOpen(false)} />
                    <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 animate-fade-in-up">
                        <button onClick={() => setEditOpen(false)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors">
                            <FiX size={16} />
                        </button>
                        <h2 className="font-serif text-2xl font-bold text-gray-800 mb-6">Edit Profile</h2>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                                <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    className="input-field" required />
                            </div>
                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Partner's Name</label>
                                <input type="text" value={form.partnerName} onChange={e => setForm(f => ({ ...f, partnerName: e.target.value }))}
                                    placeholder="Optional" className="input-field" />
                            </div>
                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Wedding Date</label>
                                <input type="date" value={form.weddingDate} onChange={e => setForm(f => ({ ...f, weddingDate: e.target.value }))}
                                    className="input-field" />
                            </div>
                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">
                                    Bio <span className="text-gray-400 font-normal">({form.bio.length}/300)</span>
                                </label>
                                <textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                                    placeholder="Tell your love story..." rows={3} maxLength={300}
                                    className="input-field resize-none" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setEditOpen(false)} className="flex-1 btn-secondary py-2.5">Cancel</button>
                                <button type="submit" disabled={saving} className="flex-1 btn-primary py-2.5">
                                    {saving ? 'Saving...' : <><FiSave size={14} /> Save Changes</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}