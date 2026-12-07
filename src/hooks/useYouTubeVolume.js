import { useCallback, useEffect } from 'react'

const PLAYER_ORIGIN = 'https://www.youtube-nocookie.com'

function sendToPlayer(iframe, message) {
    iframe?.contentWindow?.postMessage(JSON.stringify(message), PLAYER_ORIGIN)
}

/**
 * Sets the volume (0-100) of a YouTube iframe once its player is ready.
 * The iframe's src must include enablejsapi=1.
 *
 * Returns an onLoad handler to put on the iframe.
 */
export default function useYouTubeVolume(iframeRef, { active, volume }) {
    useEffect(() => {
        if (!active) return

        const onMessage = (e) => {
            if (e.source !== iframeRef.current?.contentWindow) return
            let data
            try {
                data = JSON.parse(e.data)
            } catch {
                return
            }
            if (data.event === 'onReady') {
                sendToPlayer(iframeRef.current, {
                    event: 'command',
                    func: 'setVolume',
                    args: [volume],
                })
            }
        }

        window.addEventListener('message', onMessage)
        return () => window.removeEventListener('message', onMessage)
    }, [iframeRef, active, volume])

    // Tells the player to start sending events back to this page.
    return useCallback(() => {
        sendToPlayer(iframeRef.current, {
            event: 'listening',
            id: 1,
            channel: 'widget',
        })
    }, [iframeRef])
}