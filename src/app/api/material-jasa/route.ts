import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const materialJasa = await db.materialJasa.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(materialJasa)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch material & jasa' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nama, jenis, satuan } = body

    if (!nama || !jenis || !satuan) {
      return NextResponse.json(
        { error: 'Nama, jenis, dan satuan are required' },
        { status: 400 }
      )
    }

    // Validate jenis enum
    if (jenis !== 'MATERIAL' && jenis !== 'JASA') {
      return NextResponse.json(
        { error: 'Jenis harus MATERIAL atau JASA' },
        { status: 400 }
      )
    }

    // Check for exact duplicate (case insensitive - manual check for SQLite)
    const allItems = await db.materialJasa.findMany({
      where: { jenis: jenis }
    })
    
    const existingItem = allItems.find(item => 
      item.nama.toLowerCase() === nama.toLowerCase()
    )

    if (existingItem) {
      return NextResponse.json(
        { 
          error: 'Nama Barang / Jasa sudah diinput',
          existingItem: existingItem,
          isExactDuplicate: true
        },
        { status: 409 }
      )
    }

    const materialJasa = await db.materialJasa.create({
      data: {
        nama,
        jenis,
        satuan
      }
    })

    return NextResponse.json(materialJasa, { status: 201 })
  } catch (error) {
    console.error('Error creating material jasa:', error)
    return NextResponse.json(
      { error: 'Failed to create material & jasa', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}