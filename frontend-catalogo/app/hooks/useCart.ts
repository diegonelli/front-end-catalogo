"use client"

import { useState, useCallback, useEffect } from "react"
import { useSnackbar } from "notistack"

export interface CartItem {
  id: number
  name: string
  price: number
  originalPrice: number
  imageUrl: string
  size: string
  color: string
  quantity: number
  collection: string
}

const CART_STORAGE_KEY = "melissa_cart"
const CART_EXPIRY_HOURS = 1

interface CartStorage {
  items: CartItem[]
  timestamp: number
}

export const useCart = () => {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { enqueueSnackbar } = useSnackbar()

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      try {
        const stored = localStorage.getItem(CART_STORAGE_KEY)
        if (stored) {
          const cartData: CartStorage = JSON.parse(stored)
          const now = Date.now()
          const expiryTime = CART_EXPIRY_HOURS * 60 * 60 * 1000 // 1 hora em ms

          if (now - cartData.timestamp < expiryTime) {
            setItems(cartData.items)
          } else {
            localStorage.removeItem(CART_STORAGE_KEY)
          }
        }
      } catch (error) {
        console.error("Error loading cart:", error)
        localStorage.removeItem(CART_STORAGE_KEY)
      }
    }

    loadCart()
  }, [])

  // Save cart to localStorage whenever items change
  useEffect(() => {
    const saveCart = () => {
      try {
        const cartData: CartStorage = {
          items,
          timestamp: Date.now(),
        }
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartData))
      } catch (error) {
        console.error("Error saving cart:", error)
      }
    }

    // Only save if items array is not empty or if we're clearing it
    if (items.length > 0) {
      saveCart()
    } else {
      // If cart is empty, remove from localStorage
      localStorage.removeItem(CART_STORAGE_KEY)
    }
  }, [items])

  const addItem = useCallback(
    async (product: any, selectedSize: string) => {
      if (!selectedSize) {
        enqueueSnackbar("Por favor, selecione um tamanho", {
          variant: "error",
          autoHideDuration: 1500,
        })
        return false
      }

      setIsLoading(true)

      try {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300))

        let wasUpdated = false
        let isNewItem = false

        setItems((currentItems) => {
          const existingItemIndex = currentItems.findIndex(
            (item) => item.id === product.id && item.size === selectedSize
          )

          let newItems: CartItem[]

          if (existingItemIndex >= 0) {
            // Update quantity if item already exists
            newItems = currentItems.map((item, index) =>
              index === existingItemIndex
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
            wasUpdated = true
          } else {
            // Add new item
            const newItem: CartItem = {
              id: product.id,
              name: product.name,
              price: product.salePrice,
              originalPrice: product.originalPrice,
              imageUrl: product.imageUrl,
              size: selectedSize,
              color: product.color,
              quantity: 1,
              collection: product.collection,
            }

            newItems = [...currentItems, newItem]
            isNewItem = true
          }

          return newItems
        })

        // Move notifications outside of setState
        setTimeout(() => {
          if (wasUpdated) {
            enqueueSnackbar(`Quantidade atualizada no carrinho!`, {
              variant: "success",
              autoHideDuration: 1000,
            })
          } else if (isNewItem) {
            enqueueSnackbar(`${product.name} adicionado ao carrinho!`, {
              variant: "success",
              autoHideDuration: 1500,
            })
          }
        }, 0)

        setIsLoading(false)
        return true
      } catch (error) {
        console.error("Error adding item to cart:", error)
        setIsLoading(false)
        enqueueSnackbar("Erro ao adicionar item ao carrinho", {
          variant: "error",
          autoHideDuration: 2000,
        })
        return false
      }
    },
    [enqueueSnackbar]
  )

  const removeItem = useCallback(
    (id: number, size: string) => {
      setItems((currentItems) => {
        const newItems = currentItems.filter((item) => !(item.id === id && item.size === size))
        return newItems
      })
      
      // Move notification outside of setState
      setTimeout(() => {
        enqueueSnackbar("Item removido do carrinho", {
          variant: "info",
          autoHideDuration: 2000,
        })
      }, 0)
    },
    [enqueueSnackbar]
  )

  const updateQuantity = useCallback((id: number, size: string, quantity: number) => {
    if (quantity <= 0) return

    setItems((currentItems) => {
      const newItems = currentItems.map((item) =>
        item.id === id && item.size === size ? { ...item, quantity } : item
      )
      return newItems
    })
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    setTimeout(() => {
      enqueueSnackbar("Carrinho limpo", {
        variant: "info",
        autoHideDuration: 2000,
      })
    }, 0)
  }, [enqueueSnackbar])

  const openCart = useCallback(() => {
    setIsOpen(true)
  }, [items])

  const closeCart = useCallback(() => {
    setIsOpen(false)
  }, [])

  // Calculate totals
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalDiscount = subtotal - total


  return {
    items,
    totalItems,
    subtotal,
    total,
    totalDiscount,
    isOpen,
    isLoading,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
  }
}
