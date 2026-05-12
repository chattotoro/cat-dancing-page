import { useState, useEffect } from 'react'
import Header from './components/Header'
import Controls from './components/Controls'
import Gallery from './components/Gallery'
import Modal from './components/Modal'
import { useCats } from './hooks/useCats'
import './styles/animations.css'
import './styles/components.css'

export default function App() {
  const { cats, loading, error, fetchCats } = useCats()
  const [isAnimating, setIsAnimating] = useState(false)
  const [selectedCat, setSelectedCat] = useState(null)

  useEffect(() => {
    fetchCats(12)
  }, [fetchCats])

  return (
    <>
      <Header isAnimating={isAnimating} />
      <Controls
        count={cats.length}
        isAnimating={isAnimating}
        onFetch={fetchCats}
        onToggle={() => setIsAnimating((v) => !v)}
      />
      <Gallery
        cats={cats}
        loading={loading}
        error={error}
        isAnimating={isAnimating}
        onCardClick={setSelectedCat}
      />
      <Modal cat={selectedCat} onClose={() => setSelectedCat(null)} />
      <footer className="footer">
        이미지 제공: <a href="https://thecatapi.com" target="_blank" rel="noreferrer">The Cat API</a>
      </footer>
    </>
  )
}
