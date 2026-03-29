function FlowerCard({ name, emoji, color, onAdd }) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow">
      <span className="text-4xl">{emoji}</span>
      <h3 className="mt-2 mb-1 font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-500 mb-3">{color}</p>
      <button
        onClick={onAdd}
        className="bg-pink-500 hover:bg-pink-600 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors cursor-pointer"
      >
        Ajouter au bouquet
      </button>
    </div>
  )
}

export default FlowerCard
