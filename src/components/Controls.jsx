export default function Controls({ count, isAnimating, onFetch, onToggle }) {
  return (
    <div className="controls">
      <button className="btn btn-primary btn-pulse" onClick={() => onFetch(12)}>
        🔄 새로 불러오기
      </button>
      <button className="btn btn-ghost" onClick={() => onFetch(6)}>6마리</button>
      <button className="btn btn-ghost" onClick={() => onFetch(24)}>24마리</button>
      <button
        className={`btn btn-animate ${isAnimating ? 'active' : ''}`}
        onClick={onToggle}
        aria-pressed={isAnimating}
      >
        {isAnimating ? '⏹ 댄스 중지' : '💃 댄스 시작'}
      </button>
      {count > 0 && (
        <span className="count-info">총 {count}마리</span>
      )}
    </div>
  )
}
