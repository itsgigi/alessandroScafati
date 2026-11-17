import { FaPlay } from 'react-icons/fa'
import { optimizeImage } from '../../utils/imageUrl'
import type { MediaItem } from '../../utils/media'

type MediaCoverProps = {
  items: MediaItem[]
  alt: string
}

// Card cover: first image if there is one, otherwise the first frame of the
// first video, with a play badge whenever the entry contains videos.
const MediaCover = ({ items, alt }: MediaCoverProps) => {
  const firstImage = items.find((item) => item.type === 'image')
  const firstVideo = items.find((item) => item.type === 'video')

  return (
    <div className="aspect-[4/3] overflow-hidden relative bg-black">
      {firstImage ? (
        <img
          src={optimizeImage(firstImage.url, 600)}
          alt={alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          decoding="async"
        />
      ) : firstVideo ? (
        <video
          src={`${firstVideo.url}#t=0.1`}
          muted
          playsInline
          preload="metadata"
          aria-label={alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : null}
      {firstVideo && (
        <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
          <FaPlay className="text-[10px]" /> Video
        </span>
      )}
    </div>
  )
}

export default MediaCover
