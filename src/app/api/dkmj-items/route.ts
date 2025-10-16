import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const dkmjItems = await db.dKMJItem.findMany({
      include: {
        dkmj: {
          include: {
            workOrder: {
              include: {
                project: {
                  include: {
                    customer: true
                  }
                }
              }
            }
          }
        },
        material: true
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(dkmjItems)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch DKMJ items' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { dkmjId, materialId, qty, keterangan } = body

    if (!dkmjId || !materialId || !qty) {
      return NextResponse.json(
        { error: 'DKMJ ID, Material ID, dan qty are required' },
        { status: 400 }
      )
    }

    const dkmjItem = await db.dKMJItem.create({
      data: {
        dkmjId,
        materialId,
        qty: parseFloat(qty),
        keterangan
      },
      include: {
        dkmj: {
          include: {
            workOrder: {
              include: {
                project: {
                  include: {
                    customer: true
                  }
                }
              }
            }
          }
        },
        material: true
      }
    })

    return NextResponse.json(dkmjItem, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create DKMJ item' },
      { status: 500 }
    )
  }
}