import { useEffect, useState } from 'react'
import { optimizeImage } from '../../utils/imageUrl'
import type { MediaItem } from '../../utils/media'

type MediaCarouselProps = {
  items: MediaItem[]
  title: string
}

const MediaCarousel = ({ items, title }: MediaCarouselProps) => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
  }, [items])

  if (items.length === 0) return null

  const current = items[Math.min(index, items.length - 1)]
  const hasMany = items.length > 1

  return (
    <div className="mb-12 relative">
      <div className="relative w-full rounded-lg overflow-hidden bg-black">
        {current.type === 'video' ? (
          <video
            key={current.url}
            src={current.url}
            controls
            playsInline
            preload="metadata"
            className="w-full max-h-[80vh] object-contain"
          >
            {title}
          </video>
        ) : (
          <img
            src={optimizeImage(current.url, 1200)}
            alt={`${title} - Contenuto ${index + 1}`}
            className="w-full h-full object-fill object-top transition-opacity duration-300"
            loading="lazy"
            decoding="async"
          />
        )}

        {hasMany && (
          <>
            <button
              onClick={() => setIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white text-xl font-bold transition-all duration-200 z-10"
              aria-label="Contenuto precedente"
            >
              ‹
            </button>
            <button
              onClick={() => setIndex((prev) => (prev + 1) % items.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white text-xl font-bold transition-all duration-200 z-10"
              aria-label="Contenuto successivo"
            >
              ›
            </button>
          </>
        )}
      </div>

      {hasMany && (
        <>
          <div className="flex justify-center gap-2 mt-4">
            {items.map((item, i) => (
              <button
                key={`${item.url}-${i}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  i === index ? 'bg-gold w-8' : 'w-2 bg-gold/40 hover:bg-gold/60'
                }`}
                aria-label={`Vai al contenuto ${i + 1}${item.type === 'video' ? ' (video)' : ''}`}
              />
            ))}
          </div>
          <div className="text-center mt-2 text-gold/70 text-sm">
            {index + 1} / {items.length}
          </div>
        </>
      )}
    </div>
  )
}

export default MediaCarousel
