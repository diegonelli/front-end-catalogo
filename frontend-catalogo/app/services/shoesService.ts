import { apiService } from "./api"

export interface Shoe {
  id: number
  name: string
  type: "sandalia" | "sapato" | "bota" | "tenis"
  originalPrice: string
  salePrice: string
  imageUrl: string
  availableSizes: string[]
  color: string
  collection: string
  createdAt: string
  updatedAt: string
}

export interface UpdateShoeData {
  name?: string
  salePrice?: string
}

export interface ServiceResponse<T> {
  data: T
  isMockData: boolean
}

class ShoesService {
  private mockData: Shoe[] = []

  constructor() {
    this.initializeMockData()
  }

  private initializeMockData(): void {
    const types: Array<"sandalia" | "sapato" | "bota" | "tenis"> = ["sandalia", "sapato", "bota", "tenis"]
    const colors = ["Preto", "Branco", "Transparente", "Rosa", "Azul", "Vermelho", "Dourado", "Prata"]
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

    this.mockData = Array.from({ length: 50 }, (_, i) => {
      const id = i + 1
      const type = types[i % types.length]
      const color = colors[i % colors.length]
      const collection = collections[i % collections.length]

      const originalPrice = (Math.floor(Math.random() * 200) + 100).toFixed(2)
      const discountPercent = [30, 40, 50, 60][i % 4]
      const salePrice = (Number.parseFloat(originalPrice) * (1 - discountPercent / 100)).toFixed(2)

      const availableSizes = Array.from({ length: Math.floor(Math.random() * 6) + 3 }, (_, j) =>
        (33 + j + (i % 3)).toString(),
      )

      return {
        id,
        name: `Melissa ${collection}`,
        type,
        originalPrice,
        salePrice,
        imageUrl: `https://picsum.photos/400/400?random=${id}`,
        availableSizes,
        color,
        collection,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    })
  }

  private async simulateDelay(ms = 800): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, ms))
  }

  async getShoes(): Promise<ServiceResponse<Shoe[]>> {
    try {
      const data = await apiService.get<Shoe[]>("/shoes")
      return { data, isMockData: false }
    } catch (error: any) {
      if (error.message === "BACKEND_UNAVAILABLE") {
        console.warn("🔄 Using mock data - backend unavailable")
        await this.simulateDelay()
        return { data: [...this.mockData], isMockData: true }
      }
      throw error
    }
  }

  async updateShoe(id: number, updateData: UpdateShoeData): Promise<ServiceResponse<Shoe>> {
    try {
      const data = await apiService.patch<Shoe>(`/shoes/${id}`, updateData)
      return { data, isMockData: false }
    } catch (error: any) {
      if (error.message === "BACKEND_UNAVAILABLE") {
        console.warn("🔄 Simulating update - backend unavailable")
        await this.simulateDelay(500)

        const shoe = this.mockData.find((s) => s.id === id)
        if (!shoe) throw new Error("Shoe not found")

        const updatedShoe = {
          ...shoe,
          ...updateData,
          updatedAt: new Date().toISOString(),
        }

        // Update mock data
        const index = this.mockData.findIndex((s) => s.id === id)
        if (index !== -1) {
          this.mockData[index] = updatedShoe
        }

        return { data: updatedShoe, isMockData: true }
      }
      throw error
    }
  }

  async bulkDelete(ids: number[]): Promise<ServiceResponse<void>> {
    try {
      await apiService.delete("/shoes", { ids })
      return { data: undefined, isMockData: false }
    } catch (error: any) {
      if (error.message === "BACKEND_UNAVAILABLE") {
        console.warn("🔄 Simulating bulk delete - backend unavailable")
        await this.simulateDelay(1000)

        // Remove from mock data
        this.mockData = this.mockData.filter((shoe) => !ids.includes(shoe.id))

        return { data: undefined, isMockData: true }
      }
      throw error
    }
  }

  async checkHealth(): Promise<boolean> {
    try {
      await apiService.get("/health")
      return true
    } catch {
      return false
    }
  }
}

export const shoesService = new ShoesService()
