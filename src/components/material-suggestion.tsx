'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  AlertTriangle, 
  CheckCircle, 
  Search, 
  X,
  Lightbulb
} from 'lucide-react'

interface MaterialItem {
  id: string
  nama: string
  jenis: string
  satuan: string
  similarity?: number
}

interface CheckResult {
  exactMatch: MaterialItem | null
  similarItems: MaterialItem[]
  partialMatches: MaterialItem[]
  totalItems: number
}

interface MaterialSuggestionProps {
  nama: string
  jenis: string
  excludeId?: string
  onSuggestionSelect: (item: MaterialItem) => void
  className?: string
}

export function MaterialSuggestion({ 
  nama, 
  jenis, 
  excludeId, 
  onSuggestionSelect,
  className = ""
}: MaterialSuggestionProps) {
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [debouncedNama, setDebouncedNama] = useState(nama)

  // Debounce function
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedNama(nama)
    }, 500) // 500ms delay

    return () => clearTimeout(timer)
  }, [nama])

  // Check for duplicates and similar items
  const checkMaterial = useCallback(async () => {
    if (!debouncedNama.trim() || debouncedNama.length < 2) {
      setCheckResult(null)
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/material-jasa/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama: debouncedNama,
          jenis,
          excludeId
        }),
      })

      if (response.ok) {
        const result = await response.json()
        setCheckResult(result)
      }
    } catch (error) {
      console.error('Error checking material:', error)
    } finally {
      setLoading(false)
    }
  }, [debouncedNama, jenis, excludeId])

  useEffect(() => {
    checkMaterial()
  }, [checkMaterial])

  const handleSelectSuggestion = (item: MaterialItem) => {
    onSuggestionSelect(item)
    setCheckResult(null)
  }

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 80) return 'text-red-600 bg-red-50'
    if (similarity >= 70) return 'text-orange-600 bg-orange-50'
    return 'text-yellow-600 bg-yellow-50'
  }

  const getSimilarityLabel = (similarity: number) => {
    if (similarity >= 80) return 'Sangat Mirip'
    if (similarity >= 70) return 'Cukup Mirip'
    return 'Mungkin Mirip'
  }

  if (loading) {
    return (
      <Card className={`border-blue-200 bg-blue-50 ${className}`}>
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-600 animate-spin" />
            <span className="text-sm text-blue-700">Memeriksa database...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!checkResult || !debouncedNama.trim()) {
    return null
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Exact Match Warning */}
      {checkResult.exactMatch && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-700">
            <div className="flex items-center justify-between">
              <div>
                <strong>Nama Barang / Jasa sudah diinput!</strong> 
                <br />
                Material "{checkResult.exactMatch.nama}" dengan jenis yang sama sudah ada di database.
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSelectSuggestion(checkResult.exactMatch!)}
                className="ml-2 text-red-600 border-red-300 hover:bg-red-100"
              >
                Lihat Data
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Similar Items */}
      {checkResult.similarItems.length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-800">
                Material Serupa Ditemukan
              </span>
            </div>
            <div className="space-y-2">
              {checkResult.similarItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-2 bg-white rounded-lg border border-orange-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-900">{item.nama}</span>
                      <Badge variant="outline" className="text-xs">
                        {item.satuan}
                      </Badge>
                      <Badge 
                        className={`text-xs ${getSimilarityColor(item.similarity!)}`}
                        variant="secondary"
                      >
                        {item.similarity}% - {getSimilarityLabel(item.similarity!)}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSelectSuggestion(item)}
                    className="text-orange-600 hover:text-orange-700 hover:bg-orange-100"
                  >
                    Gunakan
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Partial Matches */}
      {checkResult.partialMatches.length > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Search className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">
                Kemungkinan Material Terkait
              </span>
            </div>
            <div className="space-y-2">
              {checkResult.partialMatches.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-2 bg-white rounded-lg border border-yellow-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-900">{item.nama}</span>
                      <Badge variant="outline" className="text-xs">
                        {item.satuan}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSelectSuggestion(item)}
                    className="text-yellow-600 hover:text-yellow-700 hover:bg-yellow-100"
                  >
                    Lihat
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* No Matches Found */}
      {!checkResult.exactMatch && 
       checkResult.similarItems.length === 0 && 
       checkResult.partialMatches.length === 0 && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">
            <strong>Tidak Ada Duplikat!</strong> Material "{debouncedNama}" 
            belum ada di database. Anda dapat melanjutkan input.
          </AlertDescription>
        </Alert>
      )}

      {/* Close Button */}
      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCheckResult(null)}
          className="text-slate-500 hover:text-slate-700"
        >
          <X className="w-4 h-4 mr-1" />
          Tutup
        </Button>
      </div>
    </div>
  )
}