import type { 
  ApiShoe, 
  MelissaShoe, 
  CreateShoePayload, 
  UpdateShoePayload, 
  BulkDeletePayload,
  BulkDeleteResponse,
  UpdateResponse
} from "../types/shoe"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000"

class ShoesApiService {
  private async fetchApi<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }


    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`API Error: ${response.status} - ${response.statusText}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error(`❌ [NETWORK ERROR]`, error)
      throw error
    }
  }

  private transformApiShoeToMelissaShoe(apiShoe: ApiShoe): MelissaShoe {
    
    const brand = apiShoe.collection || 'Melissa'
    
    const salePrice = parseFloat(apiShoe.salePrice) || 0
    const originalPrice = parseFloat(apiShoe.originalPrice) || 0
    
    const size = parseInt(apiShoe.availableSizes[0]) || 35

    const transformed: MelissaShoe = {
      ...apiShoe, 
      brand,
      size,
      price: salePrice,
      isSelected: false,
      isEditing: false,
    }

    return transformed
  }

  async getAllShoes(): Promise<MelissaShoe[]> {
    const apiShoes = await this.fetchApi<ApiShoe[]>('/shoes')
    const transformed = apiShoes.map(shoe => this.transformApiShoeToMelissaShoe(shoe))
    return transformed
  }

  async createShoe(payload: CreateShoePayload): Promise<MelissaShoe> {
    const apiShoe = await this.fetchApi<ApiShoe>('/shoes', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    const transformed = this.transformApiShoeToMelissaShoe(apiShoe)
    return transformed
  }

  async updateShoe(id: number, payload: UpdateShoePayload): Promise<UpdateResponse> {
    const result = await this.fetchApi<UpdateResponse>(`/shoes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    })
    return result
  }

  async deleteShoes(payload: BulkDeletePayload): Promise<BulkDeleteResponse> {
    const result = await this.fetchApi<BulkDeleteResponse>('/shoes/bulk-delete', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    return result
  }

  async deleteShoe(id: number): Promise<BulkDeleteResponse> {
    return this.deleteShoes({ ids: [id] })
  }
}

export const shoesApiService = new ShoesApiService()
