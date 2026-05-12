import { useState, useCallback } from 'react'

const CAT_NAMES = ['나비', '야옹이', '미미', '코코', '루루', '모모', '별이', '달이', '하늘이', '구름이']
const MOODS = ['😴 낮잠 중', '🍽️ 밥 달라고 아우성', '🐦 새 구경 중', '🎵 골골송 중', '✨ 그루밍 중', '📦 박스 탐험 중']

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)] }

export function useCats() {
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchCats = useCallback(async (count = 12) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`https://api.thecatapi.com/v1/images/search?limit=${count}&has_breeds=1`)
      if (!res.ok) throw new Error('API 오류')
      const data = await res.json()
      setCats(data.map((cat) => ({
        id: cat.id,
        url: cat.url,
        name: rand(CAT_NAMES),
        mood: rand(MOODS),
        breed: cat.breeds?.[0]?.name ?? '믹스묘',
        width: cat.width,
        height: cat.height,
      })))
    } catch {
      setError('고양이를 불러오지 못했어요 😿')
    } finally {
      setLoading(false)
    }
  }, [])

  return { cats, loading, error, fetchCats }
}
