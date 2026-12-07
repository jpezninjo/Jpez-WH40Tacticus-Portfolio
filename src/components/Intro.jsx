import './Intro.css'

export default function Intro({ heading, image, imageAlt, paragraphs, onOpenImage }) {
    return (
        <section className="intro">
            <div className="intro__media">
                <button
                    type="button"
                    className="intro__image-btn"
                    onClick={onOpenImage}
                    aria-label={`View larger: ${imageAlt}`}
                >
                    <img src={image} alt="" />
                </button>
            </div>
            <div className="intro__text">
                <h1>{heading}</h1>
                {paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
            </div>
        </section>
    )
}