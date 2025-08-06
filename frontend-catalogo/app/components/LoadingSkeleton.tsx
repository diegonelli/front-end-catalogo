"use client"

import { memo } from "react"
import ProductGridSkeleton from "./ProductGridSkeleton"

const LoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Skeleton */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-4 w-8 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-4 w-24 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-4 w-32 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-6 w-24 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Skeleton */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="h-8 w-20 bg-gray-300 rounded animate-pulse"></div>

            <div className="hidden md:flex items-center space-x-8">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="h-4 w-16 bg-gray-300 rounded animate-pulse"></div>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <div className="h-10 w-64 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-8 w-8 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-8 w-8 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Skeleton */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="h-4 w-24 bg-gray-300 rounded animate-pulse mb-2"></div>
            <div className="h-8 w-32 bg-gray-300 rounded animate-pulse"></div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="h-10 w-20 bg-gray-300 rounded animate-pulse"></div>
            <div className="h-10 w-32 bg-gray-300 rounded animate-pulse"></div>
            <div className="h-4 w-24 bg-gray-300 rounded animate-pulse"></div>
          </div>
        </div>

        <ProductGridSkeleton />
      </main>
    </div>
  )
})

LoadingSkeleton.displayName = "LoadingSkeleton"

export default LoadingSkeleton
