import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const vendors = await db.vendor.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(vendors)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch vendors' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nama, alamat } = body

    if (!nama || !alamat) {
      return NextResponse.json(
        { error: 'Nama dan alamat are required' },
        { status: 400 }
      )
    }

    const vendor = await db.vendor.create({
      data: {
        nama,
        alamat
      }
    })

    return NextResponse.json(vendor, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create vendor' },
      { status: 500 }
    )
  }
}