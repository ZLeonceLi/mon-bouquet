import { useState } from 'react'
import FlowerCatalog from './components/FlowerCatalog'
import BouquetDisplay from './components/BouquetDisplay'
import './App.css'

function App() {
  const [bouquet, setBouquet] = useState([])

  function handleAddFlower(flower) {
    setBouquet(prev => [...prev, flower])
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Mon Bouquet 💐</h1>

      <FlowerCatalog onAddFlower={handleAddFlower} />

      <BouquetDisplay bouquet={bouquet} />
    </div>
  )
}

export default App
