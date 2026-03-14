import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { FiTrash2, FiPlay, FiZoomIn } from 'react-icons/fi'
import { deleteMedia } from '../redux/slices/mediaSlice'
import ConfirmModal from './ConfirmModal'

export default function MediaCard({ media, index, onOpenLightbox }) {
    const [showConfirm, setShowConfirm] = useState(false)
    const [imgError, setImgError] = useState(false)
    const dispatch = useDispatch()

    const isVideo = media.type === 'video'
    const src = media.url || `/api/media/file/${media.fileId}`

    const handleDelete = async () => {
        await dispatch(deleteMedia(media._id))
        setShowConfirm(false)
    }

    return (
        <>
            <div className="group relative overflow-hidden rounded-xl bg-gray-100 cursor-pointer aspect-square">
                {isVideo ? (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                        <video
                            src={src}
                            className="w-full h-full object-cover opacity-80"
                            preload="metadata"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                                <FiPlay className="text-rose-800 ml-1" size={20} />
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        {imgError ? (
                            <div className="w-full h-full bg-rose-50 flex items-center justify-center">
                                <span className="text-3xl">📷</span>
                            </div>
                        ) : (
                            <img
                                src={src}
                                alt={media.caption || media.originalName || 'Memory'}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                onError={() => setImgError(true)}
                            />
                        )}
                    </>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                    <button
                        onClick={() => onOpenLightbox?.(index)}
                        className="bg-white/90 text-gray-800 p-2.5 rounded-full hover:bg-white transition-colors"
                        title="View"
                    >
                        <FiZoomIn size={16} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowConfirm(true) }}
                        className="bg-red-500/90 text-white p-2.5 rounded-full hover:bg-red-600 transition-colors"
                        title="Delete"
                    >
                        <FiTrash2 size={15} />
                    </button>
                </div>

                {/* Caption */}
                {media.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-white text-xs font-sans line-clamp-1">{media.caption}</p>
                    </div>
                )}
            </div>

            <ConfirmModal
                isOpen={showConfirm}
                title="Delete Photo"
                message="Remove this photo permanently from your album?"
                confirmLabel="Delete"
                danger
                onConfirm={handleDelete}
                onCancel={() => setShowConfirm(false)}
            />
        </>
    )
}