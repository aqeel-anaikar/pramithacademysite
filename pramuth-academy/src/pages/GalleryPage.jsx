import React from 'react'
import GalleryCard from '../components/GalleryCard'

export default function GalleryPage() {
  return (
    <section className="container py-12">
      <h2 className="text-2xl font-bold mb-6">Gallery</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GalleryCard />
        <GalleryCard />
        <GalleryCard />
      </div>
    </section>
  )
}
