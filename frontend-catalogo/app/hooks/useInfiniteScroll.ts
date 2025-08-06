"use client"

import { useEffect, useCallback, useRef } from "react"

interface UseInfiniteScrollProps {
  hasMore: boolean
  isLoading: boolean
  onLoadMore: () => void
  threshold?: number
}

export const useInfiniteScroll = ({
  hasMore,
  isLoading,
  onLoadMore,
  threshold = 200
}: UseInfiniteScrollProps) => {
  const loadingRef = useRef(false)

  const handleScroll = useCallback(() => {
    if (loadingRef.current || isLoading || !hasMore) {
      return
    }

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    const scrollHeight = document.documentElement.scrollHeight
    const clientHeight = window.innerHeight

    const distanceFromBottom = scrollHeight - (scrollTop + clientHeight)

    if (distanceFromBottom < threshold) {
      loadingRef.current = true
      onLoadMore()
      
      // Reset loading flag after a short delay
      setTimeout(() => {
        loadingRef.current = false
      }, 1000)
    }
  }, [hasMore, isLoading, onLoadMore, threshold])

  useEffect(() => {
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [handleScroll])

  // Reset loading flag when loading state changes
  useEffect(() => {
    if (!isLoading) {
      loadingRef.current = false
    }
  }, [isLoading])
}
