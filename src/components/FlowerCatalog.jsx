import FlowerCard from "./FlowerCard"

const flowers = [
  { id: 1, name: "Rose",      emoji: "🌹", color: "Rouge" },
  { id: 2, name: "Tulipe",    emoji: "🌷", color: "Rose" },
  { id: 3, name: "Sakura",    emoji: "🌸", color: "Blanc" },
  { id: 4, name: "Tournesol", emoji: "🌻", color: "Jaune" },
  { id: 5, name: "Lavande",   emoji: "💐", color: "Violet" },
  { id: 6, name: "Orchidée",  emoji: "🌺", color: "Orange" },
]

function FlowerCatalog({ onAddFlower }) {
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {flowers.map(flower => (
        <FlowerCard
          key={flower.id}
          name={flower.name}
          emoji={flower.emoji}
          color={flower.color}
          onAdd={() => onAddFlower(flower)}
        />
      ))}
    </div>
  )
}

export default FlowerCatalog
