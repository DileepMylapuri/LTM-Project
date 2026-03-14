import { useEffect, useState, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiTrash2, FiUsers, FiImage, FiHardDrive, FiTrendingUp, FiRefreshCw } from 'react-icons/fi'
import axiosInstance from '../utils/axiosInstance'
import StatCard from '../components/StatCard'
import ConfirmModal from '../components/ConfirmModal'
import { formatDate, timeAgo } from '../utils/helpers'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
    const { user } = useSelector(state => state.auth)
    const navigate = useNavigate()

    const [platformStats, setPlatformStats] = useState(null)
    const [users, setUsers] = useState([])
    const [total, setTotal] = useState(0)
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [searchInput, setSearchInput] = useState('')
    const [page, setPage] = useState(1)
    const [pages, setPages] = useState(1)
    const [deleteTarget, setDeleteTarget] = useState(null)
    const [deleting, setDeleting] = useState(false)

    // Guard
    if (user?.role !== 'admin') {
        return (
            <div className="page-container text-center py-20">
                <div className="text-6xl mb-4">🚫</div>
                <h2 className="font-serif text-3xl text-gray-800 mb-3">Access Denied</h2>
                <p className="font-sans text-gray-500 mb-6">You don't have permission to view this page.</p>
                <button onClick={() => navigate('/home')} className="btn-primary">Back to Home</button>
            </div>
        )
    }

    const fetchData = useCallback(async () => {
        setLoading(true)
        try {
            const [statsRes, usersRes] = await Promise.all([
                axiosInstance.get('/admin/stats'),
                axiosInstance.get(`/admin/users?search=${search}&page=${page}&limit=15`)
            ])
            setPlatformStats(statsRes.data)
            setUsers(usersRes.data.users)
            setTotal(usersRes.data.total)
            setPages(usersRes.data.pages)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }, [search, page])

    useEffect(() => { fetchData() }, [fetchData])

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(searchInput)
            setPage(1)
        }, 400)
        return () => clearTimeout(timer)
    }, [searchInput])

    const handleDelete = async () => {
        if (!deleteTarget) return
        setDeleting(true)
        try {
            await axiosInstance.delete(`/admin/users/${deleteTarget._id}`)
            toast.success(`User ${deleteTarget.name} deleted.`)
            fetchData()
        } catch (err) {
            toast.error('Failed to delete user.')
        } finally {
            setDeleting(false)
            setDeleteTarget(null)
        }
    }

    return (
        <div className="page-container space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-serif text-4xl font-bold text-gray-800">Admin Dashboard</h1>
                    <p className="font-sans text-sm text-gray-400 mt-1">Platform overview and user management</p>
                </div>
                <button onClick={fetchData} className="btn-ghost border border-gray-200 text-sm">
                    <FiRefreshCw size={15} /> Refresh
                </button>
            </div>

            {/* Platform Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={<FiUsers size={20} />} label="Total Users" value={platformStats?.totalUsers ?? '—'} color="rose" />
                <StatCard icon={<FiImage size={20} />} label="Total Media Files" value={platformStats?.totalMedia ?? '—'} color="gold" />
                <StatCard icon={<FiHardDrive size={20} />} label="Total Storage" value={platformStats?.totalStorageUsed ?? '—'} color="blue" />
                <StatCard icon={<FiTrendingUp size={20} />} label="New This Week" value={platformStats?.newUsersThisWeek ?? '—'} sub="new registrations" color="green" />
            </div>

            {/* Users Table */}
            <div className="card overflow-hidden">
                <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <h2 className="font-serif text-xl font-semibold text-gray-800">
                        All Users <span className="font-sans text-sm text-gray-400 font-normal">({total})</span>
                    </h2>
                    <div className="relative max-w-xs">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                        <input
                            type="text"
                            value={searchInput}
                            onChange={e => setSearchInput(e.target.value)}
                            placeholder="Search users..."
                            className="input-field pl-9 py-2 text-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-10 text-center">
                            <div className="w-10 h-10 border-4 border-rose-200 border-t-rose-800 rounded-full animate-spin mx-auto mb-3" />
                            <p className="font-sans text-sm text-gray-400">Loading users...</p>
                        </div>
                    ) : users.length === 0 ? (
                        <div className="p-12 text-center">
                            <div className="text-5xl mb-3">👤</div>
                            <p className="font-sans text-gray-400">No users found</p>
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    {['User', 'Email', 'Role', 'Albums', 'Media', 'Joined', 'Actions'].map(h => (
                                        <th key={h} className="px-4 py-3 text-left font-sans text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {users.map(u => (
                                    <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-4 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold flex-shrink-0
                          ${u.role === 'admin' ? 'bg-gold-100 text-gold-700' : 'bg-rose-100 text-rose-800'}`}>
                                                    {u.name?.[0]?.toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-sans text-sm font-semibold text-gray-800">{u.name}</p>
                                                    {u.partnerName && <p className="font-sans text-xs text-gray-400">& {u.partnerName}</p>}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <p className="font-sans text-sm text-gray-600 truncate max-w-[180px]">{u.email}</p>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className={`badge text-xs ${u.role === 'admin' ? 'bg-gold-100 text-gold-700' : 'bg-rose-50 text-rose-700'}`}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <p className="font-sans text-sm text-gray-600 text-center">{u.galleries ?? 0}</p>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <p className="font-sans text-sm text-gray-600 text-center">{u.media ?? 0}</p>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <p className="font-sans text-xs text-gray-400">{formatDate(u.createdAt)}</p>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            {u.role !== 'admin' && (
                                                <button
                                                    onClick={() => setDeleteTarget(u)}
                                                    className="p-2 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                                                    title="Delete user"
                                                >
                                                    <FiTrash2 size={15} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                    <div className="p-4 border-t border-gray-100 flex items-center justify-between">
                        <p className="font-sans text-sm text-gray-400">
                            Page {page} of {pages}
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="btn-ghost border border-gray-200 text-sm px-4 py-2 disabled:opacity-40"
                            >
                                ← Prev
                            </button>
                            <button
                                onClick={() => setPage(p => Math.min(pages, p + 1))}
                                disabled={page === pages}
                                className="btn-ghost border border-gray-200 text-sm px-4 py-2 disabled:opacity-40"
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Platform Note */}
            <div className="card p-5 bg-amber-50 border border-amber-100">
                <p className="font-sans text-sm text-amber-800">
                    <strong>Admin Note:</strong> Deleting a user will permanently remove all their albums, photos, and videos. This action cannot be undone.
                </p>
            </div>

            {/* Delete confirm */}
            <ConfirmModal
                isOpen={!!deleteTarget}
                title="Delete User Account"
                message={`This will permanently delete ${deleteTarget?.name}'s account and ALL their memories. This cannot be undone.`}
                confirmLabel={deleting ? 'Deleting...' : 'Delete User'}
                danger
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    )
}