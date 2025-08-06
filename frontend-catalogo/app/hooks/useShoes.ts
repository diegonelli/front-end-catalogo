"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useSnackbar } from "notistack"
import { useCallback } from "react"
import { shoesApiService } from "../services/shoesApiService"
import type { MelissaShoe, UpdateShoePayload } from "../types/shoe"

export const useShoes = (initialData?: MelissaShoe[]) => {
  
  const queryClient = useQueryClient()
  const { enqueueSnackbar } = useSnackbar()

  // Query para buscar sapatos
  const {
    data: shoes = initialData || [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["shoes"],
    queryFn: () => {
      return shoesApiService.getAllShoes()
    },
    initialData,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  })

  // Mutation para atualizar sapato
  const updateShoeMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateShoePayload }) => {
      return shoesApiService.updateShoe(id, data)
    },
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: ["shoes"] })
      
      const previousShoes = queryClient.getQueryData<MelissaShoe[]>(["shoes"])
      
      // Update otimista
      queryClient.setQueryData<MelissaShoe[]>(["shoes"], (old = []) =>
        old.map((shoe) =>
          shoe.id === id 
            ? { 
                ...shoe, 
                name: data.name || shoe.name,
                salePrice: data.salePrice || shoe.salePrice,
                price: data.salePrice ? parseFloat(data.salePrice) : shoe.price
              }
            : shoe
        )
      )
      
      return { previousShoes }
    },
    onSuccess: (result, { id, data }) => {
      
      // Refetch para garantir dados atualizados
      if (result.affected > 0) {
        refetch()
        enqueueSnackbar("Produto atualizado com sucesso!", { variant: "success" })
      } else {
        enqueueSnackbar("Nenhuma alteração foi feita", { variant: "info" })
      }
    },
    onError: (error, variables, context) => {
      console.error(`❌ [MUTATION] Error updating shoe:`, error)
      if (context?.previousShoes) {
        queryClient.setQueryData(["shoes"], context.previousShoes)
      }
      enqueueSnackbar("Erro ao atualizar produto", { variant: "error" })
    },
  })

  // Mutation para deletar sapato(s)
  const deleteShoeMutation = useMutation({
    mutationFn: (ids: number[]) => {
      return shoesApiService.deleteShoes({ ids })
    },
    onMutate: async (ids) => {
      await queryClient.cancelQueries({ queryKey: ["shoes"] })
      
      const previousShoes = queryClient.getQueryData<MelissaShoe[]>(["shoes"])
      
      queryClient.setQueryData<MelissaShoe[]>(["shoes"], (old = []) =>
        old.filter((shoe) => !ids.includes(shoe.id))
      )
      
      return { previousShoes }
    },
    onSuccess: (result, ids) => {
      
      if (result.affected > 0) {
        const message = ids.length === 1 
          ? "Produto excluído com sucesso!" 
          : `${result.affected} produto(s) excluído(s) com sucesso!`
        enqueueSnackbar(message, { variant: "success" })
      } else {
        enqueueSnackbar("Nenhum produto foi excluído", { variant: "info" })
      }
    },
    onError: (error, variables, context) => {
      console.error(`❌ [MUTATION] Error deleting shoes:`, error)
      if (context?.previousShoes) {
        queryClient.setQueryData(["shoes"], context.previousShoes)
      }
      enqueueSnackbar("Erro ao excluir produto(s)", { variant: "error" })
    },
  })

  // Funções de conveniência
  const updateShoe = useCallback((id: number, data: UpdateShoePayload) => {
    updateShoeMutation.mutate({ id, data })
  }, [updateShoeMutation])

  const deleteShoe = useCallback((id: number) => {
    deleteShoeMutation.mutate([id])
  }, [deleteShoeMutation])

  const bulkDelete = useCallback((ids: number[]) => {
    deleteShoeMutation.mutate(ids)
  }, [deleteShoeMutation])

  return {
    shoes,
    isLoading,
    error,
    refetch,
    updateShoe,
    deleteShoe,
    bulkDelete,
    isUpdating: updateShoeMutation.isPending,
    isDeleting: deleteShoeMutation.isPending,
  }
}
