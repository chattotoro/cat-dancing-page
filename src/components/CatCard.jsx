export default function CatCard({ cat, isAnimating, onClick }) {
  return (
    <article className={`card ${isAnimating ? 'card-bounce' : ''}`} onClick={() => onClick(cat)}>
      <div className="card-img-wrap">
        <img src={cat.url} alt={cat.name} loading="lazy" className="card-img" />
        <span className="badge">{cat.breed}</span>
      </div>
      <div className="card-body">
        <h3 className="card-name">{cat.name}</h3>
        <p className="card-mood">{cat.mood}</p>
      </div>
    </article>
  )
}
