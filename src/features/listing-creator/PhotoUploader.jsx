import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, GripVertical } from 'lucide-react'
import { PHOTO_CONSTRAINTS } from '../../utils/constants'

export default function PhotoUploader({ photos, setPhotos }) {
  const [draggedIndex, setDraggedIndex] = useState(null)

  const onDrop = useCallback(
    (acceptedFiles) => {
      const newPhotos = acceptedFiles
        .filter((file) => file.size <= PHOTO_CONSTRAINTS.MAX_FILE_SIZE)
        .slice(0, PHOTO_CONSTRAINTS.MAX_PHOTOS - photos.length)
        .map((file) => ({
          id: Math.random().toString(36).substr(2, 9),
          file,
          preview: URL.createObjectURL(file),
        }))

      setPhotos([...photos, ...newPhotos])
    },
    [photos, setPhotos]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': PHOTO_CONSTRAINTS.ACCEPTED_FORMATS,
    },
    maxFiles: PHOTO_CONSTRAINTS.MAX_PHOTOS - photos.length,
  })

  const removePhoto = (id) => {
    setPhotos(photos.filter((p) => p.id !== id))
  }

  const handleDragStart = (e, index) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e, index) => {
    e.preventDefault()
    if (draggedIndex !== null && draggedIndex !== index) {
      const newPhotos = [...photos]
      const [draggedPhoto] = newPhotos.splice(draggedIndex, 1)
      newPhotos.splice(index, 0, draggedPhoto)
      setPhotos(newPhotos)
      setDraggedIndex(null)
    }
  }

  return (
    <div className="space-y-4">
      {/* Upload Zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-wshq-gold bg-yellow-50'
            : 'border-gray-300 hover:border-wshq-gold hover:bg-yellow-50'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto mb-3 text-wshq-gold" size={32} />
        <p className="font-semibold text-wshq-navy">Drop photos here or click to select</p>
        <p className="text-sm text-gray-600 mt-1">
          {photos.length}/{PHOTO_CONSTRAINTS.MAX_PHOTOS} photos
        </p>
        <p className="text-xs text-gray-500 mt-2">Max 10MB per image, PNG/JPG/WebP</p>
      </div>

      {/* Photo Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              className="relative group rounded-lg overflow-hidden bg-gray-100 border-2 border-gray-200 aspect-square"
            >
              <img
                src={photo.preview}
                alt={`Preview ${index + 1}`}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center gap-2">
                <button
                  onClick={() => removePhoto(photo.id)}
                  className="p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  title="Remove photo"
                  type="button"
                >
                  <X size={16} />
                </button>
                <GripVertical
                  size={20}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>

              {/* Number Badge */}
              <span className="absolute top-2 left-2 bg-wshq-navy text-wshq-gold font-bold px-2 py-1 rounded text-xs">
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Info */}
      {photos.length > 0 && (
        <p className="text-xs text-gray-600">Drag photos to reorder them. First photo will be the main image.</p>
      )}
    </div>
  )
}
