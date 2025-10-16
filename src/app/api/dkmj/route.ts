import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const dkmjs = await db.dKMJ.findMany({
      include: {
        workOrder: {
          include: {
            project: {
              include: {
                customer: true
              }
            }
          }
        },
        items: {
          include: {
            material: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(dkmjs)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch DKMJ' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workOrderId, tanggal } = body

    if (!workOrderId || !tanggal) {
      return NextResponse.json(
        { error: 'Work Order ID dan tanggal are required' },
        { status: 400 }
      )
    }

    const dkmj = await db.dKMJ.create({
      data: {
        workOrderId,
        tanggal: new Date(tanggal)
      },
      include: {
        workOrder: {
          include: {
            project: {
              include: {
                customer: true
              }
            }
          }
        },
        items: true
      }
    })

    return NextResponse.json(dkmj, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create DKMJ' },
      { status: 500 }
    )
  }
}