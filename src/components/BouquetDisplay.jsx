import { useState } from 'react'
import { Stage, Layer, Text } from 'react-konva'

function BouquetDisplay({ bouquet }) {
  // Chaque fleur ajoutée reçoit une position aléatoire sur le canvas
  const [positions] = useState(() => new Map())

  function getPosition(index) {
    if (!positions.has(index)) {
      positions.set(index, {
        x: 40 + Math.random() * 500,
        y: 40 + Math.random() * 200,
      })
    }
    return positions.get(index)
  }

  if (bouquet.length === 0) {
    return (
      <div className="mt-8 p-6 bg-pink-50 rounded-xl text-center text-gray-400">
        Ajoute des fleurs depuis le catalogue !
      </div>
    )
  }

  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold text-gray-700 mb-3">
        Mon bouquet ({bouquet.length} fleurs)
      </h2>

      {/* Canvas interactif — les fleurs sont déplaçables */}
      <div className="border border-gray-200 rounded-xl overflow-hidden bg-amber-50">
        <Stage width={600} height={300}>
          <Layer>
            {bouquet.map((flower, i) => {
              const pos = getPosition(i)
              return (
                <Text
                  key={i}
                  text={flower.emoji}
                  x={pos.x}
                  y={pos.y}
                  fontSize={40}
                  draggable
                />
              )
            })}
          </Layer>
        </Stage>
      </div>

      {/* Liste simple en dessous */}
      <ul className="mt-4 flex flex-wrap gap-2">
        {bouquet.map((flower, i) => (
          <li key={i} className="flex items-center gap-1 bg-white border border-gray-200 rounded-full px-3 py-1 text-sm text-gray-700">
            <span>{flower.emoji}</span>
            <span>{flower.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BouquetDisplay
