'use client'

import { useState, useRef } from 'react'
import { Camera, Upload, X, CheckCircle } from 'lucide-react'
import type { ThemeConfig } from '@/types'

interface PhotoUploadProps {
  partyId: string
  childName: string
  theme: ThemeConfig
}

interface UploadedPhoto {
  id: string
  public_url: string
  uploader_name: string
}

export function PhotoUpload({ partyId, childName, theme }: PhotoUploadProps) {
  const [uploaderName, setUploaderName] = useState('')
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState<UploadedPhoto[]>([])
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  function handleFiles(files: FileList | null) {
    if (!files) return
    const arr = Array.from(files).slice(0, 10) // max 10 at once
    setSelectedFiles(arr)
    const urls = arr.map((f) => URL.createObjectURL(f))
    setPreviews(urls)
    setError('')
  }

  function removeFile(i: number) {
    setSelectedFiles((prev) => prev.filter((_, idx) => idx !== i))
    setPreviews((prev) => prev.filter((_, idx) => idx !== i))
  }

  async function upload() {
    if (!uploaderName.trim()) {
      setError('Please enter your name first')
      return
    }
    if (selectedFiles.length === 0) {
      setError('Please select at least one photo')
      return
    }
    setUploading(true)
    setError('')

    const results: UploadedPhoto[] = []

    for (const file of selectedFiles) {
      const formData = new FormData()
      formData.append('partyId', partyId)
      formData.append('uploaderName', uploaderName.trim())
      formData.append('file', file)

      try {
        const res = await fetch('/api/upload-photo', { method: 'POST', body: formData })
        const body = await res.json()
        if (res.ok && body.photo) {
          results.push(body.photo)
        }
      } catch {
        // skip failed file
      }
    }

    setUploaded((prev) => [...results, ...prev])
    setSelectedFiles([])
    setPreviews([])
    setUploading(false)

    if (results.length === 0) {
      setError('Upload failed. Please try again.')
    }
  }

  return (
    <div className="w-full max-w-md mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="text-6xl mb-3">{theme.emoji}</div>
        <h1
          className="font-display font-extrabold text-3xl"
          style={{ color: theme.colors.primary }}
        >
          Share your photos!
        </h1>
        <p className="text-slate-600 mt-2">
          Add your favorite memories from {childName}'s party 📸
        </p>
      </div>

      {/* Name input */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1 text-slate-700">
          Your name
        </label>
        <input
          type="text"
          value={uploaderName}
          onChange={(e) => setUploaderName(e.target.value)}
          placeholder="Enter your name"
          className="w-full rounded-xl border-2 px-4 py-3 text-base outline-none"
          style={{ borderColor: theme.colors.primary + '66' }}
          onFocus={(e) => (e.target.style.borderColor = theme.colors.primary)}
          onBlur={(e) => (e.target.style.borderColor = theme.colors.primary + '66')}
        />
      </div>

      {/* File picker */}
      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {previews.length === 0 ? (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-full rounded-2xl border-4 border-dashed py-12 flex flex-col items-center justify-center gap-3 transition-colors"
          style={{ borderColor: theme.colors.primary + '55', backgroundColor: theme.colors.cardBg }}
        >
          <Camera className="w-12 h-12" style={{ color: theme.colors.primary }} />
          <div className="font-bold text-lg" style={{ color: theme.colors.primary }}>
            Tap to add photos
          </div>
          <div className="text-sm text-slate-500">Up to 10 photos, 10 MB each</div>
        </button>
      ) : (
        <div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {previews.map((src, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden aspect-square">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button
                  onClick={() => removeFile(i)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button
              onClick={() => fileRef.current?.click()}
              className="rounded-xl border-2 border-dashed aspect-square flex items-center justify-center"
              style={{ borderColor: theme.colors.primary + '66' }}
            >
              <Upload className="w-6 h-6" style={{ color: theme.colors.primary }} />
            </button>
          </div>

          <button
            onClick={upload}
            disabled={uploading}
            className="w-full rounded-2xl py-4 font-bold text-white text-lg disabled:opacity-60"
            style={{ backgroundColor: theme.colors.primary }}
          >
            {uploading ? 'Uploading...' : `Upload ${selectedFiles.length} photo${selectedFiles.length === 1 ? '' : 's'} 🎉`}
          </button>
        </div>
      )}

      {error && <p className="text-red-500 text-sm text-center mt-3">{error}</p>}

      {/* Uploaded photos */}
      {uploaded.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <span className="font-bold text-emerald-700">
              {uploaded.length} photo{uploaded.length === 1 ? '' : 's'} uploaded!
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {uploaded.map((p) => (
              <div key={p.id} className="rounded-xl overflow-hidden aspect-square">
                <img src={p.public_url} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <button
            onClick={() => fileRef.current?.click()}
            className="mt-4 w-full rounded-2xl py-3 font-semibold border-2"
            style={{ borderColor: theme.colors.primary, color: theme.colors.primary }}
          >
            + Add more photos
          </button>
        </div>
      )}
    </div>
  )
}
