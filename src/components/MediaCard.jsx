import './MediaCard.css'
import { getYouTubeId } from '../utils/youtube.js'

export default function MediaCard({ onOpen, ...item }) {
  const { type, url, image, link, caption } = item
  const isVideo = type === 'video'
  const videoId = isVideo ? getYouTubeId(url) : null

  const href = isVideo ? url : link ?? image
  const src = isVideo
      ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
      : image
  const linkText = isVideo ? 'Watch video' : 'View image'

  // Plain clicks open the modal. Ctrl/Cmd/Shift-click still use the real link.
  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    onOpen(item)
  }

  return (
      <article className="card">
        <a
            className="card__media"
            href={href}
            onClick={handleClick}
            aria-label={`${linkText}: ${caption}`}
        >
          <img src={src} alt="" loading="lazy" />
          {isVideo && (
              <span className="card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </span>
          )}
        </a>
        <div className="card__body">
          <p>{caption}</p>
          <a className="card__link" href={href} onClick={handleClick}>
            {linkText}
          </a>
        </div>
      </article>
  )
}