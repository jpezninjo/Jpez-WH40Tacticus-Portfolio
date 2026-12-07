export function getYouTubeId(url) {
    try {
        const u = new URL(url)
        if (u.hostname === 'youtu.be') return u.pathname.slice(1)
        if (u.searchParams.get('v')) return u.searchParams.get('v')
        const match = u.pathname.match(/\/(embed|shorts|live)\/([^/?]+)/)
        return match ? match[2] : null
    } catch {
        return null
    }
}