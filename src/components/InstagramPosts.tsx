import { useEffect, useState } from 'react'
import Block from './constants/Block'
import Heading from './constants/ui/Heading'
import GlobalApi from '../utils/GlobalApi'
import type { InstagramPost } from '../utils/types'

// Builds the official Instagram embed URL from a post/reel link.
// The plain iframe avoids loading Instagram's embed.js on page load.
function getInstagramEmbedUrl(url: string): string | null {
  const match = url.match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/)
  return match ? `https://www.instagram.com/${match[1]}/${match[2]}/embed` : null
}

const InstagramPosts = () => {
  const [posts, setPosts] = useState<InstagramPost[]>([])

  useEffect(() => {
    GlobalApi.getInstagramPosts()
      .then((data) => {
        setPosts(
          [...data.instagramPosts].sort(
            (a, b) => (a.displayOrder ?? Number.MAX_SAFE_INTEGER) - (b.displayOrder ?? Number.MAX_SAFE_INTEGER)
          )
        )
      })
      .catch(() => setPosts([]))
  }, [])

  const embeds = posts
    .map((post) => ({ url: post.instagramUrl, embedUrl: getInstagramEmbedUrl(post.instagramUrl) }))
    .filter((post): post is { url: string; embedUrl: string } => Boolean(post.embedUrl))

  if (embeds.length === 0) return null

  return (
    <Block className="col-span-8">
      <Heading title="Social" as="h2" />
      <div
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4"
        data-lenis-prevent
      >
        {embeds.map((post) => (
          <div
            key={post.url}
            className="snap-start shrink-0 w-[300px] md:w-[326px] rounded-xl overflow-hidden bg-white"
          >
            <iframe
              src={post.embedUrl}
              title="Post Instagram di Alessandro Scafati"
              loading="lazy"
              allowTransparency
              allow="encrypted-media; picture-in-picture; web-share"
              className="w-full h-[480px] border-0"
            />
          </div>
        ))}
      </div>
      <a
        href="https://www.instagram.com/alex_scafati/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-gold hover:text-gold-light underline font-lato"
      >
        Seguimi su Instagram
      </a>
    </Block>
  )
}

export default InstagramPosts
