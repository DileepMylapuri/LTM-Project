import { useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiArrowLeft, FiUploadCloud, FiTrash2, FiLoader } from 'react-icons/fi'
import { fetchGalleryById, deleteGallery } from '../redux/slices/gallerySlice'
import { fetchMediaByGallery, clearMedia } from '../redux/slices/mediaSlice'
import { openLightbox } from '../redux/slices/uiSlice'
import MediaCard from '../components/MediaCard'
import ImageLightbox from '../components/ImageLightbox'
import { getCategoryColor, getCategoryEmoji, formatDate } from '../utils/helpers'

export default function GalleryDetailPage() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { currentGallery, loading: galleryLoading } = useSelector(state => state.gallery)
    const { mediaItems, loading: mediaLoading, hasNextPage, currentPage, totalMedia } = useSelector(state => state.media)

    useEffect(() => {
        dispatch(fetchGalleryById(id))
        dispatch(clearMedia())
        dispatch(fetchMediaByGallery({ galleryId: id, page: 1 }))
        return () => dispatch(clearMedia())
    }, [dispatch, id])

    const loadMore = () => {
        dispatch(fetchMediaByGallery({ galleryId: id, page: currentPage + 1 }))
    }

    const handleOpenLightbox = (index) => {
        dispatch(openLightbox(index))
    }

    if (galleryLoading && !currentGallery) {
        return (
            <div className="page-container">
                <div className="flex items-center justify-center py-20">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-800 rounded-full animate-spin mx-auto mb-4" />
                        <p className="font-sans text-gray-400">Loading album...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="page-container space-y-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 font-sans text-sm text-gray-400">
                <Link to="/gallery" className="flex items-center gap-1 hover:text-rose-800 transition-colors">
                    <FiArrowLeft size={14} /> Gallery
                </Link>
                <span>/</span>
                <span className="text-gray-700 font-medium">{currentGallery?.name}</span>
            </div>

            {/* Gallery Header */}
            {currentGallery && (
                <div className="card p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2 flex-wrap">
                                <span className="text-3xl">{getCategoryEmoji(currentGallery.category)}</span>
                                <span className={`badge ${getCategoryColor(currentGallery.category)}`}>
                                    {currentGallery.category}
                                </span>
                            </div>
                            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
                                {currentGallery.name}
                            </h1>
                            {currentGallery.description && (
                                <p className="font-sans text-sm text-gray-500 mb-3">{currentGallery.description}</p>
                            )}
                            <div className="flex items-center gap-3 text-sm font-sans text-gray-400 flex-wrap">
                                <span>{totalMedia} {totalMedia === 1 ? 'memory' : 'memories'}</span>
                                <span>•</span>
                                <span>Created {formatDate(currentGallery.createdAt)}</span>
                            </div>
                        </div>

                        <div className="flex gap-2 flex-shrink-0">
                            <button
                                onClick={() => navigate('/upload', { state: { galleryId: id } })}
                                className="btn-primary text-sm py-2"
                            >
                                <FiUploadCloud size={15} /> Add More
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Media Grid */}
            {mediaLoading && mediaItems.length === 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {[...Array(12)].map((_, i) => (
                        <div key={i} className="skeleton aspect-square rounded-xl" />
                    ))}
                </div>
            ) : mediaItems.length > 0 ? (
                <div className="space-y-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {mediaItems.map((media, index) => (
                            <MediaCard
                                key={media._id}
                                media={media}
                                index={index}
                                onOpenLightbox={handleOpenLightbox}
                            />
                        ))}
                    </div>

                    {/* Load More */}
                    {hasNextPage && (
                        <div className="text-center">
                            <button
                                onClick={loadMore}
                                disabled={mediaLoading}
                                className="btn-secondary px-8"
                            >
                                {mediaLoading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                        </svg>
                                        Loading...
                                    </span>
                                ) : 'Load More Photos'}
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div className="card p-16 text-center">
                    <div className="text-6xl mb-4">📷</div>
                    <h3 className="font-serif text-2xl text-gray-600 mb-2">This album is empty</h3>
                    <p className="font-sans text-sm text-gray-400 mb-6">Upload your first memories to this album</p>
                    <button
                        onClick={() => navigate('/upload', { state: { galleryId: id } })}
                        className="btn-primary"
                    >
                        <FiUploadCloud size={16} /> Upload Memories
                    </button>
                </div>
            )}

            {/* Lightbox */}
            <ImageLightbox mediaItems={mediaItems} />
        </div>
    )
}