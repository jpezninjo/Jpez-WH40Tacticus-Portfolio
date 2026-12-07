import './FilterBar.css'

const OPTIONS = [
    { value: 'all', label: 'All' },
    { value: 'photo', label: 'Photos' },
    { value: 'video', label: 'Videos' },
]

export default function FilterBar({ value, onChange, counts }) {
    return (
        <div className="filter" role="group" aria-label="Filter highlights">
            {OPTIONS.map((o) => (
                <button
                    key={o.value}
                    type="button"
                    className="filter__btn"
                    aria-pressed={value === o.value}
                    onClick={() => onChange(o.value)}
                >
                    {o.label} <span className="filter__count">{counts[o.value]}</span>
                </button>
            ))}
        </div>
    )
}