import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Function to calculate string similarity (Levenshtein distance)
function levenshteinDistance(str1: string, str2: string): number {
  const matrix = []
  const len1 = str1.length
  const len2 = str2.length

  if (len1 === 0) return len2
  if (len2 === 0) return len1

  // Initialize matrix
  for (let i = 0; i <= len2; i++) {
    matrix[i] = [i]
  }

  for (let j = 0; j <= len1; j++) {
    matrix[0][j] = j
  }

  // Calculate matrix
  for (let i = 1; i <= len2; i++) {
    for (let j = 1; j <= len1; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        )
      }
    }
  }

  return matrix[len2][len1]
}

// Function to calculate similarity percentage
function calculateSimilarity(str1: string, str2: string): number {
  const distance = levenshteinDistance(str1.toLowerCase(), str2.toLowerCase())
  const maxLen = Math.max(str1.length, str2.length)
  return maxLen === 0 ? 100 : ((maxLen - distance) / maxLen) * 100
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nama, jenis, excludeId } = body

    if (!nama) {
      return NextResponse.json(
        { error: 'Nama is required' },
        { status: 400 }
      )
    }

    // Get all materials/jasa from database
    const allItems = await db.materialJasa.findMany({
      where: excludeId ? { id: { not: excludeId } } : {},
      select: {
        id: true,
        nama: true,
        jenis: true,
        satuan: true
      }
    })

    // Check for exact match (case insensitive - manual check for SQLite)
    const exactMatch = allItems.find(item => 
      item.nama.toLowerCase() === nama.toLowerCase() && 
      item.jenis === jenis
    )

    // Find similar items (same jenis, similarity > 60%)
    const similarItems = allItems
      .filter(item => {
        if (item.jenis !== jenis) return false
        if (item.nama.toLowerCase() === nama.toLowerCase()) return false // Exclude exact match
        
        const similarity = calculateSimilarity(nama, item.nama)
        return similarity > 60 // 60% similarity threshold
      })
      .map(item => ({
        ...item,
        similarity: Math.round(calculateSimilarity(nama, item.nama))
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 5) // Top 5 similar items

    // Check for partial matches (contains)
    const partialMatches = allItems
      .filter(item => {
        if (item.jenis !== jenis) return false
        if (item.nama.toLowerCase() === nama.toLowerCase()) return false
        if (similarItems.some(similar => similar.id === item.id)) return false
        
        const searchLower = nama.toLowerCase()
        const itemLower = item.nama.toLowerCase()
        return itemLower.includes(searchLower) || searchLower.includes(itemLower)
      })
      .slice(0, 3)

    return NextResponse.json({
      exactMatch: exactMatch || null,
      similarItems,
      partialMatches,
      totalItems: allItems.filter(item => item.jenis === jenis).length
    })

  } catch (error) {
    console.error('Error checking material:', error)
    return NextResponse.json(
      { error: 'Failed to check material' },
      { status: 500 }
    )
  }
}