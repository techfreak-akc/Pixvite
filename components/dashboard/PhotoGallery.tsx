'use client'

import { useState } from 'react'
import { Camera, Download, X } from 'lucide-react'
import type { Photo } from '@/types'

interface PhotoGalleryProps {
  photos: Photo[]
  partyId: string
  childName: string
  planAllowsPhotos: boolean
}

export function PhotoGallery({ photos, partyId, childName, planAllowsPhotos }: PhotoGalleryProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)
  const [downloading, setDownloading] = useState(false)

  async function downloadAll() {
    setDownloading(true)
    try {
      const res = await fetch(`/api/download-photos?partyId=${partyId}`)
      if (!res.ok) {
        alert('Could not download photos. Please try again.')
        return
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${childName.replace(/\s+/g, '-').toLowerCase()}-party-photos.zip`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      alert('Download failed. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  if (!planAllowsPhotos) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
        <Camera className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <p className="font-bold text-slate-700 mb-2">Photo uploads are a Party plan feature</p>
        <p className="text-slate-500 text-sm">Upgrade to Party ($9.99) to let guests upload photos and download them all as a ZIP after the party.</p>
      </div>
    )
  }

  if (photos.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
        <Camera className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-500 font-medium">No photos yet.</p>
        <p className="text-slate-400 text-sm">On party day, guests scan the QR code to add photos.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="font-bold text-lg">
          Party Photos <span className="text-slate-400 font-normal text-base">({photos.length})</span>
        </h2>
        <button
          onClick={downloadAll}
          disabled={downloading}
          className="flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 text-sm font-semibold disabled:opacity-60 transition-colors"
        >
          <Download className="w-4 h-4" />
          {downloading ? 'Preparing...' : 'Download all'}
        </button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-1 p-2">
        {photos.map((photo) => (
          <button
            key={photo.id}
            onClick={() => setLightboxSrc(photo.public_url)}
            className="relative aspect-square overflow-hidden rounded-lg group"
          >
            <img
              src={photo.public_url}
              alt={`${photo.uploader_name}'s photo`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end">
              <span className="w-full text-xs text-white font-medium px-2 py-1 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity truncate">
                {photo.uploader_name}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            className="absolute top-4 right-4 text-white"
            onClick={() => setLightboxSrc(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightboxSrc}
            alt=""
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}
