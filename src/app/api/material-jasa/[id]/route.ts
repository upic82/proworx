import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { nama, jenis, satuan } = body

    if (!nama || !jenis || !satuan) {
      return NextResponse.json(
        { error: 'Nama, jenis, dan satuan are required' },
        { status: 400 }
      )
    }

    // Check for exact duplicate (case insensitive), excluding current item
    const allItems = await db.materialJasa.findMany()
    const existingItem = allItems.find(item => 
      item.nama.toLowerCase() === nama.toLowerCase() && 
      item.jenis === jenis && 
      item.id !== id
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

    const materialJasa = await db.materialJasa.update({
      where: { id },
      data: {
        nama,
        jenis,
        satuan
      }
    })

    return NextResponse.json(materialJasa)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update material & jasa' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Check if material/jasa is being used in DKMJ items
    const dkmjItems = await db.dKMJItem.findMany({
      where: { materialId: id }
    })

    if (dkmjItems.length > 0) {
      return NextResponse.json(
        { error: 'Tidak dapat menghapus Material/Jasa yang sudah digunakan dalam DKMJ' },
        { status: 400 }
      )
    }

    await db.materialJasa.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Material & Jasa deleted successfully' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete material & jasa' },
      { status: 500 }
    )
  }
}