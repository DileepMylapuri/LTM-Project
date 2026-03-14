import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FiEdit2, FiTrash2, FiEye, FiImage } from 'react-icons/fi'
import { deleteGallery } from '../redux/slices/gallerySlice'
import { getCategoryColor, getCategoryEmoji, formatShortDate } from '../utils/helpers'
import ConfirmModal from './ConfirmModal'

export default function GalleryCard({ gallery, onEdit }) {
    const [showConfirm, setShowConfirm] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleDelete = async () => {
        setDeleting(true)
        await dispatch(deleteGallery(gallery._id))
        setDeleting(false)
        setShowConfirm(false)
    }

    const preview = gallery.preview || []
    const coverImg = gallery.coverImage
        ? gallery.coverImage
        : preview[0]?.url || null

    return (
        <>
            <div className="group card hover:shadow-card transition-all duration-300 cursor-pointer overflow-visible relative">
                {/* Cover image / grid preview */}
                <div
                    className="relative overflow-hidden bg-gradient-to-br from-rose-50 to-cream-200"
                    style={{ height: 180 }}
                    onClick={() => navigate(`/gallery/${gallery._id}`)}
                >
                    {coverImg ? (
                        <img
                            src={coverImg}
                            alt={gallery.name}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                            <span className="text-5xl">{getCategoryEmoji(gallery.category)}</span>
                            <p className="text-sm font-sans text-gray-400">No photos yet</p>
                        </div>
                    )}

                    {/* 2×2 mini preview tiles (overlay bottom-right) */}
                    {preview.length >= 4 && (
                        <div className="absolute bottom-2 right-2 grid grid-cols-2 gap-0.5 w-16 h-16 rounded-lg overflow-hidden shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {preview.slice(0, 4).map((m, i) => (
                                <img key={i} src={m.url} alt="" className="w-full h-full object-cover" />
                            ))}
                        </div>
                    )}

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                        <button
                            onClick={(e) => { e.stopPropagation(); navigate(`/gallery/${gallery._id}`) }}
                            className="flex items-center gap-1.5 bg-white/90 text-gray-800 text-xs font-sans font-semibold px-3 py-2 rounded-lg hover:bg-white transition-colors"
                        >
                            <FiEye size={13} /> View
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onEdit?.(gallery) }}
                            className="bg-white/90 text-gray-800 p-2 rounded-lg hover:bg-white transition-colors"
                        >
                            <FiEdit2 size={13} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); setShowConfirm(true) }}
                            className="bg-red-500/90 text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
                        >
                            <FiTrash2 size={13} />
                        </button>
                    </div>
                </div>

                {/* Card body */}
                <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                        <h3
                            className="font-serif text-lg font-semibold text-gray-800 leading-tight line-clamp-1 cursor-pointer hover:text-rose-800 transition-colors"
                            onClick={() => navigate(`/gallery/${gallery._id}`)}
                        >
                            {gallery.name}
                        </h3>
                        <span className={`badge flex-shrink-0 ${getCategoryColor(gallery.category)}`}>
                            {getCategoryEmoji(gallery.category)} {gallery.category}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-sans text-gray-400">
                        <span className="flex items-center gap-1">
                            <FiImage size={12} />
                            {gallery.mediaCount || 0} {gallery.mediaCount === 1 ? 'photo' : 'photos'}
                        </span>
                        <span>•</span>
                        <span>{formatShortDate(gallery.createdAt)}</span>
                    </div>

                    {gallery.description && (
                        <p className="mt-2 text-xs font-sans text-gray-400 line-clamp-2">{gallery.description}</p>
                    )}
                </div>
            </div>

            <ConfirmModal
                isOpen={showConfirm}
                title="Delete Album"
                message={`Are you sure you want to delete "${gallery.name}"? All photos and videos in this album will be permanently deleted.`}
                confirmLabel={deleting ? 'Deleting...' : 'Delete Album'}
                danger
                onConfirm={handleDelete}
                onCancel={() => setShowConfirm(false)}
            />
        </>
    )
}