import catSvg from '../assets/images/cat.svg'

export default function Header({ isAnimating }) {
  return (
    <header className="header">
      <div className={`header-cat ${isAnimating ? 'dancing' : ''}`}>
        <img src={catSvg} alt="고양이" width={90} height={100} />
      </div>
      <div className="header-text">
        <h1 className="title">고양이 갤러리</h1>
        <p className="subtitle">세상의 모든 고양이를 만나보세요 🐾</p>
      </div>
    </header>
  )
}
