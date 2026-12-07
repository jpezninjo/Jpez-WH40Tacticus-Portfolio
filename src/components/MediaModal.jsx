import './MediaModal.css'
import { useEffect, useRef } from 'react'
import { getYouTubeId } from '../utils/youtube.js'
import usePreloadNeighbors from '../hooks/usePreloadNeighbors.js'
import useYouTubeVolume from '../hooks/useYouTubeVolume.js'

const VIDEO_VOLUME = 15 // 0 (silent) to 100 (full). Adjust to taste.

function Chevron({ direction }) {
    return (
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
                d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export default function MediaModal({ items, index, onNavigate, onClose }) {
    const dialogRef = useRef(null)
    const iframeRef = useRef(null)

    const item = index === null ? null : items[index]
    const count = items.length
    const canNavigate = count > 1

    usePreloadNeighbors(items, index)

    useEffect(() => {
        const dialog = dialogRef.current
        if (item && !dialog.open) dialog.showModal()
        if (!item && dialog.open) dialog.close()
    }, [item])

    const videoId = item?.type === 'video' ? getYouTubeId(item.url) : null

    const handleIframeLoad = useYouTubeVolume(iframeRef, {
        active: Boolean(videoId),
        volume: VIDEO_VOLUME,
    })

    // Wraps around: Next on the last item goes to the first.
    const go = (step) => onNavigate((index + step + count) % count)

    const handleKeyDown = (e) => {
        if (!canNavigate) return
        if (e.key === 'ArrowLeft') {
            e.preventDefault()
            go(-1)
        } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            go(1)
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            aria-label={item?.caption ?? 'Media viewer'}
            onClose={onClose}
            onKeyDown={handleKeyDown}
            onClick={(e) => {
                if (e.target === dialogRef.current) dialogRef.current.close()
            }}
        >
            {item && (
                <>
                    <button
                        type="button"
                        className="modal__close"
                        aria-label="Close"
                        onClick={() => dialogRef.current.close()}
                    >
                        ×
                    </button>

                    {canNavigate && (
                        <>
                            <button
                                type="button"
                                className="modal__nav modal__nav--prev"
                                aria-label="Previous item"
                                onClick={() => go(-1)}
                            >
                                <Chevron direction="left" />
                            </button>
                            <button
                                type="button"
                                className="modal__nav modal__nav--next"
                                aria-label="Next item"
                                onClick={() => go(1)}
                            >
                                <Chevron direction="right" />
                            </button>
                        </>
                    )}

                    {videoId ? (
                        <iframe
                            key={videoId}
                            ref={iframeRef}
                            className="modal__video"
                            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
                            title={item.caption}
                            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                            allowFullScreen
                            onLoad={handleIframeLoad}
                        />
                    ) : (
                        <img
                            key={item.image}
                            className="modal__img"
                            src={item.image}
                            alt={item.caption}
                        />
                    )}
                </>
            )}
        </dialog>
    )
}