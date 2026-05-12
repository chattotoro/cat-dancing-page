import CatCard from './CatCard'

export default function Gallery({ cats, loading, error, isAnimating, onCardClick }) {
  if (loading) return (
    <div className="state-box">
      <div className="spinner">🐾</div>
      <p>고양이를 불러오는 중...</p>
    </div>
  )

  if (error) return (
    <div className="state-box">
      <p className="error-msg">{error}</p>
    </div>
  )

  if (cats.length === 0) return (
    <div className="state-box">
      <p>버튼을 눌러 고양이를 불러오세요!</p>
    </div>
  )

  return (
    <section className="gallery">
      {cats.map((cat, i) => (
        <CatCard
          key={cat.id}
          cat={cat}
          isAnimating={isAnimating}
          onClick={onCardClick}
          style={{ animationDelay: `${i * 0.05}s` }}
        />
      ))}
    </section>
  )
}
