'use client'

import { useState, useEffect } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertTriangle, CheckCircle } from 'lucide-react'

interface MaterialValidationProps {
  nama: string
  jenis: string
  excludeId?: string
  className?: string
}

export function MaterialValidation({ 
  nama, 
  jenis, 
  excludeId, 
  className = ""
}: MaterialValidationProps) {
  const [isExactDuplicate, setIsExactDuplicate] = useState(false)
  const [loading, setLoading] = useState(false)
  const [debouncedNama, setDebouncedNama] = useState(nama)

  // Debounce function
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedNama(nama)
    }, 300) // 300ms delay untuk real-time validation

    return () => clearTimeout(timer)
  }, [nama])

  // Check for exact duplicate
  useEffect(() => {
    const checkExactDuplicate = async () => {
      if (!debouncedNama.trim() || debouncedNama.length < 2) {
        setIsExactDuplicate(false)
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
          setIsExactDuplicate(!!result.exactMatch)
        }
      } catch (error) {
        console.error('Error checking material:', error)
      } finally {
        setLoading(false)
      }
    }

    checkExactDuplicate()
  }, [debouncedNama, jenis, excludeId])

  if (loading) {
    return (
      <div className={`text-xs text-slate-500 ${className}`}>
        Memeriksa ketersediaan nama...
      </div>
    )
  }

  if (isExactDuplicate) {
    return (
      <Alert className="border-red-200 bg-red-50 py-2 px-3 mt-1">
        <AlertTriangle className="h-3 w-3 text-red-600" />
        <AlertDescription className="text-xs text-red-700">
          Nama Barang / Jasa sudah diinput
        </AlertDescription>
      </Alert>
    )
  }

  if (debouncedNama.trim() && debouncedNama.length >= 2 && !isExactDuplicate) {
    return (
      <div className={`flex items-center gap-1 text-xs text-green-600 mt-1 ${className}`}>
        <CheckCircle className="h-3 w-3" />
        <span>Nama tersedia</span>
      </div>
    )
  }

  return null
}