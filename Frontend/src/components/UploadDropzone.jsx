import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { FiUploadCloud, FiX, FiImage, FiVideo } from 'react-icons/fi'
import { formatFileSize } from '../utils/helpers'

const ACCEPTED = {
    'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
    'video/*': ['.mp4', '.mov', '.avi', '.webm'],
}
const MAX_SIZE = 50 * 1024 * 1024 // 50MB
const MAX_FILES = 20

export default function UploadDropzone({ files, onChange }) {
    const [captions, setCaptions] = useState({})

    const onDrop = useCallback((accepted, rejected) => {
        if (rejected.length > 0) {
            rejected.forEach(({ file, errors }) => {
                console.warn(`Rejected ${file.name}:`, errors.map(e => e.message).join(', '))
            })
        }
        // Merge with existing, avoid duplicates by name
        const existing = files.map(f => f.name)
        const newFiles = accepted.filter(f => !existing.includes(f.name))
        const combined = [...files, ...newFiles].slice(0, MAX_FILES)
        onChange(combined, captions)
    }, [files, onChange, captions])

    const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
        onDrop,
        accept: ACCEPTED,
        maxSize: MAX_SIZE,
        maxFiles: MAX_FILES,
        multiple: true,
    })

    const removeFile = (name) => {
        const updated = files.filter(f => f.name !== name)
        const updatedCaptions = { ...captions }
        delete updatedCaptions[name]
        setCaptions(updatedCaptions)
        onChange(updated, updatedCaptions)
    }

    const updateCaption = (name, value) => {
        const updated = { ...captions, [name]: value }
        setCaptions(updated)
        onChange(files, updated)
    }

    return (
        <div className="space-y-4">
            {/* Drop Zone */}
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 outline-none
          ${isDragReject ? 'border-red-400 bg-red-50' :
                        isDragActive ? 'border-rose-500 bg-rose-50 scale-[1.01]' :
                            'border-gray-200 bg-gray-50 hover:border-rose-300 hover:bg-rose-50'
                    }`}
            >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center gap-3">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${isDragActive ? 'bg-rose-100' : 'bg-gray-100'
                        }`}>
                        <FiUploadCloud
                            size={30}
                            className={isDragActive ? 'text-rose-600' : 'text-gray-400'}
                        />
                    </div>
                    {isDragReject ? (
                        <p className="font-sans text-red-600 font-medium">Some files are not accepted</p>
                    ) : isDragActive ? (
                        <p className="font-sans text-rose-700 font-semibold text-lg">Drop your memories here!</p>
                    ) : (
                        <>
                            <p className="font-sans text-gray-700 font-semibold">Drag & drop photos or videos here</p>
                            <p className="font-sans text-sm text-gray-400">or <span className="text-rose-700 font-semibold underline">click to browse</span></p>
                            <p className="font-sans text-xs text-gray-300 mt-1">JPG, PNG, WebP, GIF, MP4, MOV • Max 50MB per file • Up to 20 files</p>
                        </>
                    )}
                </div>
            </div>

            {/* File Previews */}
            {files.length > 0 && (
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <p className="font-sans text-sm font-semibold text-gray-700">{files.length} file{files.length !== 1 ? 's' : ''} selected</p>
                        <button
                            type="button"
                            onClick={() => { onChange([], {}); setCaptions({}) }}
                            className="text-xs font-sans text-red-500 hover:text-red-700 transition-colors"
                        >
                            Clear all
                        </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-80 overflow-y-auto pr-1">
                        {files.map(file => {
                            const isVideo = file.type.startsWith('video/')
                            const previewUrl = !isVideo ? URL.createObjectURL(file) : null
                            const tooLarge = file.size > MAX_SIZE

                            return (
                                <div key={file.name} className={`relative group rounded-xl overflow-hidden border-2 ${tooLarge ? 'border-red-400' : 'border-gray-200'}`}>
                                    {/* Preview */}
                                    <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                                        {isVideo ? (
                                            <div className="flex flex-col items-center gap-1 text-gray-400">
                                                <FiVideo size={28} />
                                                <span className="text-xs font-sans">Video</span>
                                            </div>
                                        ) : (
                                            <img src={previewUrl} alt={file.name} className="w-full h-full object-cover" />
                                        )}
                                    </div>

                                    {/* Remove btn */}
                                    <button
                                        type="button"
                                        onClick={() => removeFile(file.name)}
                                        className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <FiX size={12} />
                                    </button>

                                    {/* Info */}
                                    <div className="p-2 bg-white">
                                        <p className="font-sans text-xs text-gray-600 truncate">{file.name}</p>
                                        <p className={`font-sans text-xs ${tooLarge ? 'text-red-500 font-semibold' : 'text-gray-400'}`}>
                                            {formatFileSize(file.size)}
                                            {tooLarge && ' — too large!'}
                                        </p>
                                        {/* Caption input */}
                                        <input
                                            type="text"
                                            placeholder="Add caption..."
                                            value={captions[file.name] || ''}
                                            onChange={e => updateCaption(file.name, e.target.value)}
                                            className="mt-1.5 w-full text-xs font-sans px-2 py-1 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-rose-300"
                                            maxLength={200}
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}
        </div>
    )
}