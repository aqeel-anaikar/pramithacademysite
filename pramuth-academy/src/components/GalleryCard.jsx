import React from 'react'

export default function GalleryCard({ src = '', alt = 'Gallery image' }) {
  return (
    <div className="overflow-hidden rounded">
      {src ? <img src={src} alt={alt} className="w-full h-48 object-cover" /> : <div className="w-full h-48 bg-gray-200" />}
    </div>
  )
}
