import { useEffect } from 'react'

// Keeps a reference to each preloaded image so the browser can't discard it
// mid-download, and so the same image is never requested twice.
const preloaded = new Map()

function preload(url) {
    if (preloaded.has(url)) return
    const img = new Image()
    img.src = url
    preloaded.set(url, img)
}

/**
 * While the modal is open on `index`, preload the photos on either side of it.
 * Wraps around, matching the modal's arrows. Videos are skipped: they load
 * in an iframe, and their thumbnails are already on the page.
 */
export default function usePreloadNeighbors(items, index) {
    useEffect(() => {
        if (index === null || items.length < 2) return

        const count = items.length
        const neighbors = [(index - 1 + count) % count, (index + 1) % count]

        neighbors.forEach((i) => {
            if (items[i].type === 'photo') preload(items[i].image)
        })
    }, [items, index])
}