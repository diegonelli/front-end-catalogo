import type { MelissaShoe } from "../types/shoe"

export const generateMockShoes = (count: number, startId = 0): MelissaShoe[] => {
  const types: Array<"sandalia" | "sapato" | "bota" | "tenis"> = ["sandalia", "sapato", "bota", "tenis"]
  const colors = ["Preto", "Branco", "Transparente", "Rosa", "Azul", "Vermelho", "Dourado", "Prata"]
  const brands = ["Melissa", "Nike", "Adidas", "Havaianas"]
  const collections = [
    "Towny + Steal The Look",
    "Possession + Steal The Look", 
    "Mix II",
    "Classic",
    "Cosmic",
    "Flox",
    "Campana",
    "Solar",
    "Mule",
    "Classy",
  ]

  return Array.from({ length: count }, (_, i) => {
    const id = startId + i + 1
    const type = types[i % types.length]
    const color = colors[i % colors.length]
    const brand = brands[i % brands.length]
    const collection = collections[i % collections.length]

    const originalPrice = Math.floor(Math.random() * 200) + 100
    const discountPercent = [30, 40, 50, 60][i % 4]
    const salePrice = Math.floor(originalPrice * (1 - discountPercent / 100))
    const size = 35 + (i % 8) // Sizes from 35 to 42

    const availableSizes = Array.from({ length: Math.floor(Math.random() * 6) + 3 }, (_, j) =>
      (33 + j + (i % 3)).toString(),
    )

    return {
      id,
      name: `${brand} ${collection}`,
      brand,
      size,
      price: salePrice, // This matches the API structure
      type,
      originalPrice,
      salePrice,
      imageUrl: `https://picsum.photos/400/400?random=${id}`,
      availableSizes,
      color,
      collection,
      isSelected: false,
      isEditing: false,
    }
  })
}
