import type { Metadata } from "next"
import { Suspense } from "react"
import { ThemeProvider } from "./providers/ThemeProvider"
import { QueryProvider } from "./providers/QueryProvider"
import MelissaCatalog from "./components/MelissaCatalog"
import LoadingSkeleton from "./components/LoadingSkeleton"
import { shoesApiService } from "./services/shoesApiService"
import type { MelissaShoe } from "./types/shoe"

// SEO Metadata otimizado
export const metadata: Metadata = {
  title: "Melissa OFF - Calçados Femininos com até 60% de Desconto | Melissa Brasil",
  description: "Descubra a coleção OFF da Melissa com sandálias, sapatos e botas femininas com descontos imperdíveis de até 60%.",
}

// Server-side data fetching com API real apenas
async function getServerSideShoes() {
  
  try {
    const shoes = await shoesApiService.getAllShoes()
    
    return {
      shoes,
      total: shoes.length,
      isFromApi: true,
    }
  } catch (error) {
    console.error('❌ [SSR] Error fetching from API:', error)
    throw error // Não usar fallback, apenas API real
  }
}

export default async function HomePage() {
  const initialData = await getServerSideShoes()

  return (
    <ThemeProvider>
      <QueryProvider>
        <main role="main" aria-label="Catálogo de produtos Melissa OFF">
          <Suspense fallback={<LoadingSkeleton />}>
            <MelissaCatalog 
              initialData={initialData} 
              serverRendered={true}
            />
          </Suspense>
        </main>
      </QueryProvider>
    </ThemeProvider>
  )
}

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const revalidate = 300
