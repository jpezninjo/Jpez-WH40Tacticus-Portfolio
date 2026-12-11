import { useEffect, useState } from 'react'
import MediaModal from './components/MediaModal.jsx'
import Intro from './components/Intro.jsx'
import MediaCard from './components/MediaCard.jsx'
import FilterBar from './components/FilterBar.jsx'
import { intro, items } from './data/content.js'

const NO_ITEMS = []

const FILTERS = Object.freeze({
    all: 'all',
    photo: 'photo',
    video: 'video'
})

const DEFAULT_FILTER = FILTERS.video

export default function App() {
    const [modal, setModal] = useState(null) // { items, index } or null
    const [filter, setFilter] = useState(DEFAULT_FILTER)

    const counts = {
        all: items.length,
        photo: items.filter((i) => i.type === FILTERS.photo).length,
        video: items.filter((i) => i.type === FILTERS.video).length,
    }
    const visible = filter === FILTERS.all ? items : items.filter((i) => i.type === filter)

    useEffect(() => setModal(null), [filter])

    return (
        <main className="page">
            <Intro
                {...intro}
                onOpenImage={() =>
                    setModal({
                        items: [{ type: 'photo', image: intro.image, caption: intro.imageAlt }],
                        index: 0,
                    })
                }
            />
            <section className="gallery" aria-label="Highlights">
                <FilterBar value={filter} onChange={setFilter} counts={counts} />
                <ul className="grid">
                    {visible.map((item, i) => (
                        <li key={item.url ?? item.image + i}>
                            <MediaCard {...item} onOpen={() => setModal({ items: visible, index: i })} />
                        </li>
                    ))}
                </ul>
            </section>
            <MediaModal
                items={modal?.items ?? NO_ITEMS}
                index={modal ? modal.index : null}
                onNavigate={(index) => setModal((m) => ({ ...m, index }))}
                onClose={() => setModal(null)}
            />
        </main>
    )
}