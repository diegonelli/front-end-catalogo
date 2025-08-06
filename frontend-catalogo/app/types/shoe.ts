// Tipo da API real (corresponde exatamente ao retorno)
export interface ApiShoe {
  id: number
  name: string
  type: "sandalia" | "sapato" | "bota" | "tenis"
  originalPrice: string
  salePrice: string
  imageUrl: string
  availableSizes: string[]
  color: string
  collection: string
}

// Tipo para o frontend (mesmo que ApiShoe + campos extras)
export interface MelissaShoe extends ApiShoe {
  // Campos calculados para compatibilidade
  brand: string
  size: number
  price: number
  isSelected: boolean
  isEditing: boolean
}

export interface FilterState {
  search?: string
  type?: string
  size?: string
  maxPrice?: number
  brand?: string
}

// Payloads para API
export interface CreateShoePayload {
  name: string
  type: "sandalia" | "sapato" | "bota" | "tenis"
  originalPrice: string
  salePrice: string
  imageUrl: string
  availableSizes: string[]
  color: string
  collection: string
}

export interface UpdateShoePayload {
  name?: string
  salePrice?: string
}

export interface BulkDeletePayload {
  ids: number[]
}

// Respostas da API
export interface BulkDeleteResponse {
  raw: any[]
  affected: number
}

export interface UpdateResponse {
  generatedMaps: any[]
  raw: any[]
  affected: number
}
