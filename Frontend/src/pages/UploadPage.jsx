import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useLocation } from 'react-router-dom'
import { FiFolder, FiPlus, FiCheck, FiUploadCloud } from 'react-icons/fi'
import { fetchGalleries, createGallery } from '../redux/slices/gallerySlice'
import { uploadMedia, setUploadProgress } from '../redux/slices/mediaSlice'
import UploadDropzone from '../components/UploadDropzone'
import { CATEGORIES } from '../utils/helpers'

export default function UploadPage() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const location = useLocation()
    const preselectedId = location.state?.galleryId

    const { galleries } = useSelector(state => state.gallery)
    const { uploading, uploadProgress } = useSelector(state => state.media)

    const [selectedGalleryId, setSelectedGalleryId] = useState(preselectedId || '')
    const [files, setFiles] = useState([])
    const [captions, setCaptions] = useState({})
    const [uploadDone, setUploadDone] = useState(false)

    // Create new gallery inline
    const [showCreate, setShowCreate] = useState(false)
    const [newGallery, setNewGallery] = useState({ name: '', category: CATEGORIES[0], description: '' })
    const [creating, setCreating] = useState(false)
    const [createErrors, setCreateErrors] = useState({})

    useEffect(() => {
        dispatch(fetchGalleries({}))
    }, [dispatch])

    const handleFilesChange = (newFiles, newCaptions) => {
        setFiles(newFiles)
        setCaptions(newCaptions)
        setUploadDone(false)
    }

    const handleCreateGallery = async (e) => {
        e.preventDefault()
        const errs = {}
        if (!newGallery.name.trim()) errs.name = 'Name required'
        if (Object.keys(errs).length) { setCreateErrors(errs); return }
        setCreating(true)
        const result = await dispatch(createGallery(newGallery))
        if (!result.error) {
            setSelectedGalleryId(result.payload._id)
            setShowCreate(false)
            setNewGallery({ name: '', category: CATEGORIES[0], description: '' })
        }
        setCreating(false)
    }

    const handleUpload = async () => {
        if (!selectedGalleryId || files.length === 0) return

        const invalidFiles = files.filter(f => f.size > 50 * 1024 * 1024)
        if (invalidFiles.length > 0) {
            alert(`${invalidFiles.length} file(s) exceed 50MB limit. Please remove them.`)
            return
        }

        const formData = new FormData()
        formData.append('galleryId', selectedGalleryId)

        const captionArray = files.map(f => captions[f.name] || '')
        formData.append('captions', JSON.stringify(captionArray))

        files.forEach(f => formData.append('files', f))

        const result = await dispatch(uploadMedia({
            formData,
            onProgress: (percent) => dispatch(setUploadProgress(percent))
        }))

        if (!result.error) {
            setUploadDone(true)
            setFiles([])
            setCaptions({})
            setTimeout(() => dispatch(setUploadProgress(0)), 2000)
        }
    }

    const canUpload = selectedGalleryId && files.length > 0 && !uploading

    return (
        <div className="page-container">
            <div className="max-w-5xl mx-auto space-y-8">
                <div>
                    <h1 className="font-serif text-4xl font-bold text-gray-800 mb-1">Upload Memories</h1>
                    <p className="font-sans text-sm text-gray-400">Add your precious photos and videos to your albums</p>
                </div>

                <div className="grid lg:grid-cols-5 gap-8">
                    {/* ── Left: Album Selection ── */}
                    <div className="lg:col-span-2 space-y-5">
                        <div className="card p-6">
                            <h2 className="font-serif text-xl font-semibold text-gray-800 mb-1 flex items-center gap-2">
                                <span className="w-7 h-7 rounded-full bg-rose-800 text-white text-sm flex items-center justify-center font-sans font-bold">1</span>
                                Choose Album
                            </h2>
                            <p className="font-sans text-xs text-gray-400 mb-4">Select an existing album or create a new one</p>

                            {/* Existing galleries list */}
                            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                                {galleries.length === 0 && !showCreate && (
                                    <p className="font-sans text-sm text-gray-400 text-center py-4">No albums yet</p>
                                )}
                                {galleries.map(g => (
                                    <button
                                        key={g._id}
                                        onClick={() => { setSelectedGalleryId(g._id); setShowCreate(false) }}
                                        className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 text-left
                      ${selectedGalleryId === g._id
                                                ? 'border-rose-700 bg-rose-50'
                                                : 'border-gray-200 hover:border-rose-300'
                                            }`}
                                    >
                                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                      ${selectedGalleryId === g._id ? 'bg-rose-100' : 'bg-gray-100'}`}>
                                            <FiFolder className={selectedGalleryId === g._id ? 'text-rose-700' : 'text-gray-500'} size={18} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className={`font-sans text-sm font-semibold truncate ${selectedGalleryId === g._id ? 'text-rose-800' : 'text-gray-700'}`}>
                                                {g.name}
                                            </p>
                                            <p className="font-sans text-xs text-gray-400">{g.category} • {g.mediaCount || 0} photos</p>
                                        </div>
                                        {selectedGalleryId === g._id && (
                                            <FiCheck className="text-rose-700 flex-shrink-0 ml-auto" size={18} />
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="border-t border-gray-100 mt-4 pt-4">
                                {!showCreate ? (
                                    <button
                                        onClick={() => { setShowCreate(true); setSelectedGalleryId('') }}
                                        className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-200 text-gray-500 hover:border-rose-400 hover:text-rose-700 py-3 rounded-xl text-sm font-sans font-medium transition-all duration-200"
                                    >
                                        <FiPlus size={16} /> Create New Album
                                    </button>
                                ) : (
                                    <form onSubmit={handleCreateGallery} className="space-y-3">
                                        <p className="font-sans text-sm font-semibold text-gray-700">New Album</p>
                                        <div>
                                            <input
                                                type="text"
                                                placeholder="Album name *"
                                                value={newGallery.name}
                                                onChange={e => { setNewGallery(f => ({ ...f, name: e.target.value })); setCreateErrors({}) }}
                                                className={`input-field text-sm ${createErrors.name ? 'input-error' : ''}`}
                                            />
                                            {createErrors.name && <p className="font-sans text-xs text-red-500 mt-1">{createErrors.name}</p>}
                                        </div>
                                        <select
                                            value={newGallery.category}
                                            onChange={e => setNewGallery(f => ({ ...f, category: e.target.value }))}
                                            className="input-field text-sm"
                                        >
                                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setShowCreate(false)}
                                                className="flex-1 btn-ghost text-sm py-2 border border-gray-200 rounded-lg"
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" disabled={creating} className="flex-1 btn-primary text-sm py-2">
                                                {creating ? '...' : 'Create'}
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* ── Right: Upload Zone ── */}
                    <div className="lg:col-span-3 space-y-5">
                        <div className="card p-6">
                            <h2 className="font-serif text-xl font-semibold text-gray-800 mb-1 flex items-center gap-2">
                                <span className="w-7 h-7 rounded-full bg-rose-800 text-white text-sm flex items-center justify-center font-sans font-bold">2</span>
                                Upload Files
                            </h2>
                            <p className="font-sans text-xs text-gray-400 mb-4">
                                Drag & drop or click to select photos and videos
                            </p>

                            <UploadDropzone files={files} onChange={handleFilesChange} />
                        </div>

                        {/* Upload Progress */}
                        {uploading && (
                            <div className="card p-5">
                                <div className="flex items-center justify-between mb-2">
                                    <p className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4 text-rose-700" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                        </svg>
                                        Uploading your memories...
                                    </p>
                                    <span className="font-sans text-sm font-bold text-rose-800">{uploadProgress}%</span>
                                </div>
                                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-rose-600 to-rose-800 rounded-full transition-all duration-300"
                                        style={{ width: `${uploadProgress}%` }}
                                    />
                                </div>
                                <p className="font-sans text-xs text-gray-400 mt-2">Please wait, do not close this page</p>
                            </div>
                        )}

                        {/* Success state */}
                        {uploadDone && (
                            <div className="card p-6 bg-emerald-50 border-emerald-200 border text-center">
                                <div className="text-4xl mb-2">🎉</div>
                                <h3 className="font-serif text-xl font-semibold text-emerald-800 mb-1">Upload Complete!</h3>
                                <p className="font-sans text-sm text-emerald-600 mb-4">Your memories have been saved successfully</p>
                                <div className="flex gap-3 justify-center">
                                    <button
                                        onClick={() => navigate(`/gallery/${selectedGalleryId}`)}
                                        className="btn-primary bg-emerald-700 hover:bg-emerald-800 text-sm py-2"
                                    >
                                        View in Gallery
                                    </button>
                                    <button
                                        onClick={() => setUploadDone(false)}
                                        className="btn-secondary border-emerald-600 text-emerald-700 text-sm py-2"
                                    >
                                        Upload More
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Upload button */}
                        {!uploadDone && (
                            <button
                                onClick={handleUpload}
                                disabled={!canUpload}
                                className={`w-full py-4 rounded-2xl font-sans font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200
                  ${canUpload
                                        ? 'bg-rose-800 text-white hover:bg-rose-900 shadow-rose hover:-translate-y-0.5 active:scale-95'
                                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                <FiUploadCloud size={18} />
                                {!selectedGalleryId
                                    ? 'Select an album first'
                                    : files.length === 0
                                        ? 'Add files to upload'
                                        : `Upload ${files.length} Memor${files.length === 1 ? 'y' : 'ies'}`
                                }
                            </button>
                        )}

                        {/* Helper note */}
                        {!selectedGalleryId && files.length > 0 && (
                            <p className="font-sans text-xs text-amber-600 text-center flex items-center justify-center gap-1">
                                ⚠️ Please select or create an album before uploading
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}