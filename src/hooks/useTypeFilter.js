import { useEffect, useState } from 'react'

const VALID = ['all', 'photo', 'video']

function readFilter() {
    const type = new URLSearchParams(window.location.search).get('type')
    return VALID.includes(type) ? type : 'all'
}

export default function useTypeFilter() {
    const [filter, setFilter] = useState(readFilter)
    const [hasChanged, setHasChanged] = useState(false)

    // Keep the filter in sync when the person uses the back/forward buttons.
    useEffect(() => {
        const onPopState = () => {
            setFilter(readFilter())
            setHasChanged(true)
        }
        window.addEventListener('popstate', onPopState)
        return () => window.removeEventListener('popstate', onPopState)
    }, [])

    const update = (next) => {
        if (next === filter) return
        const url = new URL(window.location.href)
        if (next === 'all') url.searchParams.delete('type')
        else url.searchParams.set('type', next)
        window.history.pushState(null, '', url)
        setFilter(next)
        setHasChanged(true)
    }

    return { filter, setFilter: update, hasChanged }
}