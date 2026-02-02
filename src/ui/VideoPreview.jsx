import React, { useState, useEffect } from 'react'
import api from '../utils/api'

export default function VideoPreview({ url }) {
  const [metadata, setMetadata] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!url || !url.includes('youtube.com') && !url.includes('youtu.be')) {
      setMetadata(null)
      return
    }

    loadMetadata()
  }, [url])

  async function loadMetadata() {
    setLoading(true)
    try {
      const resp = await api.get(`/videos/metadata?url=${encodeURIComponent(url)}`)
      setMetadata(resp.data)
    } catch (err) {
      console.error('Failed to load metadata:', err)
      setMetadata(null)
    } finally {
      setLoading(false)
    }
  }

  if (!url || loading) return null
  if (!metadata) return null

  return (
    <div className="video-preview card" style={{ marginTop: '16px', padding: '12px' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        {metadata.thumbnailUrl && (
          <img
            src={metadata.thumbnailUrl}
            alt="Video thumbnail"
            style={{
              width: '120px',
              height: '68px',
              objectFit: 'cover',
              borderRadius: '8px'
            }}
          />
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>
            {metadata.title}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            {metadata.channelTitle && `${metadata.channelTitle} • `}
            {metadata.duration && `${Math.floor(metadata.duration / 60)}:${String(metadata.duration % 60).padStart(2, '0')}`}
            {metadata.viewCount && ` • ${Number(metadata.viewCount).toLocaleString()} views`}
          </div>
        </div>
      </div>
    </div>
  )
}
