import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiPlus, FiSearch, FiX } from 'react-icons/fi'
import { fetchGalleries, createGallery } from '../redux/slices/gallerySlice'
import GalleryCard from '../components/GalleryCard'
import SkeletonCard from '../components/SkeletonCard'
import { CATEGORIES } from '../utils/helpers'

const ALL_TABS = ['All', ...CATEGORIES]

export default function GalleryPage() {
    const dispatch = useDispatch()
    const { galleries, loading } = useSelector(state => state.gallery)

    const [activeTab, setActiveTab] = useState('All')
    const [showModal, setShowModal] = useState(false)
    const [editGallery, setEditGallery] = useState(null)
    const [search, setSearch] = useState('')

    // Modal form state
    const [form, setForm] = useState({ name: '', category: CATEGORIES[0], description: '' })
    const [formErrors, setFormErrors] = useState({})
    const [creating, setCreating] = useState(false)

    useEffect(() => {
        dispatch(fetchGalleries({ category: activeTab }))
    }, [dispatch, activeTab])

    const handleEdit = (gallery) => {
        setEditGallery(gallery)
        setForm({ name: gallery.name, category: gallery.category, description: gallery.description || '' })
        setShowModal(true)
    }

    const openCreateModal = () => {
        setEditGallery(null)
        setForm({ name: '', category: CATEGORIES[0], description: '' })
        setFormErrors({})
        setShowModal(true)
    }

    const validateForm = () => {
        const e = {}
        if (!form.name.trim()) e.name = 'Album name is required'
        else if (form.name.trim().length > 100) e.name = 'Name is too long (max 100 chars)'
        if (!form.category) e.category = 'Please select a category'
        setFormErrors(e)
        return Object.keys(e).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validateForm()) return
        setCreating(true)
        await dispatch(createGallery(form))
        setCreating(false)
        setShowModal(false)
        setForm({ name: '', category: CATEGORIES[0], description: '' })
    }

    // Filter by search
    const filtered = galleries.filter(g =>
        !search || g.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="page-container space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-serif text-4xl font-bold text-gray-800">Your Memory Albums</h1>
                    <p className="font-sans text-sm text-gray-400 mt-1">{galleries.length} album{galleries.length !== 1 ? 's' : ''} created</p>
                </div>
                <button onClick={openCreateModal} className="btn-primary self-start sm:self-auto">
                    <FiPlus size={16} /> New Album
                </button>
            </div>

            {/* Search + Category Tabs */}
            <div className="space-y-4">
                {/* Search */}
                <div className="relative max-w-sm">
                    <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search albums..."
                        className="input-field pl-10 pr-10"
                    />
                    {search && (
                        <button onClick={() => setSearch('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                            <FiX size={14} />
                        </button>
                    )}
                </div>

                {/* Category tabs - horizontal scroll */}
                <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-none">
                    {ALL_TABS.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-sans font-medium transition-all duration-200
                ${activeTab === tab
                                    ? 'bg-rose-800 text-white shadow-rose'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:border-rose-300 hover:text-rose-800'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Gallery Grid */}
            {loading ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
                </div>
            ) : filtered.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filtered.map(gallery => (
                        <GalleryCard key={gallery._id} gallery={gallery} onEdit={handleEdit} />
                    ))}
                </div>
            ) : (
                <div className="card p-16 text-center">
                    <div className="text-6xl mb-4">📁</div>
                    <h3 className="font-serif text-2xl text-gray-700 mb-2">
                        {search ? 'No albums match your search' : 'No albums yet'}
                    </h3>
                    <p className="font-sans text-sm text-gray-400 mb-6">
                        {search ? 'Try a different search term' : 'Create your first memory album to get started'}
                    </p>
                    {!search && (
                        <button onClick={openCreateModal} className="btn-primary">
                            <FiPlus size={16} /> Create First Album
                        </button>
                    )}
                </div>
            )}

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
                    <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 animate-fade-in-up">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
                        >
                            <FiX size={16} />
                        </button>

                        <h2 className="font-serif text-2xl font-bold text-gray-800 mb-6">
                            {editGallery ? 'Edit Album' : 'Create New Album'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Album Name *</label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setFormErrors(er => ({ ...er, name: '' })) }}
                                    placeholder="e.g. Our Wedding Ceremony"
                                    className={`input-field ${formErrors.name ? 'input-error' : ''}`}
                                    maxLength={100}
                                />
                                {formErrors.name && <p className="font-sans text-xs text-red-500 mt-1">{formErrors.name}</p>}
                            </div>

                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">Category *</label>
                                <select
                                    value={form.category}
                                    onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                                    className={`input-field ${formErrors.category ? 'input-error' : ''}`}
                                >
                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                {formErrors.category && <p className="font-sans text-xs text-red-500 mt-1">{formErrors.category}</p>}
                            </div>

                            <div>
                                <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">
                                    Description <span className="text-gray-400 font-normal">(optional)</span>
                                </label>
                                <textarea
                                    value={form.description}
                                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                                    placeholder="Add a short description..."
                                    rows={3}
                                    maxLength={500}
                                    className="input-field resize-none"
                                />
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-secondary py-2.5">
                                    Cancel
                                </button>
                                <button type="submit" disabled={creating} className="flex-1 btn-primary py-2.5">
                                    {creating ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                            </svg>
                                            Creating...
                                        </span>
                                    ) : editGallery ? 'Save Changes' : 'Create Album'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}