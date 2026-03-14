import { useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiX, FiChevronLeft, FiChevronRight, FiDownload } from 'react-icons/fi'
import { closeLightbox, openLightbox } from '../redux/slices/uiSlice'

export default function ImageLightbox({ mediaItems }) {
    const dispatch = useDispatch()
    const { lightboxOpen, lightboxIndex } = useSelector(state => state.ui)

    const current = mediaItems?.[lightboxIndex]
    const total = mediaItems?.length || 0

    const prev = useCallback(() => {
        if (lightboxIndex > 0) dispatch(openLightbox(lightboxIndex - 1))
    }, [dispatch, lightboxIndex])

    const next = useCallback(() => {
        if (lightboxIndex < total - 1) dispatch(openLightbox(lightboxIndex + 1))
    }, [dispatch, lightboxIndex, total])

    const close = useCallback(() => dispatch(closeLightbox()), [dispatch])

    useEffect(() => {
        if (!lightboxOpen) return
        const handler = (e) => {
            if (e.key === 'Escape') close()
            if (e.key === 'ArrowLeft') prev()
            if (e.key === 'ArrowRight') next()
        }
        document.addEventListener('keydown', handler)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', handler)
            document.body.style.overflow = 'auto'
        }
    }, [lightboxOpen, close, prev, next])

    if (!lightboxOpen || !current) return null

    const src = current.url || `/api/media/file/${current.fileId}`

    return (
        <div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={close}
        >
            {/* Counter */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/10 text-white text-sm font-sans px-4 py-1.5 rounded-full backdrop-blur-sm">
                {lightboxIndex + 1} / {total}
            </div>

            {/* Close */}
            <button
                onClick={close}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors backdrop-blur-sm z-10"
            >
                <FiX size={20} />
            </button>

            {/* Download */}
            <a
                href={src}
                download={current.originalName || 'memory'}
                target="_blank"
                rel="noreferrer"
                onClick={e => e.stopPropagation()}
                className="absolute top-4 right-16 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors backdrop-blur-sm z-10"
                title="Download"
            >
                <FiDownload size={18} />
            </a>

            {/* Prev */}
            {lightboxIndex > 0 && (
                <button
                    onClick={e => { e.stopPropagation(); prev() }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors backdrop-blur-sm z-10"
                >
                    <FiChevronLeft size={24} />
                </button>
            )}

            {/* Next */}
            {lightboxIndex < total - 1 && (
                <button
                    onClick={e => { e.stopPropagation(); next() }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors backdrop-blur-sm z-10"
                >
                    <FiChevronRight size={24} />
                </button>
            )}

            {/* Media */}
            <div
                className="max-w-5xl max-h-[85vh] w-full px-16"
                onClick={e => e.stopPropagation()}
            >
                {current.type === 'video' ? (
                    <video
                        src={src}
                        controls
                        autoPlay
                        className="max-h-[80vh] mx-auto rounded-lg shadow-2xl"
                        style={{ maxWidth: '100%' }}
                    />
                ) : (
                    <img
                        src={src}
                        alt={current.caption || 'Memory'}
                        className="max-h-[80vh] mx-auto rounded-lg shadow-2xl object-contain"
                        style={{ maxWidth: '100%' }}
                    />
                )}
                {current.caption && (
                    <p className="text-center text-white/80 text-sm font-sans mt-4 italic">{current.caption}</p>
                )}
            </div>
        </div>
    )
}